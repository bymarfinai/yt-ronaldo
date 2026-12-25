# Belakang kepala dari gambar kiriman user (bola/alat/acuan/<id>.belakang.png dari ambil-belakang.py). Dipakai acuan.py dan racik.py.
# Yang dibaca: siluet tanpa telinga, daerah rambut tebal (V), cukur tipis (hanya warna), tinggi helai (dari terang gelapnya), dan warnanya.
# Letaknya sejajar gambar depan: 1 px = 0,0004 satuan model, tengah mata (400,520); kolom kanan = kiri tokoh, sama dengan gambar depan.
import os,numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.cluster.vq import kmeans2
SK=.0004;YM=.8136
sm=lambda a,b_,x:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(x,float)-a)/(b_-a),0,1))
gs=nd.gaussian_filter
RUANG=np.array([[.45,.70,.5],[.45,-1.4,.5],[.45,.70,-1.]])
def bersihHijau(A,K):                                                     # pantulan layar hijau di tepi rambut terang diredam
    dl=nd.distance_transform_edt(K);m=(dl<26)&(A.max(2)-A.min(2)>45);at=(dl>40)&(np.arange(len(K))[:,None]<np.where(K.any(1))[0][0]+230);q=np.percentile(A[at][:,1]/(A[at][:,0]+1),90) if at.sum()>500 else .8;A=A.copy();A[...,1]=np.where(m,np.minimum(A[...,1],A[...,0]*np.clip(q,.80,.89)),A[...,1]);return A
def _gumpal(m,kena):                                                      # hanya gumpal yang menyentuh 'kena'
    l,n=nd.label(m);k=np.unique(l[kena&m]);return np.isin(l,k[k>0])
class Belakang:
    def __init__(s,f,panjang=None,ambang=.45,botak=False,tonjol=(),beda=34,batas=None,tengkuk=None,leherTutup=False,cukur=False):
        a=np.asarray(Image.open(f)).astype(float);s.A=bersihHijau(a[...,:3],a[...,3]>127);K=nd.binary_opening(a[...,3]>127,iterations=2);H,W=K.shape;s.H,s.W=H,W;Y,X=np.mgrid[0:H,0:W];s.K0=K;L=s.A.mean(2);s.panjang=panjang;s.tonjol=tonjol;s.botak=botak
        F=s.A@RUANG;bw=np.where(K[:,360:440].all(1))[0][-1];leher=K&(Y>bw-(58 if panjang else 120))&(Y<bw-18)&(np.abs(X-400)<90);s.kulit=np.median(s.A[leher],0);np.random.seed(1);fd=f.replace('.belakang.png','.png');sk=leher
        d_=None
        if panjang and os.path.exists(fd):                                # leher tertutup rambut: warna kulit diambil dari pipi gambar depan
            d_=np.asarray(Image.open(fd)).astype(float)[570:610,300:500,:3].reshape(-1,3);m_=np.median(d_,0)
            if leherTutup or s.kulit.mean()<.62*m_.mean(): s.kulit=m_*.94;sk=K&(np.linalg.norm(s.A/(L[...,None]+1)-m_/(m_.mean()+1),axis=-1)<.16)&(L>.55*m_.mean())&(Y>bw-60)&(np.abs(X-400)<160);leher=sk;print('  leher tertutup rambut, kulit dari muka',f.split('/')[-1],int(sk.sum()))
        ck=kmeans2(F[leher] if leher.sum()>300 or d_ is None else (d_*.94)@RUANG,3,minit='++',seed=1)[0]
        ku=(np.min([np.linalg.norm((F-c)*[.8,1,1],axis=-1) for c in ck],0)<beda)&K;kn=s.A*(s.kulit.mean()/(L[...,None]+1));ku|=(np.linalg.norm(kn-s.kulit,axis=-1)<(26 if panjang else 0))&(L>.40*s.kulit.mean())&K;lr=_gumpal(nd.binary_opening(ku,iterations=2),leher)       # kulit leher
        # telinga dibuang: garis dari atas telinga ke rahang; di rambut panjang hanya yang berwarna kulit
        s.w=np.zeros((2,H));s.telinga=[];y_=np.arange(H)
        for i,d in enumerate((-1,1)):
            r=K[:,400:] if d>0 else K[:,:401][:,::-1];w=np.array([np.where(q)[0][-1] if q.any() else 0 for q in r],float);g=nd.gaussian_filter1d(w,3);c=510+int(np.argmax(g[510:640]));u=c
            while u>370 and not(g[u]-g[u-8]<.8 and g[c]-g[u]>12) and c-u<150: u-=1
            b=max(c,688)
            while b<790 and not(g[b]<g[c]-30 and g[b]-g[b+8]<5): b+=1
            t=np.interp(y_,[u,b+6],[g[u],g[b+6]]);di=(y_>=u)&(y_<=b+6);o=np.where(di,np.minimum(w,t),w)
            if panjang:
                rb=np.zeros(H)
                for y in range(u,b+6):
                    x0,x1=int(min(t[y],w[y])),int(w[y])-4;rb[y]=x1>x0+6 and ku[y,(400+d*np.arange(x0,x1)).clip(0,W-1)].mean()<.35
                rb[:u]=rb[u:u+15].mean()>.5;rb=nd.median_filter(rb,45)>0;o=np.where(rb&di,w,o)          # diputuskan per kelompok baris, supaya tepi rambut terang tidak bergerigi
            s.w[i]=nd.gaussian_filter1d(o,3);s.telinga.append((u,b))
        s.K=K&(X-400<s.w[1][:,None])&(400-X<s.w[0][:,None]);s.R=nd.binary_opening(s.K&~lr,iterations=3) if panjang else s.K&~lr
        if panjang:                                                       # celah telinga ditutup rambut di sekelilingnya
            q=np.pad(s.R,60);q=nd.binary_closing(q,iterations=40)[60:-60,60:-60]&(np.abs(X-400)>170)&(Y>430)&(Y<700);s.R|=q;s.K=s.R|(K&~((np.abs(X-400)>170)&(Y>430)&(Y<800)))
        s.i=nd.distance_transform_edt(~nd.binary_erosion(s.K,iterations=5),return_distances=False,return_indices=True)
        if panjang: s.i=nd.distance_transform_edt(~(nd.binary_erosion(s.R,iterations=4)|(s.K&nd.binary_erosion(lr,iterations=4))),return_distances=False,return_indices=True)
        B=L[s.i[0],s.i[1]];s.hp=(gs(B,1.6)-gs(B,14))/(gs(B,34)+14);s.rf=(gs(B,5)-gs(B,20))/(gs(B,40)+14);s.E=np.sqrt(gs(s.hp**2,11));dl=nd.binary_erosion(s.K,iterations=9);atas=dl&(Y<330)
        s.Et=float(np.percentile(s.E[atas],60)) if atas.any() else 0
        if botak or s.Et<.012: s.botak=True;s.dV=np.zeros((H,W))-9;s.penuh=False;s.C=s.A[s.i[0],s.i[1]];return
        k=np.sqrt(gs(np.where(dl,s.hp,0)**2,8)/(gs(dl.astype(float),8)+1e-3));v=k>s.Et*ambang;v=nd.binary_closing(np.pad(v&s.K,30),iterations=14)[30:-30,30:-30]&s.K;v|=s.K&(Y<np.where(v.any(0),np.argmax(v,0),0)[None]);hr=np.median(F[atas],0);kl=(F*[.8,1,1]);dr=np.linalg.norm(F-hr,axis=-1);dk=np.min([np.linalg.norm(F-c,axis=-1) for c in ck],0);v&=gs((dk/(dr+dk+1e-6)),4)>.33;v=nd.binary_opening(np.pad(v,30,mode='edge'),iterations=9)[30:-30,30:-30]&s.K;v=_gumpal(v,Y<300);v=nd.binary_fill_holes(v);v=(gs(np.where(s.K,v,0).astype(float),9)/(gs(s.K.astype(float),9)+1e-3)>.5)&s.K;v=nd.binary_fill_holes(v)
        if panjang: v|=s.R&(Y>300);v&=s.R|(Y<520)
        if tengkuk:                                                      # rambut pendek yang turun menutup tengkuk: daerah bawah ikut selama warnanya masih warna rambut (0..1, makin kecil makin turun)
            hw=gs((dk/(dr+dk+1e-6)),4);lb=np.array([np.where(q)[0][[0,-1]] if q.any() else (400,400) for q in s.K]);tg=(X>lb[:,:1]+6)&(X<lb[:,1:]-6);v|=(hw>tengkuk)&s.K&(Y>400)&tg;v=nd.binary_closing(np.pad(v,30),iterations=12)[30:-30,30:-30]&s.K;v=nd.binary_opening(np.pad(v,30,mode='edge'),iterations=10)[30:-30,30:-30]&s.K;v=nd.binary_fill_holes(_gumpal(v,Y<300))
        if batas: bt=np.interp(np.arange(W),*zip(*batas));s.bawah=Y>bt[None];v=s.K&~s.bawah
        s.v=v;s.dV=np.where(v,nd.distance_transform_edt(np.pad(v|~s.K,1))[1:-1,1:-1],-nd.distance_transform_edt(~v))*SK                 # jarak ke batas cukur (bukan ke siluet)
        s.penuh=v[600:680,340:460].mean()>.5 and not cukur                # 'cukur': samping kepala dicukur walau rambut belakangnya turun ke tengkuk
        if panjang: k=np.pad(s.R,40);s.dR=((nd.distance_transform_edt(k)-nd.distance_transform_edt(~k))*SK)[40:-40,40:-40]
        s.hr=gs((dk/(dr+dk+1e-6)),2);
        if panjang and np.median(s.hr[nd.binary_erosion(s.R,iterations=15)])<.68: s.hr=np.maximum(s.hr,gs(nd.binary_erosion(s.R,iterations=4).astype(float),2)*.88)          # rambut pirang mirip kulit: masker rambut yang dipercaya
        s.C=s.A[s.i[0],s.i[1]];s.atas=(dl&s.v&(Y<330));e=gs(nd.distance_transform_edt(s.K)-nd.distance_transform_edt(~s.K),8);gy,gx=np.gradient(e);l=np.hypot(gx,gy)+1e-6;s.g=(gy/l,gx/l,nd.distance_transform_edt(s.K)-nd.distance_transform_edt(~s.K))
    def warnaKulit(s,q):                                                  # untuk batok: kuncir yang menutupi leher tidak ikut tercetak
        if getattr(s,'Cm',None) is not None: return s.warna(q,s.Cm)          # sudah dibuat satu warna
        w=s.warna(q,getattr(s,'Ck',None))
        if getattr(s,'bawah',None) is None or s.botak: return w
        t=s.ambil(gs(s.bawah.astype(float),10),q)[:,None];return w*(1-t)+s.kulit*t
    def samakan(s,ac,bersih=True):                                                    # warna rambut dan kulit disamakan dengan gambar depan
        k=np.clip(ac.kulit*.95/s.kulit,.86,1.16)
        if s.botak: s.A=s.A*k;s.C=s.A[s.i[0],s.i[1]];return
        d=nd.binary_erosion(ac.R&ac.K,iterations=9);d[330:]=0;h=(np.median(ac.A[d],0)/np.median(s.A[s.atas],0) if d.sum()>500 else np.ones(3));h=np.clip(h,*((.93,1.08) if ac.aksen else (.86,1.16)))**.5*1.05;w=sm(.30,.62,s.hr)[s.i[0],s.i[1]][...,None];s.C=s.C*(h*w+k*(1-w));s.kulit=s.kulit*k
        if s.panjang and bersih:                                    # rambut tidak boleh memakai warna leher di sekitar ujungnya
            s.Ck=s.C;ok=nd.binary_erosion((s.hr>.68)&s.K,iterations=6);j=nd.distance_transform_edt(~ok,return_distances=False,return_indices=True);s.C=np.where(nd.binary_erosion(s.hr>.68,iterations=5)[...,None],s.C,s.C[j[0],j[1]]);Y=np.arange(s.H)[:,None];s.R=nd.binary_opening(s.R&((s.hr>.5)|(Y<560)),iterations=3);q_=np.pad(s.R,40,mode='edge');s.R&=(nd.distance_transform_edt(nd.distance_transform_edt(q_)<=24)<24)[40:-40,40:-40]|(Y<600);k_=np.pad(s.R,40);s.dR=((nd.distance_transform_edt(k_)-nd.distance_transform_edt(~k_))*SK)[40:-40,40:-40]
        g=nd.binary_erosion(s.R&s.K,iterations=3);s.baris=np.array([np.median(s.C[y][g[y]],0) if g[y].sum()>12 else [np.nan]*3 for y in range(s.H)]);o=~np.isnan(s.baris[:,0]);s.baris=gs(np.stack([np.interp(np.arange(s.H),np.where(o)[0],s.baris[o,c]) for c in range(3)],1),(7,0))
    def sisi(s,c,z):                                                      # letak di gambar: samping dan puncak kepala melipat masuk supaya helainya tidak melar
        if s.botak: return c
        at=[nd.map_coordinates(q,c,order=1,mode='nearest') for q in s.g];w=(1-sm(12,90,at[2]))*(np.clip(1-np.abs(z+.018)/.110,0,1)*200 if s.panjang else np.clip(1-np.abs(z+.018)/.075,0,1)*120)+np.maximum(0,8-at[2])*(1-sm(-.03,0,z));return np.stack([c[0]+at[0]*w*(1-sm(560,680,c[0])),c[1]+at[1]*w])
    def ambil(s,m,q,isi=None): return nd.map_coordinates(m,q,order=1,mode='nearest') if isi is None else nd.map_coordinates(m,q,order=1,cval=isi)
    def warna(s,q,C=None): return np.stack([nd.map_coordinates((s.C if C is None else C)[...,i],q,order=1,mode='nearest') for i in range(3)],1)
if __name__=='__main__':                                                  # lembar periksa: gambar | rambut tebal | tinggi helai
    import sys,os,json
    D=sys.argv[1];ids=sys.argv[3:];q=[];AC=json.load(open(os.path.join(D,'../acuan.json')))
    for k in ids:
        r=AC.get(k,{});b=Belakang(os.path.join(D,k+'.belakang.png'),r.get('panjang'),**r.get('belakang',{}));t=b.A*b.K[...,None]+np.array([140,200,235])*(~b.K[...,None]);r=t*.5;r[...,0]+=(b.dV>0)*120
        if b.panjang: r[...,1]+=b.R*60
        h=np.repeat((b.hp*420+128)[...,None],3,2);print('%-26s E %.3f'%(k,b.Et),b.telinga,'botak' if b.botak else 'penuh' if b.penuh else '')
        q.append(np.concatenate([v_[::4,::4] for v_ in(t,r,h)],1).clip(0,255).astype('u1'))
    n=5;q+=[q[0]*0]*(-len(q)%n);Image.fromarray(np.concatenate([np.concatenate(q[i:i+n],1) for i in range(0,len(q),n)],0)).save(sys.argv[2])
