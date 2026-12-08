"""Extrai placas e gestos da pintura aprovada, sem redimensioná-la."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFilter
import numpy as np

root = Path(__file__).resolve().parent
im = Image.open(root/'arte-aprovada.png').convert('RGBA')
a = np.array(im).astype(float)
h, w = a.shape[:2]
Y, X = np.mgrid[:h,:w]
red, green, blue, alpha = a.transpose(2,0,1)
eyes = np.array(Image.open(root/'olhos.png'))
brown = (alpha/255) * np.clip((121-green)/29,0,1) * np.clip((148-red)/42,0,1)
brow = brown * (Y>407)*(Y<503) * (X>354)*(X<732)
pupil = brown * (Y>529)*(Y<675)*((eyes[:,:,:2].max(2))>235)
# A máscara contém também o brilho branco no interior exato da pupila.
for l,r in [(408,529),(552,675)]:
 for y in range(530,675):
  xs=np.flatnonzero(pupil[y,l:r]>.5)+l
  if len(xs)>5: pupil[y,xs[0]:xs[-1]+1]=1
mouth=np.clip((.76-red/255+.8*blue/255)/.13,0,1)
mouth=np.maximum(mouth,np.clip((red-2.32*green-39)/28,0,1)*(green<118))
mouth *= ((red-green)>31) * (X>459)*(X<623)*(Y>663)*(Y<803)*(green<128)
# A cor laranja circundante permanece intacta; só a boca é recortada.
feats=np.uint8(np.stack([pupil, brow, mouth],2)*255)
Image.fromarray(feats).save(root/'expressoes.png',optimize=True)
mask=(np.maximum(brow,mouth)>.13)
matte=Image.fromarray(np.uint8(mask)*255).filter(ImageFilter.MaxFilter(7)).filter(ImageFilter.GaussianBlur(2))
skin=np.empty_like(a,dtype=np.uint8)
for i in range(3):
 u=(Y-420)/430
 skin[:,:,i]=np.uint8(np.clip([255,126,28][i]+u*[-1,-13,-11][i] + ((X-520)/230)**2*[-1,-3,-6][i],0,255))
for cx,cy in [(442,602),(640,602)]:
    sclera = np.clip((1 - ((X-cx)/98)**2 - ((Y-cy)/100)**2)*28,0,1)
    for i,c in enumerate([250,248,247]):
        skin[:,:,i] = np.uint8(skin[:,:,i]*(1-sclera)+c*sclera)
skin[:,:,3]=a[:,:,3]
clean=Image.composite(Image.fromarray(skin),im,matte)
clean.save(root/'placa.webp',lossless=True,method=6)
# Remover a sombrinha pela cor da própria pintura; acompanhar a borda do sino
# na zona do braço levantado. O braço de repouso espelha a mão pintada solta.
neutral=np.array(clean)
right= np.interp(Y,[0,600,660,700,735,770,815,860,880,915,970,1171],[795,795,803,816,829,841,854,864,863,856,817,817])
rm=(Y<265)|((blue>red*.79)&(red<130)&(green<112)&(Y<750)&(X>510))
neutral[:,:,3]=np.uint8(neutral[:,:,3]*np.where(Y<919,np.clip((right-X)/1.7,0,1),1)*(~rm))
relax=Image.fromarray(neutral)
left=np.array(relax)
# Raiz da manga fica dentro do corpo; o restante é literalmente a pintura original.
line=np.interp(Y,[675,686,739,779,823,894,922],[275,282,267,251,241,237,237])
left[:,:,3]=np.uint8(left[:,:,3] * np.clip((line-X)/5,0,1) * np.clip((Y-786)/18,0,1) * (Y<=925))
arm=Image.fromarray(left)
edge=np.interp(Y,[0,675,696,733,769,803,850,895,920,940,1171],[0,262,264,258,250,235,221,219,228,248,248])
neutral[:,:,3]=np.uint8(neutral[:,:,3]*np.where((Y>=675)&(Y<940),np.clip((X-edge)/2,0,1),1))
# O pigmento dorsal remanescente na junta original fica por baixo do braço animado.
blend=np.clip((290-X)/15,0,1)*np.clip((Y-741)/24,0,1)*np.clip((919-Y)/21,0,1)
neutral[:,:,:3]=np.uint8(neutral[:,:,:3]*(1-blend[:,:,None])+skin[:,:,:3]*blend[:,:,None])
Image.fromarray(neutral).save(root/'repouso.webp',lossless=True,method=6)
rosto=neutral.copy()
mask=(brow>0)|(mouth>0)
rosto[mask,:3]=np.uint8(a[mask,:3])
Image.fromarray(rosto).save(root/'repouso-com-rosto.webp',lossless=True,method=6)
# Atlas de um só canal RGBA para a mão relaxada, recortada no seu enquadramento.
arm.crop((136,669,290,934)).save(root/'mao-solta.webp',lossless=True,method=6)
