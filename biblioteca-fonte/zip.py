# Monta o zip de entrega. Rode por último, depois de contexto.js.
import zipfile, glob, os
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../biblioteca'))
z = zipfile.ZipFile('paper-ui-0.2.0.zip', 'w', zipfile.ZIP_DEFLATED)
for f in sorted(f for p in ('*.css', '*.js', '*.html', '*.svg', 'LICENSE', '*.md', 'miniaturas/*.jpg', 'contexto-ia/*.md') for f in glob.glob(p)): z.write(f, 'paper-ui/' + f)
print(len(z.namelist()))
