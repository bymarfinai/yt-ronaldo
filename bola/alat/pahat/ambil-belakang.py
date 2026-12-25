# Potong lembar KEPALA BELAKANG kiriman user (2 baris, layar hijau) jadi satu gambar per pemain, dipaskan ke gambar depannya (yang dicerminkan).
#   python3 bola/alat/pahat/ambil-belakang.py lembar.png bola/alat/acuan id1 … id12      → bola/alat/acuan/<id>.belakang.png
# Gambar depan (<id>.png dari ambil-acuan.py) harus sudah ada. Ukuran sama: 800 × 1010, 1 px = 0,0004 satuan model; kiri gambar = kiri tokoh.
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage as nd
A=np.asarray(Image.open(sys.argv[1]).convert('RGB')).astype(float);D=sys.argv[2];ID=sys.argv[3:];H,W=A.shape[:2]
latar=A[...,1]>np.maximum(A[...,0],A[...,2])*1.12+14;tepi=nd.binary_dilation(latar,iterations=2);i=nd.distance_transform_edt(tepi,return_distances=False,return_indices=True);A=np.where((latar|(tepi&(A[...,1]>A[...,0])))[...,None],A[i[0],i[1]],A)
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from kepalaLembar import kepala,rapat,renggang,rendahkan,tegakkan;lb,bs,ob=kepala(latar,len(ID))
for k,j in zip(ID,bs):
    f=np.asarray(Image.open(os.path.join(D,k+'.png')))[...,3]>127;fl=os.path.join(D,k+'.lebar.npy');lw=float(np.load(fl)) if os.path.exists(fl) else 0;m=lb==j;fp=os.path.join(D,k+'.puncak.npy');pu=float(np.load(fp)) if os.path.exists(fp) else 0;f=tegakkan(f,pu)
    if lw>384: f=f[:,np.clip(np.round(400+renggang(np.arange(800)-400.,lw)),0,799).astype(int)]          # siluet depan dikembalikan ke lebar asli untuk dicocokkan
    y0,x0,x1=ob[j-1][0].start,ob[j-1][1].start,ob[j-1][1].stop
    q=4;T=f[::q,::q][:160].astype(float);best=(-1,)                       # gambar belakang dilihat dari belakang: kiri gambar = kiri tokoh, jadi dicerminkan dulu supaya sejajar gambar depan
    for z in np.arange(1.90,2.62,.02):
        yy,xx=np.mgrid[0:250,0:200]*q;g=nd.map_coordinates(m[y0:,x0:x1].astype(float),[(yy-40)/z,(x1-x0-1)-(xx-20)/z],order=1)[:220]
        F_=np.fft.rfft2;c=np.fft.irfft2(F_(T-.5,(512,512))*np.conj(F_((g-.5),(512,512))),(512,512))
        for _ in [0]:
            sy,sx=np.unravel_index(np.argmax(c),c.shape);sy=sy-512 if sy>256 else sy;sx=sx-512 if sx>256 else sx
            h=nd.shift(g,(sy,sx),order=0)[:160];iou=(np.minimum(h,T)).sum()/np.maximum(h,T).sum()
            if iou>best[0]: best=(iou,z,sy*q+40,sx*q+20)
    # haluskan di ukuran penuh
    T=f[:640:2,::2]
    def coba(z,ty,tx): yy,xx=np.mgrid[0:320,0:400]*2;h=nd.map_coordinates(m[y0:,x0:x1].astype(float),[(yy-ty)/z,(x1-x0-1)-(xx-tx)/z],order=1)>.5;return (h&T).sum()/(h|T).sum()
    v=list(best[1:]);o=coba(*v)
    for lg in((.01,3,3),(.004,1,1)):
        ubah=True;it=0
        while ubah and it<9:
            ubah=False;it+=1
            for a in range(3):
                for t in(-1,1):
                    w=v[:];w[a]+=t*lg[a]
                    if a==0: w[1]+=(v[1]-300)*(w[0]/v[0]-1);w[2]+=(v[2]-400)*(w[0]/v[0]-1)
                    e=coba(*w)
                    if e>o+1e-5: v,o,ubah=w,e,True
    z,ty,tx=v;Y,X=np.mgrid[0:1010,0:800];X=400+rapat(X-400.,max(400-tx,tx+(x1-x0)*z-400) if lw>384 else 0);ko=[(rendahkan(Y*1.,pu)-ty)/z+y0,(x1-1)-(X-tx)/z];g=np.stack([nd.map_coordinates(A[...,i],ko,order=3,mode='nearest') for i in range(3)]+[nd.map_coordinates(m*255.,ko,order=1)],-1)
    Image.fromarray(g.clip(0,255).astype('u1'),'RGBA').save(os.path.join(D,k+'.belakang.png'));print(k,'cocok %.3f'%o,'skala %.2f'%z,flush=True)
