import sys,glob,re
from PIL import Image,ImageDraw
v=sys.argv[1]; fs=sorted(glob.glob(f'prev/{v}_*.jpg'),key=lambda f:float(re.findall(r'_([\d.]+)\.jpg',f)[0]))
W,H=640,360; cols=4; rows=(len(fs)+cols-1)//cols
c=Image.new('RGB',(W*cols,H*rows),'gray'); d=ImageDraw.Draw(c)
for i,f in enumerate(fs):
  im=Image.open(f).resize((W,H)); c.paste(im,((i%cols)*W,(i//cols)*H)); d.text(((i%cols)*W+8,(i//cols)*H+6),re.findall(r'_([\d.]+)\.jpg',f)[0],fill='red')
c.save(f'/tmp/hoja_{v}.jpg',quality=85)
