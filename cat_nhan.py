# Cắt ảnh nhãn. Dùng: python3 cat_nhan.py  (cần: pip install pillow)
# Mỗi dòng: mã KK: (ô kệ, x, y, rộng, cao theo tỉ lệ 0-1, góc xoay ngược chiều kim đồng hồ)
import os
from PIL import Image
CROP={'KK-0001':('F1_1_1_1',0.672,0.488,0.116,0.356,90)}
for kk,(o,x,y,w,h,goc) in CROP.items():
    im=Image.open(f'img/big/{kk}.jpg'); W,H=im.size
    c=im.crop((round(x*W),round(y*H),round((x+w)*W),round((y+h)*H))).rotate(goc,expand=True)
    c.resize((c.width*2,c.height*2),Image.LANCZOS).save(f'img/nhan_{kk}.jpg',quality=92)
