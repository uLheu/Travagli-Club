#!/usr/bin/env python3
"""Gera o RV Club (rv.html) a partir do Travagli Club (index.html).

O RV Club é o mesmo app, com a marca da Roberta (preto e dourado) e um banco
Supabase só dela. Toda mudança no index.html vale para os dois: depois de
mexer no index.html, rode

    python3 tools/gerar_rv.py

e suba os dois arquivos juntos. O endereço rvclub.vercel.app mostra o rv.html
(ver vercel.json).
"""
import json, os, re, sys

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
CFG = json.load(open(os.path.join(RAIZ, 'tools', 'rv-config.json'), encoding='utf-8'))

s = open(os.path.join(RAIZ, 'index.html'), encoding='utf-8').read()

def troca(a, b, minimo=1):
    global s
    n = s.count(a)
    if n < minimo:
        sys.exit('gerar_rv: não achei no index.html: ' + a[:70])
    s = s.replace(a, b)

# 1) banco de dados da Roberta
troca("const SUPABASE_URL = 'https://psyabagzgkskdwldcmto.supabase.co';", "const SUPABASE_URL = '%s';" % CFG['supabase_url'])
s = re.sub(r"const SUPABASE_ANON_KEY = '[^']*';", "const SUPABASE_ANON_KEY = '%s';" % CFG['supabase_key'], s, count=1)

# 2) cabeçalho da página
troca('<title>Travagli Club</title>', '<title>RV Club</title>')
troca('<meta name="apple-mobile-web-app-title" content="Travagli">', '<meta name="apple-mobile-web-app-title" content="RV Club">')
troca('<link rel="manifest" href="manifest.json">', '<link rel="manifest" href="manifest-rv.json">')
troca('<link rel="apple-touch-icon" href="icons/apple-touch-icon.png">', '<link rel="apple-touch-icon" href="icons/rv-apple-touch-icon.png">')
troca('family=Archivo+Black&', 'family=Archivo+Black&family=Cormorant+Garamond:wght@600;700&')

# 3) logos
troca('img/logo0.png', 'img/rv0.png')
troca('img/logo1.png', 'img/rv1.png')
troca('icons/icon-512.png', 'icons/rv-512.png')

# 4) nomes (frases para o aluno)
for a, b in [
    ('Travagli Personal · Léo Travagli', 'Roberta Vieira · Personal Trainer'),
    ('Léo · Travagli Personal', 'Roberta · Personal Trainer'),
    ('Léo Travagli', 'Roberta Vieira'),
    ('Travagli Personal', 'Roberta Vieira Personal'),
    ('#TravagliClub', '#RVClub'),
    ("file:'travagli'", "file:'rvclub'"),
    ("n1:'TRAVAGLI'", "n1:'RV'"),
    ('TRAVAGLI <span>CLUB</span>', 'RV <span>CLUB</span>'),
    ('Travagli Club', 'RV Club'),
    ("'Travagli'", "'RV Club'"),
    ('alt="Travagli"', 'alt="RV Club"'),
]:
    s = s.replace(a, b)
# "o Léo" → "a Roberta" etc. (só em textos; no código as variáveis são "leo", sem acento)
for a, b in [('Peça ao Léo', 'Peça à Roberta'), ('peça ao Léo', 'peça à Roberta'), ('Avise o Léo', 'Avise a Roberta'),
             ('com o Léo', 'com a Roberta'), ('para o Léo', 'para a Roberta'), ('ajuda o Léo', 'ajuda a Roberta'),
             ('que o Léo', 'que a Roberta'), ('O Léo', 'A Roberta'), ('o Léo', 'a Roberta'), ('do Léo', 'da Roberta'),
             ('pelo Léo', 'pela Roberta'), ('ao Léo', 'à Roberta'), ('Léo', 'Roberta')]:
    s = s.replace(a, b)

# 5) cores: azul → dourado, fundos azulados → pretos quentes
CORES = [
    ('rgba(31,159,227,', 'rgba(212,179,127,'), ('rgba(31,163,230,', 'rgba(212,179,127,'), ('rgba(92,200,255,', 'rgba(236,211,163,'),
    ('rgba(14,21,32,.86)', 'rgba(21,19,16,.88)'), ('rgba(10,22,38,0)', 'rgba(26,22,15,0)'),
    ('#1f9fe3', '#d4b37f'), ('#1593d0', '#b8935a'), ('#6fd0ff', '#ecd3a3'), ('#5cc4ff', '#ecd3a3'), ('#5cc8ff', '#ecd3a3'), ('#7fd0f5', '#ecd3a3'),
    ('#0b6aa0', '#8a6a35'), ('#0b5a8a', '#7a5c2e'), ('#0b5a9e', '#7a5c2e'), ('#04121d', '#1a1408'),
    ('#05070b', '#0b0a09'), ('#03070d', '#080706'), ('#0d1219', '#151310'), ('#141b25', '#1d1a16'), ('#1f2a38', '#2c2720'),
    ('#0a111b', '#12100d'), ('#0c1520', '#161411'), ('#0c1a2a', '#1a1611'), ('#0e1a2b', '#1b1712'), ('#0f1b2b', '#1c1813'),
    ('#18263a', '#26211a'), ('#1d2b3e', '#2a251e'), ('#253049', '#332c22'), ('#2a3a50', '#3a3226'), ('#123150', '#3a2e1d'),
    ('#071423', '#14110d'), ('#0a1626', '#1a160f'), ('#0b2238', '#2a2116'), ('#0f3352', '#3a2e1d'),
    ('#eef3fb', '#f5efe6'), ('#7f8ca0', '#9a8f80'), ('#8a97ab', '#a89c8a'), ('#7f93ab', '#9a8f80'), ('#8ea3bd', '#b3a58f'),
    ('#a9b9cc', '#c9bba5'), ('#9fb3c6', '#c9bba5'), ('#8fa6bb', '#b3a58f'), ('#cfe3f3', '#efe3cf'), ('#c9d6e5', '#e3d9c8'),
    ('#cfd6e0', '#e3d9c8'), ('#e1f0fb', '#f7efe1'), ('#f3f8fc', '#faf6ef'), ('#f7fafc', '#fbf8f2'), ('#fafbfc', '#fcfaf6'),
    ('#f1f4f7', '#f4efe7'), ('#dce6ef', '#ece3d4'), ('#e3eaf1', '#eee6d8'), ('#14202e', '#1f1a14'), ('#6b7785', '#857a6c'),
    ('#3a4654', '#4a4034'),
    # PDFs "tech": neon e índigo → dourado claro e bronze
    ('rgba(0,212,255,', 'rgba(243,211,138,'), ('rgba(91,91,247,', 'rgba(154,107,47,'), ('rgba(21,147,208,', 'rgba(184,147,90,'),
    ('#00d4ff', '#f3d38a'), ('#5b5bf7', '#9a6b2f'), ('#a5a5ff', '#e8c88f'), ('#3c3cc9', '#7a5426'),
]
for a, b in CORES:
    s = s.replace(a, b).replace(a.upper(), b)

# 6) letra do logo no estilo dela
s = s.replace('</style>', "  .logo,.brand .logo{font-family:'Cormorant Garamond',serif!important;letter-spacing:3px}\n</style>", 1)
troca('<meta name="theme-color" content="#0b0a09">', '<meta name="theme-color" content="#0b0a09">')

# 7) avaliação física (avx.js): marca e cores do app de avaliação da Roberta
s, n = re.subn(r"const AVX_CFG = \{.*?\};\n", lambda m: "const AVX_CFG = {prof:{nome:'Roberta Vieira', logo:'builtin_rv', fundo:'escuro', destaque:'#b8945a', destaque2:'#f3dcae', instagram:'roh_personaltrainer', whatsapp:'+55 14 99863-7815'}, logos:{builtin_rv:'img/avx-rv.png'}, css:{bg:'#0d1117', card:'#161b22', card2:'#1d242d', line:'#2a323c', blue:'#b8945a', blue2:'#8f7040'}};\n", s, count=1)
if n != 1: sys.exit('gerar_rv: não achei o AVX_CFG')

open(os.path.join(RAIZ, 'rv.html'), 'w', encoding='utf-8').write(s)
print('rv.html gerado (%d KB)' % (len(s.encode('utf-8')) // 1024))
