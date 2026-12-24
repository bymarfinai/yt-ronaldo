"""Ujung untai yang dicat pirang (opsi "ujung" di acuan.json).

Gambar 2D hanya memberi tahu letaknya, bukan bentuknya. Jadi ujungnya dihapus dulu dari tiga gambar acuan, lalu dipasang
lagi sebagai butiran 3D yang menggantung di tepi rambut."""
import os,shutil,tempfile
import numpy as np
from PIL import Image
from scipy import ndimage as nd
SK=.0004;YM=.8136;KZ=520
def cari(A,K,kulit):                                                         # lebih kuning daripada kulit dan menempel pada rambut gelap
    r,g,b=(nd.gaussian_filter(A[...,i],1.5) for i in range(3));L=(r+g+b)/3;m=nd.binary_opening(K&(g/(r+1)>kulit[1]/kulit[0]+.065)&(b/(r+1)<.70)&(L>.80*kulit.mean()),iterations=2)
    l,_=nd.label(nd.binary_dilation(m,iterations=2));k=np.unique(l[nd.binary_dilation(K&(L<.5*kulit.mean()),iterations=8)&(l>0)]);m&=np.isin(l,k[k>0]);l,n=nd.label(m);u=np.bincount(l.ravel());u[0]=0;return l,[i for i in range(1,n+1) if u[i]>160]
def bersihkan(fa):                                                           # salinan gambar tanpa ujung pirang di map sementara, plus letak ujungnya
    d=tempfile.mkdtemp();n=os.path.basename(fa)[:-4];t={};kulit=None
    for e in('.png','.samping0.png','.belakang.png'):
        a=np.asarray(Image.open(fa[:-4]+e)).astype(float);A=a[...,:3].copy();K=nd.binary_erosion(a[...,3]>127,iterations=3)
        if kulit is None: p=A[600:640,[*range(255,300),*range(500,545)]].reshape(-1,3);kulit=np.median(p[p.mean(1)>np.median(p.mean(1))],0)
        l,k=cari(A,K,kulit);t[e]=[];M=np.zeros(l.shape,bool)
        for i in k: y,x=np.nonzero(l==i);t[e].append((x.mean(),y.mean(),np.ptp(x)+7,np.ptp(y)+7));M|=l==i
        M=nd.binary_dilation(M,iterations=9);H=len(M);Y=np.arange(H)[:,None]+np.zeros((1,M.shape[1]),int);b=np.where(M,H-1,Y);b=np.minimum.accumulate(b[::-1],0)[::-1];b=np.minimum(b+2,H-1);isi=np.stack([np.take_along_axis(A[...,c],b,0) for c in range(3)],-1);isi=nd.gaussian_filter(isi,(1,5,0));w=nd.gaussian_filter(M.astype(float),1.5)[...,None]
        A=A*(1-w)+isi*w;Image.fromarray(np.dstack([A,a[...,3]]).clip(0,255).astype('u1')).save(os.path.join(d,n+e))
    for e in os.listdir(os.path.dirname(fa)):
        if e.startswith(n+'.') and not os.path.exists(os.path.join(d,e)): shutil.copy(os.path.join(os.path.dirname(fa),e),d)
    return os.path.join(d,n+'.png'),t
def pasang(t,sp,npy,P2,rambut,texel,naik):                                        # butiran di permukaan rambut: depan |x|<.085, samping dua sisi, belakang |x|<.09
    V=np.concatenate([P2[P2[:,1]>.70]]+rambut);my=np.load(npy)[2];ku=np.load(npy)[6]-22;ka,kb,kf=sp.skala;kf*=SK;L=[]
    for x,y,w,h in t['.png']:
        if abs(x-400)*SK<.085: L.append(((x-400)*SK,YM-(y-520)*SK,None,0))
    for x,y,w,h in t['.samping0.png']:
        z=(ku-x)*kf-.027;v=YM-(y-my)*(ka if y<my else kb)*SK
        if -.095<z<.060: L+=[(None,v,z,1),(None,v,z,-1)]
    for x,y,w,h in t['.belakang.png']:
        if abs(x-400)*SK<.085: L.append(((x-400)*SK,YM-(y-520)*SK,None,2))
    L=[(x,y+naik,z,s) for x,y,z,s in L];r=float(np.clip(np.median([q[2] for q in t['.png']+t['.belakang.png']])*SK/2,.0065,.0095));i,j=np.meshgrid(np.arange(11),np.arange(14),indexing='ij');th=i*np.pi/10;n=np.stack([np.sin(th)*np.cos(j*np.pi/7),np.cos(th),np.sin(th)*np.sin(j*np.pi/7)],-1).reshape(-1,3);q=lambda i,j:i*14+j%14;i,j=(k.ravel() for k in np.meshgrid(np.arange(10),np.arange(14),indexing='ij'));F=np.concatenate([np.stack([q(i,j),q(i,j+1),q(i+1,j+1)],1),np.stack([q(i,j),q(i+1,j+1),q(i+1,j)],1)]);B=[]
    e=n*[1,1.55,1];e=e*np.where(n[:,1:2]>0,1-.35*n[:,1:2]**2*[1,0,1],1)          # membulat di bawah, meruncing ke dalam rambut
    c=np.cross(e[F[:,1]]-e[F[:,0]],e[F[:,2]]-e[F[:,0]]);F=F[np.linalg.norm(c,axis=1)>1e-9];c=np.cross(e[F[:,1]]-e[F[:,0]],e[F[:,2]]-e[F[:,0]]);F=F if (c*n[F[:,0]]).sum()>0 else F[:,::-1]
    for x,y,z,s in L:                                                        # ditempel ke permukaan terluar di atas ujungnya
        if s in(1,-1): m=(V[:,0]*s>0)&(np.abs(V[:,2]-z)<.007)&(np.abs(V[:,1]-y-.008)<.010);p=[s*np.percentile(np.abs(V[m,0]),85)-s*r*.35,y,z] if m.any() else None
        else: d=1 if s==0 else -1;m=(V[:,2]*d>0)&(np.abs(V[:,0]-x)<.007)&(np.abs(V[:,1]-y-.008)<.010);p=[x,y,d*np.percentile(V[m,2]*d,85)-d*r*.35] if m.any() else None
        if p: B.append((e*r+p,F,n,np.tile(texel,(len(n),1))))
    return B
