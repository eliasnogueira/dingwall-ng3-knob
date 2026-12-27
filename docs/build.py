from pathlib import Path
import subprocess
root = Path(__file__).resolve().parent
for name, title in [('drawing','Technical drawing'), ('PROMPT','Adaptation prompt')]:
    body = subprocess.check_output(['pandoc','-f','gfm','-t','html5',name+'.md'],cwd=root,text=True)
    (root/(name.lower()+'.html')).write_text(f'''<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>{title} · NG3</title>
<style>body{{max-width:900px;margin:4% auto;padding:0 4%;font:17px/1.55 system-ui;color:#183541}}img,table{{width:100%;height:auto}}table{{border-collapse:collapse}}th,td{{text-align:left;padding:9px;border-bottom:1px solid #ccdfe2}}th,pre{{background:#edf5f5}}pre{{white-space:pre-wrap;overflow-wrap:anywhere;padding:16px}}a,strong{{color:#006658}}tr,img{{break-inside:avoid}}</style>
<a href="../index.html">← NG3 configurator</a> · <a href="drawing.html">Drawing</a> · <a href="prompt.html">Adaptation prompt</a>
{body}</html>''',encoding='utf-8')
