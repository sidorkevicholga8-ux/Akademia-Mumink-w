import glob,base64,io
from PIL import Image
S='src/'
css=''.join(open(f).read() for f in sorted(glob.glob(S+'0*.css')))
html=''.join(open(f).read() for f in sorted(glob.glob(S+'1*.html')))
js=open(S+'20-app.js').read()
def uri(name):
    d=base64.b64decode(open(name+'.b64').read().strip()); Image.open(io.BytesIO(d)).load()
    return 'data:image/png;base64,'+base64.b64encode(d).decode()
html=html.replace('/*CSS*/',css)
for k,f in [('LOGO','logo'),('ABC','abc'),('MIS','mis'),('GARDEN','garden'),('STAR','star')]:
    html=html.replace('{{%s}}'%k,uri(f))
html=html.replace('{{IG}}',open('ig.path').read().strip())
assert '{{' not in html
html+='<script>\n'+js+'</script>\n</body>\n</html>\n'
open('index.html','w').write(html); print(len(html))
