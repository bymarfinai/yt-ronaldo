# Potong lembar muka kiriman user (2 baris × 6) jadi satu gambar ternormalisasi per pemain: jarak mata = 214 px, tengah mata di (400,520).
#   python3 bola/alat/pahat/ambil-acuan.py lembar.webp bola/alat/acuan id1 … id12
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from kepalaLembar import rapat,rendahkan;LEBAR_PUNCAK=50          # px rambut di baris teratas yang dianggap terpotong
A=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float);D=sys.argv[2];ID=sys.argv[3:];os.makedirs(D,exist_ok=True)
sat=A.max(2)-A.min(2);lum=A.mean(2);H,W=lum.shape
putih=(lum>215)&(sat<26);bg=np.median(A[int(H*.02)+30:int(H*.05)+40,W//3:W//2].reshape(-1,3),0)
tp_=np.median(np.r_[A[:6].reshape(-1,3),A[:,:6].reshape(-1,3)],0);bg=tp_ if tp_[1]>200 and tp_[0]<90 and tp_[2]<90 else bg;hijau=bg[1]>200 and bg[0]<90 and bg[2]<90;latar=(np.abs(A-bg).max(2)<16);lb,n=nd.label(latar);besar=np.bincount(lb.ravel());latar=np.isin(lb,[i for i in range(1,n+1) if besar[i]>H*W*.02]);
if hijau:                                                              # layar hijau: sela rambut ikut dibuang, pantulan hijau di tepi diganti warna dalam
    latar=A[...,1]>np.maximum(A[...,0],A[...,2])*1.12+14;i_=nd.distance_transform_edt(nd.binary_dilation(latar,iterations=2),return_distances=False,return_indices=True);A=np.where(latar[...,None]|(nd.binary_dilation(latar,iterations=2)&(A[...,1]>A[...,0]))[...,None],A[i_[0],i_[1]],A);sat=A.max(2)-A.min(2);lum=A.mean(2)
kep=nd.binary_opening(~latar,iterations=2);lk,_=nd.label(kep)
mata=[];pm=nd.binary_opening((lum>185)&(sat<42)&~latar,iterations=1);gelap=lum<80;lm,nm=nd.label(pm)
for i,q in enumerate(nd.find_objects(lm)):                              # putih mata: gumpal putih yang memeluk pupil gelap
    h,w=q[0].stop-q[0].start,q[1].stop-q[1].start
    if not(W*.016<h<W*.05 and W*.012<w<W*.05): continue
    e=tuple(slice(max(0,t.start-w),t.stop+w) for t in q);o=nd.binary_dilation(lm[e]==i+1,iterations=1);y_,x_=np.where(o)
    k=np.c_[x_,y_,np.ones(len(x_))];tp=[]                                # lingkaran dari titik terluar
    for t in np.radians(np.arange(0,360,6)): j=(x_*np.cos(t)+y_*np.sin(t)).argmax();tp.append((x_[j],y_[j]))
    tp=np.array(tp,float);a_,b_,c_=np.linalg.lstsq(np.c_[2*tp,np.ones(len(tp))],(tp**2).sum(1),rcond=None)[0];r=np.sqrt(c_+a_*a_+b_*b_);yy,xx=np.mgrid[0:o.shape[0],0:o.shape[1]];di=(xx-a_)**2+(yy-b_)**2<(r*.9)**2
    if di.sum()<20 or not .15<gelap[e][di].mean()<.75 or not W*.0088<r<W*.024: continue
    mata.append((a_+e[1].start,b_+e[0].start,r))
bersih=[]
for m in sorted(mata,key=lambda m:-m[2]):
    if all(np.hypot(m[0]-n[0],m[1]-n[1])>m[2] for n in bersih): bersih.append(m)
br=[sorted([m for m in bersih if (m[1]<H*.5)==(b==0)]) for b in(0,1)];M=[(a,b) for r in br for a,b in zip(r[::2],r[1::2])];print([len(r) for r in br],'mata');assert len(M)==len(ID)
for k,((x1,y1,r1),(x2,y2,r2)) in zip(ID,M):
    s=(x2-x1)/214;cx,cy=(x1+x2)/2,(y1+y2)/2;Y,X=np.mgrid[0:1010,0:800];mk=lk==np.bincount(lk[int(cy)-9:int(cy)+9,int(cx)-9:int(cx)+9].ravel()).argmax();kl=np.where(mk[max(0,int(cy-520*s)):int(cy+490*s)].sum(0)>3)[0];lb=max(cx-kl[0],kl[-1]-cx)/s;pc=int(round(cy-520*s));lebih=(520-(cy-np.where(mk.any(1))[0][0])/s)*-1+8 if pc>=0 and mk[pc].sum()/s>LEBAR_PUNCAK else 0;ko=[cy+(rendahkan(Y*1.,lebih)-520)*s,cx+rapat(X-400.,lb)*s];np.save(os.path.join(D,k+'.lebar.npy'),lb);np.save(os.path.join(D,k+'.puncak.npy'),lebih)
    g=np.stack([nd.map_coordinates(A[...,i],ko,order=3,mode='nearest') for i in range(3)]+[nd.map_coordinates(mk*255.,ko,order=1)],-1);Image.fromarray(g.clip(0,255).astype('u1'),'RGBA').save(os.path.join(D,k+'.png'));print(k,'mata r',round(r1/s),round(r2/s),'skala %.2f'%(1/s),'lebar %d%s'%(lb,' DIRAPATKAN' if lb>384 else ''),'PUNCAK DIRENDAHKAN %d'%lebih if lebih else '')
