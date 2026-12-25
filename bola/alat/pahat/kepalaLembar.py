# Cari tiap kepala di lembar layar hijau, urut baris atas lalu bawah, kiri ke kanan. Dua kepala yang bersentuhan dipisah di leher tersempitnya.
import numpy as np
from scipy import ndimage as nd
def _besar(m,batas):
    l,n=nd.label(m);u=np.bincount(l.ravel());return l,[k for k in range(1,n+1) if u[k]>batas]
def kepala(latar,jumlah):
    H,W=latar.shape;m=nd.binary_opening(~latar,iterations=1);lb,bs=_besar(m,H*W*.012)
    if len(bs)<jumlah:
        d=nd.distance_transform_edt(m)
        for e in range(2,40):                                             # dikikis sampai jumlah kepalanya pas, lalu tiap piksel ikut inti terdekat di gumpalnya sendiri
            l2,b2=_besar(d>e,H*W*.006)
            if len(b2)>=jumlah: break
        ti=np.where(np.isin(l2,b2),l2,0);i=nd.distance_transform_edt(ti==0,return_distances=False,return_indices=True);baru=np.where(m&np.isin(lb,bs),ti[i[0],i[1]],0);lb,bs=baru,b2
    ob=nd.find_objects(lb);bs=sorted(bs,key=lambda k:((ob[k-1][0].start+ob[k-1][0].stop)/2>H/2,ob[k-1][1].start));print(len(bs),'kepala');assert len(bs)==jumlah
    return lb,bs,ob
BATAS,MUKA=384.,262.
def rapat(d,lebar):                                                       # rambut lebih lebar dari bidang gambar (800 px): bagian di luar telinga dirapatkan supaya siluetnya utuh; d = jarak piksel dari tengah
    if lebar<=BATAS: return d
    a=np.abs(d);return np.where(a>MUKA,np.sign(d)*(MUKA+(a-MUKA)*(lebar-MUKA)/(BATAS-MUKA)),d)
def renggang(d,lebar):                                                    # kebalikannya
    if lebar<=BATAS: return d
    a=np.abs(d);return np.where(a>MUKA,np.sign(d)*(MUKA+(a-MUKA)*(BATAS-MUKA)/(lebar-MUKA)),d)
LIPAT=330.
def rendahkan(Y,lebih):                                                   # rambut lebih tinggi dari bidang gambar (520 px di atas garis mata): bagian di atas dahi dirapatkan supaya puncaknya utuh, tidak rata terpotong; lebih = berapa px yang keluar
    return np.where(Y<LIPAT,Y-lebih*(1-np.minimum(Y,LIPAT)/LIPAT)**2,Y) if lebih>0 else Y
def tegakkan(f,lebih):                                                    # kebalikannya untuk siluet depan (H × W)
    if lebih<=0: return f
    y=np.arange(f.shape[0],dtype=float);return f[np.clip(np.round(np.interp(y,rendahkan(y,lebih),y)),0,f.shape[0]-1).astype(int)]
