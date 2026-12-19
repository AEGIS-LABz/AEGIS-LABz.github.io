from pathlib import Path
import shutil
ROOT=Path(__file__).resolve().parents[1]
target=ROOT/'.site'
if target.exists():
    if target.resolve().parent != ROOT.resolve():
        raise RuntimeError('Artifact path escaped the repository')
    shutil.rmtree(target)
target.mkdir()
for name in ('index.html','404.html','project-sheet.html','style.css','app.js','project-index.js','projects.json','robots.txt','sitemap.xml','.nojekyll'):
    shutil.copy2(ROOT/name,target/name)
for name in ('assets','projects','colophon','diplomash'):
    shutil.copytree(ROOT/name,target/name)
print('Packaged explicit portfolio pages and assets; tooling, profile files and Git data excluded.')
