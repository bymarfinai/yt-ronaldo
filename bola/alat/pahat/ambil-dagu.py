# Garis dagu di gambar depan (desain-kepala/ menggambar leher juga): tingginya dari gambar samping, lengkungnya dicari di tepi rahang.
#   python3 bola/alat/pahat/ambil-dagu.py bola/alat/acuan id1 …      → <id>.dagu.npy = baris terakhir muka tiap kolom; acuan.py membuang yang di bawahnya.
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
def cari(D,k,tanda=None):
    a=np.asarray(Image.open(os.path.join(D,k+'.png'))).astype(float);v=np.load(os.path.join(D,k+'.samping.npy'));K=nd.binary_opening(a[...,3]>127,iterations=2);H,W=K.shape
    my,_,dy,ty=v[2:6];pk=np.where(K.sum(1)>25)[0][0];d0=520+(dy-my)*(520-pk)/(my-ty);bw=np.where(K[:,370:430].any(1))[0][-1];d0=min(tanda or d0,bw-2);jk=(2,3) if tanda else (26,45)            # tanda: tinggi dagu yang ditandai sendiri (opsi 'daguDi' di acuan.json)
    w=np.array([[(400-np.where(K[y,:400])[0][0]) if K[y,:400].any() else 0,(np.where(K[y,400:])[0][-1]) if K[y,400:].any() else 0] for y in range(H)],float)          # setengah lebar kiri, kanan
    lh=np.median(w[max(int(d0)-15,0):min(int(d0)+8,bw-4)],0) if bw-4>int(d0)-10 else w[int(d0)-15];L=nd.gaussian_filter(a[...,:3].mean(2),1.6);gy=np.abs(np.gradient(L,axis=0));gy*=nd.binary_erosion(np.pad(K,((0,1),(0,0))),iterations=9)[:-1]          # tepi bawah gambar (potongan leher) bukan dagu
    kl=np.median(L[600:640,[*range(255,300),*range(500,545)]]);x=np.arange(W);o=(-1,)
    sd=[]
    for i in(0,1):                                                        # sudut rahang: baris terbawah yang masih lebih lebar daripada leher
        r=np.where(w[640:int(d0)+1,i]>lh[i]+7)[0];sd.append((640+r[-1] if len(r) else int(d0)-60,max(lh[i],60)) if lh[i]<200 else (int(d0)-75,150))          # kepang di samping leher: pakai ukuran umum
    if tanda: sd=[(min(q,int(d0)-85),min(max(r,150),180)) for q,r in sd]             # rahang selalu naik ke samping, tidak datar
    for d in np.arange(d0-jk[0],min(d0+jk[1],bw+1),2.):
        for p in(1.8,2.1,2.5,3.,3.6):
            for g in(14,0,-14,-32,-52,-75):
                xj=np.where(x<400,sd[0][1],sd[1][1]);yj=np.where(x<400,sd[0][0],sd[1][0])+g;c=d-(d-np.minimum(yj,d-8))*np.clip(np.abs(x-400)/xj,0,1.6)**p;q=(np.abs(x-400)<xj*.88);n=gy[c[q].round().astype(int).clip(0,H-1),x[q]];n=np.minimum(n,14)*np.where(L[(c[q]+14).round().astype(int).clip(0,H-1),x[q]]<.52*kl,-.6,1);s=n.mean()+.5*np.percentile(n,25)-.0006*(d-d0)**2-.018*max(0,-g)          # di bawah dagu tidak boleh masih ada janggut
                if s>o[0]: o=(s,d,p,np.where(np.abs(x-400)<=xj+4,c,9999.))
    return o,d0,bw,sd
if __name__=='__main__':
    from multiprocessing import Pool
    import json;D=sys.argv[1];AJ=json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','acuan.json')))
    def satu(k):
        o,d0,bw,sd=cari(D,k,AJ.get(k,{}).get('daguDi'));np.save(os.path.join(D,k+'.dagu.npy'),o[3]);return '%-28s dagu %d (samping %d, gambar habis %d) nilai %.1f lengkung %.1f'%(k,o[1],d0,bw,o[0],o[2])
    with Pool(3) as p:
        for t in p.imap(satu,sys.argv[2:]): print(t)
