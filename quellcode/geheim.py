import sys, json, pathlib
# python3 geheim.py auf  -> schreibt src/geheim.js (Klartext, nicht hochladen)
hier = pathlib.Path(__file__).parent
quelle = (hier/'build.py').read_text().split("src = pathlib.Path")[0]
exec(quelle)
if len(sys.argv) > 1 and sys.argv[1] == 'auf':
    e = json.loads((hier/'src'/'geheim.enc').read_text())
    (hier/'src'/'geheim.js').write_text(json.loads(entschluesseln(e, (hier/'schluessel.txt').read_text()))['quelle'])
    print('src/geheim.js geschrieben')
