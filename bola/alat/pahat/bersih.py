# langkah 2: buang noda tekstur badan, ratakan warna kulit dan kain -> tex1.png, bersih.glb. Warna acuan (W) dan batas tinggi ditulis untuk Ronaldo
# rapikan warna badan (di bawah dagu): tiap piksel tekstur → posisi 3D → kelas bahan (kulit/merah/hijau/putih) lewat suara tetangga 3D; kulit dihaluskan
from ambil import *
from scipy.spatial import cKDTree
from scipy import ndimage as nd
import sys
A=np.asarray(Image.open('tex0.png'),'f4');N=2048;M=np.load('M.npy');ada=~np.isnan(M[...,0]);Y=M[...,1]
W=np.array([[232,155,104],[190,22,32],[44,84,54],[222,218,216]],'f4')
bad=ada&(Y<.655);p=M[bad];c=A[bad]
R_,G_,B_=c.T;y=p[:,1];kel=np.where(G_>R_*.98,2,np.where(G_<R_*.42,1,0));kel[(y<.13)&(np.abs(R_-G_)<38)&(R_>70)]=3;Wc=W/(W.sum(1,keepdims=True))
# abu/putih & hijau vs gelap: putih hanya di sepatu
kel[(kel==2)&(y<.4)]=1
kel[(kel==0)&(y<.05)]=3
pilih=np.random.default_rng(1).permutation(len(p))[:260000];t=cKDTree(p[pilih]);kp=kel[pilih];cp=c[pilih]
def rata(q,k,r,f): 
    d,i=t.query(q,k=k,distance_upper_bound=r,workers=4);ok=i<len(pilih);i=np.where(ok,i,0);return f(np.where(ok,np.exp(-(d/r)**2*2),0),i)
kelas=np.empty(len(p),'i4')
for a in range(0,len(p),200000):
    q=p[a:a+200000];v=rata(q,40,.007,lambda w,i:np.stack([(w*(kp[i]==j)).sum(1) for j in range(4)],1));kelas[a:a+200000]=(v*np.array([1,1,1.25,1])).argmax(1)
# kulit & tiap kelas: warna halus dari contoh yang bersih saja
terang=cp.sum(1);baku=np.zeros(len(pilih),bool)
for j in range(4): m=kp==j;baku|=m&(terang>np.quantile(terang[m],.18))&(np.abs(cp/(terang[:,None]+1)-Wc[j]).sum(1)<.12)
H=c.copy()
for j in (0,1,2,3):
    b=np.flatnonzero(baku&(kp==j));tj=cKDTree(p[pilih][b]);cj=cp[b];m=np.flatnonzero((kelas==j) if j in(0,2) else (kelas==j)&(kel!=j))
    for a in range(0,len(m),150000):
        q=m[a:a+150000];d,i=tj.query(p[q],k=40,workers=4);w=np.exp(-(d/np.maximum(d[:,-1:],1e-4))**2*1.5);H[q]=(w[...,None]*cj[i]).sum(1)/w.sum(1)[:,None]
H[kelas==2]=np.array([28,92,52])
hl=cp[baku&(kp==0)&(p[pilih][:,1]<.6)];K0=np.median(hl,0)*1.045;print('kulit',K0);f=np.clip((.655-p[:,1])/.03,0,1)[:,None]*(kelas==0)[:,None];tgt=K0*.8+H*.2;asli=c*(kel==0)[:,None]+H*(kel!=0)[:,None];H=np.where((kelas==0)[:,None],asli*(1-f)+tgt*f,H)
for z in (0,): pass
O=A.copy();O[bad]=H
# tepi pulau UV: isi keluar supaya tidak bocor
i=nd.distance_transform_edt(~ada,return_distances=False,return_indices=True);O=O[i[0],i[1]]
Image.fromarray(O.clip(0,255).astype('u1')).save('tex1.png');print('kelas',np.bincount(kelas),'berubah',(kelas!=kel).sum())
def tulis(f,o,tex):
    b=open(f,'rb').read();L=struct.unpack('<I',b[12:16])[0];g=json.loads(b[20:20+L]);bi=bytearray(b[28+L:]);e=io.BytesIO();Image.open(tex).save(e,'JPEG',quality=93,subsampling=0);e=e.getvalue();v=g['bufferViews'][g['images'][0]['bufferView']]
    while len(bi)%4: bi.append(0)
    v['byteOffset']=len(bi);v['byteLength']=len(e);bi+=e
    while len(bi)%4: bi.append(0)
    g['images'][0]['mimeType']='image/jpeg';g['buffers'][0]['byteLength']=len(bi);j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4);open(o,'wb').write(struct.pack('<III',0x46546C67,2,28+len(j)+len(bi))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(bi),0x004E4942)+bytes(bi))
tulis('rig.glb','bersih.glb','tex1.png')
