"""Gedeeld: vertaalbare tekstblokken uit START.html halen en terugzetten."""
import re
BLOK = re.compile(r'(<(h1|h2|h3|h4|p|li|summary|footer|title|button|label|div|span|b|a)\b([^>]*)>)((?:(?!<(?:h1|h2|h3|h4|p|li|ul|ol|div|article|section|summary|input|label|button)\b).)*?)(</\2>)', re.S)

def pak_in(t):
    """Vervang tags door korte nummers, zodat een vertaler geen HTML hoeft te zien."""
    tags = []
    def f(m):
        tags.append(m[0]); return f'[{len(tags)}]'
    return re.sub(r'<[^>]+>', f, t), tags

def pak_uit(t, tags):
    assert sorted(re.findall(r'\[(\d+)\]', t), key=int) == [str(i+1) for i in range(len(tags))], t
    return re.sub(r'\[(\d+)\]', lambda m: tags[int(m[1])-1], t)
