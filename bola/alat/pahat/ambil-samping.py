# Potong lembar KEPALA SAMPING kiriman user (2 baris, layar hijau, menghadap kiri = sisi kiri tokoh) jadi satu gambar per pemain, disejajarkan dengan gambar depannya dan batok model.
#   python3 bola/alat/pahat/ambil-samping.py lembar.png bola/alat/acuan id1 … id12      → bola/alat/acuan/<id>.samping0.png + <id>.samping.npy
# .samping0.png = potongan asli (latar transparan); .samping.npy = letak patokannya (mata, dagu, puncak, telinga, dahi, belakang). Penyejajaran ke bidang samping dikerjakan samping.py.
import sys,os,json,numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.interpolate import PchipInterpolator as Pc
SINI=os.path.dirname(os.path.abspath(__file__));SK=.0004
A=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float);D=sys.argv[2];ID=sys.argv[3:];H,W=A.shape[:2]
latar=A[...,1]>np.maximum(A[...,0],A[...,2])*1.12+14;tepi=nd.binary_dilation(latar,iterations=2);i=nd.distance_transform_edt(tepi,return_distances=False,return_indices=True);A=np.where((latar|(tepi&(A[...,1]>A[...,0])))[...,None],A[i[0],i[1]],A)
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from kepalaLembar import kepala;lb,bs,ob=kepala(latar,len(ID))
def mata(a,m):                                                            # tengah bola mata: gumpal putih di paruh atas-kiri, digabung pupilnya
    h,w=m.shape;p=(a.min(2)>205)&(a.max(2)-a.min(2)<28)&m;p[:int(h*.38)]=0;p[int(h*.66):]=0;p[:,int(w*.42):]=0;l,n=nd.label(p);u=np.bincount(l.ravel());u[0]=0;o=[]
    for k in np.argsort(u)[::-1][:2]:
        if u[k]>u.max()*.25: o.append(np.argwhere(l==k))
    o=np.concatenate(o);return (o[:,0].min()+o[:,0].max())/2,o[:,1].max(),o[:,0].max()-o[:,0].min()
def dagu(m):                                                              # titik terbawah rahang depan, sebelum leher
    b=np.where(m.any(0),m.shape[0]-1-np.argmax(m[::-1],0),0);w=m.shape[1];r=b[:int(w*.62)];v=nd.gaussian_filter1d(r.astype(float),1.5)
    for c in range(int(w*.12),len(v)-3):
        if v[c]>=v[c-3:c+4].max()-1e-6 and v[c]>m.shape[0]*.8 and v[min(c+8,len(v)-1)]<=v[c]+.5: return v[c]
    return v[int(w*.25)]
TL=os.path.join(D,'_telinga.npy');X_=json.load(open(os.path.join(SINI,'../acuan.json')))
for k,j in zip(ID,bs):
    f=np.asarray(Image.open(os.path.join(D,k+'.png')))[...,3]>127;f=nd.binary_opening(f,iterations=2);sl=ob[j-1];y0,x0=sl[0].start,sl[1].start;m=(lb==j)[sl];a=A[sl];h,w=m.shape
    my,mx,mt=mata(a,m);dy=dagu(m);tk=X_.get(k,{}).get('sampingTitik') or {};my=tk.get('mata',my);ty=np.where(m.sum(1)>12)[0][0];F0=np.where(f.sum(1)>25)[0][0];C=f[:,400-40:400+40].all(1);bw=np.where(C)[0][-1]
    # dagu gambar depan: lebar menyempit ke leher; pakai baris dagu dari lebar terkecil tepi bawah
    s1=(520-F0)/(my-ty);g=a@[.3,.59,.11];g=(g-nd.gaussian_filter(g,14))
    tl=np.load(TL) if os.path.exists(TL) else None;px,py=mx+.332*(dy-ty),my+.09*(dy-ty)
    if tl is None: r=(int(py-46),int(px-38));np.save(TL,g[r[0]:r[0]+92,r[1]:r[1]+76]);tl=np.load(TL)
    b=(-9,)
    def cari(z):                                                          # kepala di lembar beda-beda besarnya: pola telinga diperbesar z kali
        t_=tl if z==1 else nd.zoom(tl,z,order=1);hh,ww=t_.shape;d_=int(max(0,z-1)*40)+(0 if z==1 else 12);o=(-9,)
        for yy in range(int(py-20-hh//2-d_),int(py+20-hh//2+d_)):
            for xx in range(int(px-24-ww//2),int(px+24-ww//2+d_)):
                q=g[max(yy,0):yy+hh,xx:xx+ww]
                if q.shape!=t_.shape: continue
                o=max(o,((q*t_).sum()/np.sqrt((q*q).sum()*(t_*t_).sum()),yy+hh//2,xx+ww//2))
        return o
    b=cari(1)
    if b[0]<.6: b=max([b]+[cari(z) for z in(.88,.94,1.06,1.13,1.2)])
    ex,ey=(b[2],b[1]) if b[0]>.45 else (px,py)
    if 'telinga' in tk: ex,ey=tk['telinga'][0]+22,tk['telinga'][1]                 # opsi 'sampingTitik' di acuan.json: baris mata dan tengah telinga di potongan samping, kalau salah terbaca
    r=int(my-.115*(dy-ty));dh=np.where(m[r])[0][0];bl=[np.where(m[v])[0][-1] for v in range(int(my-.08*(dy-ty)),int(my+.02*(dy-ty)))]
    print('%-26s mata %.0f,%.0f dagu %.0f puncak %d s_atas %.2f | telinga %.2f (%.0f,%.0f) dahi %d belakang %.0f | F0 %d'%(k,my,mx,dy,ty,s1,b[0],ey,ex,dh,np.median(bl),F0))
    np.save(os.path.join(D,k+'.samping.npy'),np.array([y0,x0,my,mx,dy,ty,ex,ey,dh,np.median(bl),b[0]]))
    c=np.dstack([a,m*255.]).clip(0,255).astype('u1');Image.fromarray(c,'RGBA').save(os.path.join(D,k+'.samping0.png'))
