import pathlib
src = pathlib.Path(__file__).parent / 'src'
out = pathlib.Path(__file__).parent / 'dist' / 'index.html'
out.parent.mkdir(exist_ok=True)
html = f"""<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="robots" content="noindex">
<title>Fallakte</title>
<style>
{(src/'style.css').read_text()}
</style>
</head>
<body>
<div id="app"></div>
<script>
{(src/'data.js').read_text()}
{(src/'levels.js').read_text()}
{(src/'app.js').read_text()}
</script>
</body>
</html>
"""
out.write_text(html)
print(out, len(html))
