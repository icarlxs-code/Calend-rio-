"""Recria o visual Canvas de reserva a partir do SDF do Sininho WebGL.
Não altera o ícone oficial do app. Requer NumPy e Pillow.
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
P=Path(__file__).parent
def smooth(a,b,x):
 q=np.clip((x-a)/(b-a),0,1);return q*q*(3-2*q)
def mix(a,b,k):
 return a*(1-k[...,None])+np.array(b)*k[...,None]
def rgba(name,rgb,alpha):
 px=np.concatenate((np.clip(rgb,0,1)*255,np.clip(alpha,0,1)[...,None]*255),axis=2)
 Image.fromarray(np.uint8(np.rint(px))).save(P/(name+'.webp'),quality=90,method=6,exact=True)
tex=np.array(Image.open(P.parent/'vivo'/'corpo-refinado-sdf.png')).astype(float)
field=((tex[:,:,0]*256+tex[:,:,1])/65535)*512-256
d2=np.array(Image.fromarray(field.astype('float32')).resize((1024,1024),Image.Resampling.BILINEAR))
d=d2[96:912,96:868]
y,x=np.indices(d.shape).astype(float)
ap=np.clip(.6-d,0,1)
skin=mix(np.broadcast_to([1,.523,.149],(*d.shape,3)),[.996,.421,.075],smooth(.08,.83,y/757))
skin=mix(skin,[1,.582,.196],np.exp(-2.4*(((x-250)/345)**2+((y-215)/490)**2))*.28)
skin=mix(skin,[.956,.350,.057],smooth(480,780,y)*.25)
no=np.gradient(d)
lg=np.maximum(.001,np.hypot(no[0],no[1]))
edge=1-smooth(0,82,abs(d))
skin=mix(skin,[1,.66,.28],np.maximum(0,(-.59*no[1]-.81*no[0])/lg)*edge*.105)
skin=mix(skin,[.79,.235,.008],np.maximum(0,(.66*no[1]+.74*no[0])/lg)*edge*.17)
cavity=np.hypot((x-384)/345,(y-703)/55)
skin=mix(skin,mix(np.broadcast_to([.60,.13,0],(*d.shape,3)),[.81,.20,.016],smooth(656,731,y)),1-smooth(.984,1.012,cavity))
rgba('corpo',skin,ap)
def oval(name,w,h,colors,highlight=False):
 y,x=np.indices((h,w)).astype(float)
 q=np.hypot((x-(w-1)/2)/(w/2-1),(y-(h-1)/2)/(h/2-1))
 colors=mix(np.broadcast_to(colors[0],(h,w,3)),colors[1],smooth(0,h,y))
 if highlight:
  light=np.hypot(x-w*.72,y-h*.235)
  colors=mix(colors,[1,1,.995],1-smooth(h*.117,h*.131,light))
 rgba(name,colors,1-smooth(.988,1.009,q))
oval('olho',230,216,([1,.998,.994],[.987,.971,.962]))
oval('pupila',130,132,([.206,.150,.107],[.147,.103,.071]),True)
def brow():
 im=Image.new('RGBA',(584,320));p=ImageDraw.Draw(im)
 a,b,c=[(x*4,y*4) for x,y in [(19,61),(63,-3),(127,21)]]
 pts=[((1-t)**2*a[0]+2*(1-t)*t*b[0]+t*t*c[0],(1-t)**2*a[1]+2*(1-t)*t*b[1]+t*t*c[1]) for t in np.linspace(0,1,64)]
 p.line(pts,fill='#36261b',width=112,joint='curve')
 for x,y in [pts[0],pts[-1]]:p.ellipse((x-55,y-55,x+55,y+55),fill='#36261b')
 im=im.resize((146,80),Image.Resampling.LANCZOS)
 im.save(P/'sob-l.webp',quality=92,method=6)
 im.transpose(Image.Transpose.FLIP_LEFT_RIGHT).save(P/'sob-r.webp',quality=92,method=6)
brow()
