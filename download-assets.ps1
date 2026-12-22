# Run from a downloaded Noodkompas source directory. No elevation needed.
[CmdletBinding()]
param()
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version Latest
$root = [IO.Path]::GetFullPath($PSScriptRoot)
$manifest = Get-Content -LiteralPath (Join-Path $root 'assets.json') -Raw | ConvertFrom-Json
function Get-SafePath([string]$relative){
  $p=[IO.Path]::GetFullPath([IO.Path]::Combine($root,$relative))
  if(!$p.StartsWith($root.TrimEnd('\','/')+[IO.Path]::DirectorySeparatorChar,[StringComparison]::OrdinalIgnoreCase)){throw "Path outside package"}
  $parent=Split-Path -Parent $p
  while($parent -and $parent -ne $root){
    if(Test-Path -LiteralPath $parent){
      if((Get-Item -LiteralPath $parent -Force).Attributes -band [IO.FileAttributes]::ReparsePoint){throw "Reparse point not permitted: $parent"}
    }
    $parent=Split-Path -Parent $parent
  }
  if((Test-Path -LiteralPath $p) -and ((Get-Item -LiteralPath $p -Force).Attributes -band [IO.FileAttributes]::ReparsePoint)){throw "Reparse point not permitted: $p"}
  return $p
}
function Test-Asset([string]$p,$a){
  if(!$((Test-Path -LiteralPath $p -PathType Leaf))){return $false}
  $props=$a.PSObject.Properties.Name
  if('bytes' -in $props -and (Get-Item -LiteralPath $p).Length -ne $a.bytes){return $false}
  if('sha256' -in $props){return ((Get-FileHash -LiteralPath $p -Algorithm SHA256).Hash -eq $a.sha256)}
  if('kind' -in $props -and $a.kind -eq 'png'){
    $stream=[IO.File]::OpenRead($p)
    try{
      $b=New-Object byte[] 8
      if($stream.Read($b,0,8) -ne 8){return $false}
      return ([BitConverter]::ToString($b) -eq '89-50-4E-47-0D-0A-1A-0A')
    }finally{$stream.Dispose()}
  }
  return $false
}
function Get-Asset($a){
  $p=Get-SafePath $a.path
  if(Test-Path -LiteralPath $p){
    if(!(Test-Asset $p $a)){throw "Existing file not verified: $($a.path); leave it unchanged"}
    Write-Host "Verified: $($a.path)";return
  }
  $parent=Split-Path -Parent $p
  if(!(Test-Path -LiteralPath $parent)){New-Item -Path $parent -ItemType Directory -Force | Out-Null}
  $part=Get-SafePath ($a.path+'.part')
  if(Test-Path -LiteralPath $part){throw "Partial file exists: $($a.path).part; inspect and remove it before retry"}
  $u=[Uri]$a.url
  if($u.Scheme -ne 'https' -or $u.Host -notin @('www.denkvooruit.nl','service.pdok.nl','download.kiwix.org')){throw "Unexpected download origin"}
  Write-Host "Downloading: $($a.path)"
  & curl.exe --fail --location --proto '=https' --proto-redir '=https' --max-time 1800 --show-error --output $part $a.url
  if($LASTEXITCODE -ne 0){throw "Download failed; partial remains for inspection"}
  if(!(Test-Asset $part $a)){throw "Asset failed verification: $($a.path); source may have changed"}
  Move-Item -LiteralPath $part -Destination $p
}
# First the guides, static map and pinned reader archive, then install portable program files.
foreach($a in $manifest | Where-Object {$_.path -notlike '*.zim'}){Get-Asset $a}
$zip=Get-SafePath 'Bibliotheek/kiwix-desktop_windows_x64.zip'
$target=Get-SafePath 'Bibliotheek/Kiwix'
$exe=Get-SafePath 'Bibliotheek/Kiwix/kiwix-desktop.exe'
if(!(Test-Path -LiteralPath $target)){
  $temp=Get-SafePath 'Bibliotheek/Kiwix.extracting'
  if(Test-Path -LiteralPath $temp){throw 'Extraction folder already exists'}
  Add-Type -AssemblyName System.IO.Compression.FileSystem
  $z=[IO.Compression.ZipFile]::OpenRead($zip)
  try {
    foreach($e in $z.Entries){
      $p=[IO.Path]::GetFullPath([IO.Path]::Combine($temp,$e.FullName))
      if(!$p.StartsWith($temp+[IO.Path]::DirectorySeparatorChar,[StringComparison]::OrdinalIgnoreCase)){throw 'Invalid archive entry'}
    }
  }finally{$z.Dispose()}
  [IO.Compression.ZipFile]::ExtractToDirectory($zip,$temp)
  $candidate=Get-SafePath 'Bibliotheek/Kiwix.extracting/kiwix-desktop.exe'
  $sig=Get-AuthenticodeSignature -LiteralPath $candidate
  if($sig.Status -ne 'Valid' -or !$sig.SignerCertificate -or $sig.SignerCertificate.Subject -notmatch 'Association Kiwix'){throw 'Invalid Kiwix signature'}
  Move-Item -LiteralPath $temp -Destination $target
}
$sig=Get-AuthenticodeSignature -LiteralPath $exe
if($sig.Status -ne 'Valid' -or !$sig.SignerCertificate -or $sig.SignerCertificate.Subject -notmatch 'Association Kiwix'){throw 'Invalid Kiwix signature'}
$portable=Get-SafePath 'Bibliotheek/Kiwix/.portable'
if(!(Test-Path -LiteralPath $portable)){[IO.File]::WriteAllText($portable,'')}
foreach($a in $manifest | Where-Object {$_.path -like '*.zim'}){Get-Asset $a}
Write-Host 'Prepared. Open START.html and test the offline reader on your actual device.'
