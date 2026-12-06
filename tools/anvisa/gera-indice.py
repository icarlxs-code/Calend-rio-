#!/usr/bin/env python3
"""Gera assets/remedios-anvisa.json (índice enxuto, carregado sob demanda) a partir da base da Anvisa em tools/anvisa/fonte/.
Formato: {"v":1,"fonte":..., "c":[classes legíveis], "r":[[nome, sinonimos, principio, idxClasse|-1, indicacao]]}
Nunca inventa indicação: só copia o que a Anvisa cadastrou."""
import json, re, glob, unicodedata, os
R = os.path.dirname(os.path.abspath(__file__))
PEQ = {'de','da','do','das','dos','e','em','com','para','a','o','ou','por'}
def titulo(s):
    s = re.sub(r'\s+', ' ', re.sub(r'^[\s\-–./]+', '', s or '')).strip()
    if not s: return ''
    if s.upper() != s and s.lower() != s: return s  # já tem caixa mista: mantém
    w = s.lower().split(' ')
    return ' '.join(x if (i and x in PEQ) else (x[:1].upper() + x[1:]) for i, x in enumerate(w))
def sing(w):
    for a, b in (('ores', 'or'), ('ares', 'ar'), ('ais', 'al'), ('ões', 'ão'), ('eis', 'el')):
        if w.endswith(a) and len(w) > 4: return w[:-len(a)] + b
    if re.search(r'(os|as|es)$', w) and len(w) > 4 and not w.endswith('ples'): return w[:-1]
    return w
def classe(c):
    c = re.sub(r'\s+', ' ', (c or '')).strip()
    if not c or c.upper().startswith('OUTROS'): return ''
    w = c.lower().split(' ')
    t = ' '.join(sing(x) for x in w) if len(w) <= 2 else ' '.join(w)
    return t[:1].upper() + t[1:]
def chave(s): return unicodedata.normalize('NFD', s.lower()).encode('ascii', 'ignore').decode()
def curto(s, n):
    s = re.sub(r'\s+', ' ', s or '').strip()
    return s if len(s) <= n else s[:n - 1].rsplit(' ', 1)[0] + '…'
por = {}
for f in sorted(glob.glob(os.path.join(R, 'fonte', '*.json'))):
    for x in json.load(open(f, encoding='utf-8'))['registros']:
        n = titulo(x.get('nome_produto'))
        if not n: continue
        k = chave(n); a = por.setdefault(k, {'n': n, 's': '', 'p': '', 'c': '', 'i': ''})
        a['s'] = a['s'] or titulo(x.get('sinonimos')) if x.get('sinonimos') else a['s']
        a['p'] = a['p'] or curto((x.get('principio_ativo_ou_substancias') or '').lower(), 70)
        a['c'] = a['c'] or classe(x.get('classe_terapeutica'))
        a['i'] = a['i'] or curto(x.get('para_que_serve_indicacao_cadastrada_anvisa'), 90)
C = sorted({a['c'] for a in por.values() if a['c']}); ci = {c: i for i, c in enumerate(C)}
rows = [[a['n'], a['s'], a['p'], ci.get(a['c'], -1), a['i']] for a in sorted(por.values(), key=lambda a: chave(a['n']))]
out = os.path.join(R, '..', '..', 'assets', 'remedios-anvisa.json')
json.dump({'v': 1, 'fonte': 'Anvisa — Dados Abertos (medicamentos registrados e notificados)', 'c': C, 'r': rows}, open(out, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
print(len(rows), 'nomes,', len(C), 'classes,', os.path.getsize(out) // 1024, 'KB')
