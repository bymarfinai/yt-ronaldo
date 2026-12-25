# Samping kepala dari gambar kiriman user (bola/alat/acuan/<id>.samping0.png + .samping.npy dari ambil-samping.py). Dipakai acuan.py dan racik.py.
# Gambarnya sisi kiri tokoh (menghadap kiri); sisi kanan memakai cerminannya. Rambut dibentuk dari tiga gambar: depan (x,y), samping (z,y), belakang (x,y).
# Bidang samping: baris = baris gambar depan (tengah mata 520), kolom = 520 − z/0,0004.
import numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.cluster.vq import kmeans2
from belakang import RUANG,bersihHijau,_gumpal
from mulus import polos,bukanBayangan,tanpaBrewok
SK=.0004;YM=.8136;KZ=520;gs=nd.gaussian_filter
sm=lambda a,b_,x:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(x,float)-a)/(b_-a),0,1))
BATOK=np.array([(.66,-.068),(.70,-.068),(.72,-.071),(.748,-.082),(.777,-.098),(.805,-.112),(.833,-.119),(.861,-.122),(.889,-.119),(.918,-.108),(.946,-.086),(.97,-.066),(1.0,-.026)])          # belakang batok rata-rata di gambar samping
def rataSambungan(T,q,batas,beda,lebar=.042):                              # beda warna di garis sambung dua peta disebar halus ke sekitarnya
    from scipy.spatial import cKDTree
    d,i=cKDTree(batas).query(q,k=12,distance_upper_bound=lebar*1.6,workers=2);o=np.isfinite(d);w=np.where(o,1/(d+.002)**2,0);j=np.where(o,i,0);s=w.sum(1);r=(w[...,None]*beda[j]).sum(1)/np.maximum(s,1e-9)[:,None];return T+r*(1-sm(0,lebar,d[:,0]))[:,None]*(s>0)[:,None]
def am_(C,y,x): return np.stack([nd.map_coordinates(C[...,i],[y,x],order=1,mode='nearest') for i in range(3)],-1)
def luarRata(C,m):                                                     # di luar rambut, warna tepinya pelan-pelan jadi warna rata-rata rambut di dekatnya, supaya kilau tepi tidak melar jadi belang pucat
    a=gs(m.astype(float),30)+1e-6;R=np.stack([gs(C[...,i]*m,30)/a for i in range(3)],-1);d=nd.distance_transform_edt(~m);t=sm(0,26,d)[...,None];md=np.median(C[m],0);R=np.where((a>.004)[...,None],R,md);return C*(1-t)+R*t
def isiHalus(A,ko,sumber=None):                                                       # daerah yang ditutup diisi dari sekelilingnya tanpa garis patah
    ok=~ko;j=nd.distance_transform_edt(ko if sumber is None else ~(ok&sumber),return_distances=False,return_indices=True);B=A[j[0],j[1]].astype(float)
    for sg in(48,30,18,10,5): B=np.where(ko[...,None],np.stack([gs(B[...,c],sg) for c in range(3)],-1),A)
    return B
def tanpaKeriput(C,kulit,di):                                             # sisa garis senyum/kerutan yang berdiri sendiri bukan tahi lalat; brewok dan kumis (gumpalan besar) tetap
    l,_=nd.label(nd.binary_dilation((gs(C.mean(2),1)<.93*kulit.mean())&di,iterations=2));n=np.bincount(l.ravel());n[0]=0;return 1.-gs(nd.binary_dilation((n[l]>0)&(n[l]<2600),iterations=6).astype(float),2)
def garisCukur(A,K,kulit):                                                # garis tipis sewarna kulit yang dicukur di rambut pendek
    L=gs(A.mean(2),1);t=L-nd.grey_opening(L,(23,23));m=nd.binary_erosion(K,iterations=5)&(t>.13*kulit.mean())&(L>.42*kulit.mean())&(np.abs(A[...,1]/(A[...,0]+1)-kulit[1]/kulit[0])<.10);l,_=nd.label(nd.binary_closing(m,iterations=2),np.ones((3,3)));o=np.zeros_like(m)
    for i,q in enumerate(nd.find_objects(l)):
        g=l[q]==i+1;p=np.hypot(*g.shape)
        if p>90 and g.sum()/p<16: o[q]|=g
    return o
class Samping:
    garis=False                                                           # opsi 'garis' di acuan.json
    rambutTinggi=False                                                    # opsi: rambut setinggi afro; gambar puncak baru dipakai di dekat pucuknya, dindingnya tetap dari gambar samping dan belakang
    tepiHalus=False;paletRambut=False;tambal=None;polos=False;sanggul=None                             # opsi 'paletRambut' (true, 'pirang', 'uban', 'dua'), 'tambal', dan 'polos' (gimbal tanpa ujung pirang)
    def __init__(s,f,dagu,puncak,penuh,panjang=None,tonjol=(),ambang=.45,botak=False,gimbal=False,rapi=False):
        a=np.asarray(Image.open(f+'.samping0.png')).astype(float);v=np.load(f+'.samping.npy');_,_,my,mx,dy,ty,ex,ey,dh,_,_=v;ku=ex-22;kf=.140/np.clip(ku-dh,150,176);s.kf=kf;s.tonjol=tonjol;s.gimbal=gimbal
        H,W=1010,1120;s.H,s.W=H,W;Y,X=np.mgrid[0:H,0:W];ka=(520-puncak)/(my-ty) if puncak>4 else 2.2;kb=(dagu-520)/(dy-my);r=np.where(Y<520,my+(Y-520)/ka,my+(Y-520)/kb);z=(KZ-X)*SK;c=ku-(z+.027)/kf
        s.A=np.stack([nd.map_coordinates(a[...,k],[r,c],order=3,mode='nearest') for k in range(3)],-1).clip(0,255);K=nd.map_coordinates(a[...,3],[r,c],order=1)>127;K=nd.binary_opening(K,iterations=2);s.A=bersihHijau(s.A,K)
        if (s.tambal or {}).get('siluetSamping'):                         # opsi: lekuk siluet samping (belahan rambut) ditutup, supaya tidak jadi undakan di sisi lain dan belakang
            from acuan import tambal;K2=tambal(K,s.tambal,'siluetSamping',np.ones_like(K));i_=nd.distance_transform_edt(~nd.binary_erosion(K,iterations=9),return_distances=False,return_indices=True);s.A=np.where((K2&~nd.binary_erosion(K,iterations=9)&nd.binary_dilation(K2&~K,iterations=9))[...,None],s.A[i_[0],i_[1]],s.A);K=K2
        s.K0=K;s.kuping=(int(520+(ey-my)*kb),int(KZ+.027/SK));s.skala=(ka,kb,kf/SK)
        ry,rx=s.kuping;tel=(np.abs((X-rx)/84.)**2.3+np.abs((Y-ry)/106.)**2.3)<1;s.tel=tel
        F=s.A@RUANG;L=s.A.mean(2);np.random.seed(1);pipi=K&(Y>575)&(Y<655)&(X>330)&(X<rx-130);s.kulit=np.median(s.A[pipi],0);lh=K&(X>rx+10)&(X<rx+110)&(Y>dagu-95)&(Y<dagu-20)&(L>.55*s.kulit.mean());ck=np.concatenate([kmeans2(F[pipi],3,minit='++',seed=1)[0]]+([kmeans2(F[lh],2,minit='++',seed=1)[0]] if lh.sum()>600 else []))
        at=np.argmax(K,0);jr=Y-at[None];rb=K&(jr>10)&(jr<90)&(X>300)&(X<700);cr=kmeans2(F[rb],4,minit='++',seed=1)[0] if not botak else ck
        dk=np.min([np.linalg.norm(F-q,axis=-1) for q in ck],0);dr=np.min([np.linalg.norm(F-q,axis=-1) for q in cr],0);s.hr=gs(dk/(dr+dk+1e-6),2)
        muka=(X<rx-60)&(Y>ry-10)|(X<330)&(Y>470);s.muka=muka
        dl=nd.binary_erosion(K,iterations=9);j=nd.distance_transform_edt(~nd.binary_erosion(K,iterations=5),return_distances=False,return_indices=True);s.i=j;B=L[j[0],j[1]];s.hp=(gs(B,1.6)-gs(B,14))/(gs(B,34)+14);s.rf=(gs(B,5)-gs(B,20))/(gs(B,40)+14);s.botak=botak
        if botak: s.V=np.zeros_like(K);s.dV=np.zeros((H,W))-9;return
        h=(s.hr>.52)&K&~muka
        if gimbal: gr=gs(s.A[...,1],1.5)/(gs(s.A[...,0],1.5)+1);h=K&((L<.50*s.kulit.mean())|((gr>.5*s.kulit[1]/s.kulit[0]+.365)&(L>.55*s.kulit.mean())))&~((X<360)&(Y>395))                # untai gelap atau ujung pirang/cincin emas
        tl_=nd.binary_dilation(tel,iterations=3)&(~nd.binary_opening(h,iterations=4) if gimbal else s.hr<.62)
        if penuh: v=h&~tl_
        else: k=np.sqrt(gs(np.where(dl,s.hp,0)**2,8)/(gs(dl.astype(float),8)+1e-3));Et=np.percentile(k[dl&rb],60);v=(k>Et*ambang)&h&~tl_
        v=nd.binary_closing(np.pad(v,30),iterations=9)[30:-30,30:-30]&K&~tl_;v=nd.binary_opening(np.pad(v,30,mode='edge'),iterations=4 if gimbal else 6 if penuh else 10)[30:-30,30:-30];v=_gumpal(v,Y<330);v|=nd.binary_fill_holes(v)&(s.hr>.4)
        v=(gs(np.where(K,v,0).astype(float),6)/(gs(K.astype(float),6)+1e-3)>.5)&K
        if tonjol: v&=nd.binary_erosion(bukanBayangan(s.A,s.kulit)>.5,iterations=4)|(Y<ry+25);v=_gumpal(nd.binary_opening(v,iterations=6),Y<330)
        kd=(np.linalg.norm(gs(s.A,(2,2,0))*(s.kulit.mean()/(gs(L,2)+1))[...,None]-s.kulit,axis=2)<24)&(gs(L,2)>.60*s.kulit.mean())&(X<KZ-.030/SK)&(Y>ry-420);v&=~nd.binary_dilation(nd.binary_opening(kd,iterations=5),iterations=3)          # dahi bukan rambut
        v|=nd.binary_fill_holes(v)&~nd.binary_opening(nd.binary_fill_holes(v)&~v,iterations=9)
        t2=nd.binary_dilation(tel,iterations=9);tp=np.argmax(t2,0);kn=W-1-np.argmax(t2[:,::-1],1);at_=v[np.maximum(tp-3,0),np.arange(W)][None]&(Y<ry-30);bl_=v[np.arange(H),np.minimum(kn+3,W-1)][:,None]&(X>rx+35)&(Y>=ry-60)&((Y<ry+45)|~tel);s.V=np.where(t2&t2.any(0)[None],at_|bl_,v)&K if not gimbal else (v|t2)&K if v[tel].mean()>.4 else v
        if not gimbal: s.V&=~nd.binary_dilation((lambda q:s.V&~q)(_gumpal(s.V,Y<330)),iterations=2)          # alis yang ikut terbaca rambut
        if not gimbal: q=np.pad(s.V,40,mode='edge');rq=30 if panjang else 16;q=(nd.distance_transform_edt(nd.distance_transform_edt(q)<=rq)<rq)[40:-40,40:-40];s.V&=~((Y>ry+20)&(X<rx+75)&~(q&s.V))   # sirip tipis di bawah telinga dibuang
        if rapi: q=np.pad(s.V,50,mode='edge');s.V&=((nd.distance_transform_edt(nd.distance_transform_edt(q)<=26)<26)[50:-50,50:-50])|(Y<ry+6);s.V=_gumpal(s.V,Y<330)          # untai sempit yang menggantung sendirian di tengkuk
                        # rambut di balik telinga diteruskan
    gradasi=False;sudutDepan=2.7                                          # sudutDepan: makin kecil, makin bulat rambut di sudut antara dahi dan pelipis
    def tambalkan(s):                                                     # masker rambut samping dibetulkan dengan poligon (opsi 'tambal'); opsi 'gradasi': jumbai sempit yang menetes di pelipis dibuang
        if s.gradasi and not s.botak: v=s.V;Y,X=np.mgrid[0:s.H,0:s.W];s.V=v&(nd.binary_opening(v,np.ones((1,46)))|~((X>395)&(X<s.kuping[1]-20)&(Y>300)));s.hr=np.where(v&~s.V,0.,s.hr);s.batasMulus()
        if s.tambal and not s.botak: from acuan import tambal;v=s.V;s.V=tambal(v,s.tambal,'samping',s.K0);s.hr=np.where(s.V&~v,1.,np.where(v&~s.V,0.,s.hr))
    def batasMulus(s):                                                    # opsi 'gradasi': tepi bawah rambut di atas cukuran tidak bergerigi
        v=s.V;X=np.arange(s.W);Y=np.arange(s.H)[:,None];ada=v.any(0);bt=np.where(ada,s.H-1-np.argmax(v[::-1],0),0).astype(float);a=np.flatnonzero(ada)
        if len(a)<200 or s.b.panjang is not None: return
        d=np.median(bt[a[0]:a[0]+90]);e=np.flatnonzero((bt>d+50)&(X>a[0]+60))
        if not len(e): return
        e=e[0]+8;k=np.arange(e,a[-1]-3)
        if len(k)<120: return
        q=nd.gaussian_filter1d(nd.median_filter(bt[k],61,mode='nearest'),16,mode='nearest');s._bt=(e,np.interp(X,k,q));tp=np.argmax(v,0);n=v.copy();n[:,k]=(Y>=tp[k][None])&(Y<=q[None])&s.K0[:,k];s.V=n;s.hr=np.where(n&~v,1.,np.where(v&~n,0.,s.hr))
    def keRambut(s,c):                                                    # warna yang bukan warna rambutnya (kulit atau latar yang bocor di tepi gambar) digeser ke warna rambut terdekat
        from scipy.spatial import cKDTree
        d,i=cKDTree(s._palet).query(c,workers=2);return s._palet[i]+(c-s._palet[i])*np.minimum(1,13/(d+1e-6))[:,None]
    def rapikanTepi(s,b):                                                 # tepi bawah rambut tebal: juntai di tepi gambar belakang dan serpihan di sekitar telinga dibuang
        if s.botak or s.gimbal or b.botak or b.panjang or getattr(b,'bawah',None) is not None: return
        ed=nd.distance_transform_edt;Y,X=np.mgrid[0:s.H,0:s.W];v=b.dV>0;yb=np.arange(b.H)[:,None];xb=np.abs(np.arange(b.W)-400);ko=v.any(0);u=np.where(ko,b.H-1-np.argmax(v[::-1],0),0).astype(float);c=np.median(u[330:471]);tp=np.where(ko,np.argmax(v,0),0)
        juntai=np.median(np.sort(u[(xb>150)&ko])[-60:])>c+40
        if juntai: u=np.where(xb>60,np.minimum(u,c+12),u)
        if juntai or not b.penuh: u=np.where(ko,nd.gaussian_filter1d(nd.median_filter(u,61),6),0);v=ko[None]&(yb<=u[None])&(yb>=tp[None])&b.K;b.dV=np.where(v,ed(v|~b.K),-ed(~v))*SK
        if b.penuh: return
        ry,rx=s.kuping;V=s.V;e=np.median(u[(xb>110)&(xb<200)&ko])
        if V[ry-200:ry-135,rx-40:rx+40].mean()>.6:                         # rambut penuh sampai telinga: di belakang telinga berhenti rata setinggi garis cukur belakang
            a=np.argmax(V,0)[None];bt=e+6*np.sin(X/23.);V=np.where(X>rx+5,s.K0&(Y>=a)&(Y<=bt)&V.any(0)[None],V);V=nd.binary_fill_holes(V)|V
        else: V=V&~((np.abs((X-rx)/150.)**2.3+np.abs((Y-ry)/172.)**2.3)<1)|_gumpal(nd.binary_opening(V,iterations=26),Y<330)
        s.V=nd.binary_opening(np.pad(V,30,mode='edge'),iterations=8)[30:-30,30:-30]&s.K0
    # ---- dipakai acuan.py: bentuk dan warna
    def siap(s,ac,b,P2):
        s.ekor=bool(getattr(ac,'kepang',False));s.sapu=s.gimbal and not ac.depanKuping
        s.ac,s.b=ac,b;s.rapikanTepi(b);s.tambalkan();V,K=s.V,s.K0;H,W=s.H,s.W;ed=nd.distance_transform_edt;kj=nd.binary_dilation(s.tel,iterations=16);s.sil=(ed(K)-ed(~K))*SK
        k=np.clip(ac.kulit/s.kulit,.84,1.18)
        if not s.botak:
            s.silH=gs(s.sil,(15,4));s.sdH=gs(ac.sil,(15,4));s.dV=np.where(V|~K,ed(V|~K),-ed(~(V|~K)))*SK;R,Kf=ac.R,ac.K;m=R|~Kf;s.dR=np.where(m,ed(m),-ed(~m))*SK
            i=ed(~nd.binary_erosion(Kf,iterations=5),return_distances=False,return_indices=True);B=ac.L[i[0],i[1]];s.rfd=(gs(B,5)-gs(B,20))/(gs(B,40)+14)
            if getattr(ac,'kepang',False):                              # kulit kepala di sela kepang lebih terang dari rambut, tapi letaknya lebih dalam
                def rl_(A,i):
                    L=A.mean(2);kk=ac.kulit;q=(A[...,0]-A[...,2])/(A[...,0]+1);sk=gs(sm(.16,.30,q-(ac.rambut[0]-ac.rambut[2])/(ac.rambut[0]+1))*sm(.22,.42,L/kk.mean()),1.5);B=(L*(1-sk)+.25*np.median(L[L<.5*kk.mean()])*sk)[i[0],i[1]];return (gs(B,4)-gs(B,20))/(gs(B,40)+14)
                s.rf=rl_(s.A,s.i);b.rf=rl_(b.A,b.i);s.rfd=rl_(ac.A,i)
            def trg_(A,q,k): h=A[...,0]-A[...,2];return (A.mean(2)>.60*k.mean())|(h>max(60,np.median(h[q])+45))          # di rambut gelap: kulit terang, dan bayangan dahi yang jingga
            m=nd.binary_erosion(V&(s.hr>.5),iterations=5);m=m if m.sum()>.3*V.sum() else nd.binary_erosion(V,iterations=5);gl_=not s.gimbal and not s.ekor and ac.rambut.mean()<.5*ac.kulit.mean();hk_=lambda a:(a[...,0]-a[...,2])/(a[...,0]+1);ub_=s.paletRambut in('uban','dua');te_=lambda A,q,k:q&~nd.binary_dilation(nd.binary_opening((A.mean(2)>.60*k.mean())&(np.abs(gs(hk_(A),1)-hk_(k))<.05),iterations=3),iterations=3) if ub_ else q&~nd.binary_dilation(trg_(A,q,k),iterations=3) if gl_ and trg_(A,q,k)[q].mean()<.08 else q;m=nd.binary_erosion(V,iterations=5) if ub_ else m;m=te_(s.A,m&~s.tel if ac.cara==3 and (m&~s.tel).sum()>.5*m.sum() else m,s.kulit)          # tepi telinga yang terang tidak ikut jadi warna rambut gelap
            j=ed(~m,return_distances=False,return_indices=True);d=nd.binary_erosion(R&Kf,iterations=9);d[330:]=0;t=m.copy();t[330:]=0
            h=(np.median(ac.A[d],0)/np.median(s.A[t],0) if d.sum()>500 and t.sum()>500 else np.ones(3)).clip(.86,1.16)**.5*1.03;s.C=s.A[j[0],j[1]]*h
            s.C=luarRata(s.C,m);cp=[s.A[nd.binary_erosion(m,iterations=4)]*h,ac.A[nd.binary_erosion(R&Kf,iterations=12)&(np.arange(H if H<len(R) else len(R))[:,None]<400)]]
            v=nd.binary_erosion(b.v&b.K&(b.hr>.62) if not b.panjang else (b.R|b.v)&(b.hr>.62),iterations=6);l,n=nd.label(v);v=l==np.bincount(l.ravel())[1:].argmax()+1 if n else b.v;v=v if v.sum()>.55*b.v.sum() else nd.binary_erosion(b.v,iterations=12);v=nd.binary_erosion(b.v&b.K,iterations=8) if ub_ else v;v=te_(b.A,v,b.kulit);j=ed(~v,return_distances=False,return_indices=True);g=b.C[v];g=g[:,1]/(g[:,0]+1);g=max(np.median(g)*1.08,np.percentile(g,90));b.C[...,1]=np.where(b.hr>.5,np.minimum(b.C[...,1],b.C[...,0]*g),b.C[...,1]);s.Cb=b.C[j[0],j[1]];s.Cb[...,1]=np.minimum(s.Cb[...,1],s.Cb[...,0]*g);s.Cb=luarRata(s.Cb,v);c=np.arange(b.W);o=np.array([(q[0],q[-1]) if len(q:=np.where(v[:,x])[0])>40 else (np.nan,np.nan) for x in c]);j=~np.isnan(o[:,0]);s._pk=[nd.gaussian_filter1d(np.interp(c,c[j],o[j,i]),4) for i in(0,1)]
            if s.paletRambut:
                cp.append(b.C[nd.binary_erosion(v,iterations=4)]);np.random.seed(1);x=np.concatenate([q[np.random.choice(len(q),4000)] for q in cp if len(q)>500]);pl,no=kmeans2(x,28,minit='++',seed=1);n=np.bincount(no,minlength=28);ok=n>.008*len(x)
                if ub_: ok&=(pl.mean(1)<.50*ac.kulit.mean())|((hk_(pl)<hk_(ac.kulit)*.72) if s.paletRambut=='uban' else np.abs(hk_(pl)-hk_(ac.kulit))>.05)          # 'uban': helai kelabu ikut; 'dua': dua warna rambut ikut; warna kulit tidak
                elif s.paletRambut=='pirang': ok&=(hk_(pl)>min(hk_(ac.rambut)*.90,hk_(ac.kulit)+.06))|(pl.mean(1)<.5*ac.kulit.mean())          # 'pirang': pantulan sewarna kulit tidak ikut
                elif ac.rambut.mean()<.5*ac.kulit.mean() and not ac.aksen: ok&=(pl.mean(1)<.55*ac.kulit.mean())&(pl[:,0]-pl[:,2]<np.percentile((x[:,0]-x[:,2]),90)+6)
                s._palet=pl[ok]
        if not s.botak and b.penuh and not b.panjang:                      # tepi rambut di tengkuk: takikan sempit di gambar belakang ditutup
            v=b.dV>0;yb=np.arange(b.H)[:,None];ko=v.any(0);u=np.where(ko,b.H-1-np.argmax(v[::-1],0),0);u=np.maximum(u,nd.grey_closing(u,size=141));a0=np.argmax(v,0);v|=ko[None]&(yb<=u[None])&(yb>=a0[None])&b.K;b.dV=np.where(v,ed(v|~b.K),-ed(~v))*SK
        # kulit samping: telinga, rambut tebal, mata dan alis dikeluarkan lalu diisi warna di sekitarnya
        Y,X=np.mgrid[0:H,0:W];ok=nd.binary_erosion(K,iterations=7)&~nd.binary_dilation(V,iterations=7)&~kj&(X>KZ-.074/SK)&~((X<KZ-.040/SK)&(Y>350)&(Y<610));s.lebat=ac.adaBrewok in('penuh','kambing');mb=ac.dagu-.41*(ac.dagu-520)
        if s.lebat: ok&=~((X<KZ-.066/SK)&(Y<mb));ok|=nd.binary_erosion(K,iterations=7)&(X<=KZ-.074/SK)&(Y>mb)          # brewok dari samping dipakai sampai ke dagu; ujung kumis dan mulut tidak ikut
        if (s.tambal or {}).get('noda'): from acuan import tambal;ok&=~tambal(np.zeros((H,W),bool),s.tambal,'noda',np.ones((H,W),bool))          # opsi: noda di gambar samping (ujung alis, sisa rambut) tidak jadi warna kulit
        s.S=isiHalus(s.A,~ok,(Y>s.kuping[0]+10)|(X>s.kuping[1]-88)&(Y>s.kuping[0]-200)|(X<s.kuping[1]-105)|(Y<=s.kuping[0]-200))*k
        if s.lebat:
            Xl=int(KZ-.066/SK)+8;lr=(100,70);gl=gs(s.A.mean(2),1.5)[int(mb-170):int(mb),Xl:Xl+50]<.62*ac.kulit.mean();at_=gs(np.where(gl.any(0),np.argmax(gl,0),170).astype(float),2)          # ujung kumis lebih panjang dari biasa: cermin dipasang di celah antara kumis dan brewok
            if at_.max()-at_[:6].mean()>14 and at_[:6].mean()<130: Xl+=int(at_.argmax())+2;lr=(62,36)
        if s.lebat: t=((X<Xl)*sm(Xl-lr[0],Xl-lr[1],X)*(1-sm(mb-4,mb+8,Y))*sm(mb-190,mb-150,Y))[...,None];s.S=s.S*(1-t)+s.A[Y,np.clip(2*Xl-X,0,W-1)]*k*t          # pipi di depan ujung kumis: cerminan helai di sebelahnya
        if s.lebat:                                                       # brewok tebal: di gambar depan brewok sampai ke sudut mulut, jadi kulit di depan brewok samping diisi helai di sebelahnya
            gl=gs(s.S.mean(2),2)<.45*ac.kulit.mean();r0,r1=int(mb-34),int(ac.dagu-8);q=[]
            for y in range(r0,r1):
                l,n=nd.label(gl[y,230:s.kuping[1]-20]);u=nd.find_objects(l);u=max(u,key=lambda v:v[0].stop-v[0].start)[0] if n else slice(0,0);q.append((u.start+230,u.stop+230) if u.stop-u.start>50 else (np.nan,np.nan))
            q=np.array(q);j=~np.isnan(q[:,0]);gt=np.median(s.S[r0+60:r1-40,int(KZ-.03/SK):int(KZ+.0/SK)])/ac.kulit.mean()
            if j.mean()>.7 and gt<.30:
                f=lambda v:nd.gaussian_filter1d(nd.median_filter(np.interp(np.arange(len(v)),np.flatnonzero(j),v[j]),21),5);xe=f(q[:,0])+7;xr=np.maximum(f(q[:,1])-12,xe+30);yy=np.arange(r0,r1)[:,None];xx=np.arange(W)[None];lb=(xr-xe)[:,None];xs=xe[:,None]+lb-np.abs(np.mod(xx-xe[:,None],2*lb)-lb);t=((1-sm(xe[:,None]-3,xe[:,None]+3,xx))*sm(r0,r0+22,yy))[...,None];s.S[r0:r1]=s.S[r0:r1]*(1-t)+am_(s.S,np.broadcast_to(yy,xs.shape),xs)*t
        rx=s.kuping[1];ry=s.kuping[0];hb=ac.rambut if ac.rambut.mean()<.6*ac.kulit.mean() else ac.kulit*.25
        bl_=(1-sm(rx-45,rx-10,X)*sm(ry+70,ry+150,Y))*(1-sm(ac.dagu-6,ac.dagu+14,Y-30*bool(ac.adaBrewok)))*(sm(ry-70,ry-20,Y) if s.botak else 1);k_=sm(rx-75,rx-50,X)*sm(ry+15,ry+45,Y);bl_=bl_*(1-k_+k_*bukanBayangan(s.S,ac.kulit,hb if ac.adaBrewok else None));bl_=bl_ if ac.adaBrewok else bl_*np.where(X<rx+60,tanpaBrewok(s.S,ac.kulit,ry+20),1);bl_=bl_*np.where((X>345)&(X<rx+60),tanpaBrewok(s.S,ac.kulit,ry+20),1) *(1-(1-sm(365,385,X))*sm(ac.dagu-230,ac.dagu-200,Y)) if ac.adaBrewok=='janggutKecil' else bl_;pp=(X<rx-75)&(Y>ry-70);tl2,_=nd.label((gs(s.S.mean(2),1)<.90*ac.kulit.mean())&pp);lu=np.bincount(tl2.ravel());lu[0]=9999;kc=lu[tl2]<520;bl_=bl_*(np.where(pp&(X>300),0,1) if ac.adaBrewok in(False,'janggutKecil') else 1-nd.binary_dilation(kc&(Y<ry+75),iterations=4));lb_=np.maximum(1-sm(ry-20,ry+30,Y),sm(rx-30,rx,X))
        if s.gimbal: e_=np.where(V.any(1),np.argmax(V,1),W);e_=gs(np.minimum(e_,rx-20).astype(float),8)[:,None];bl_=bl_*np.maximum(sm(e_+20,e_+55,X),sm(ry+10,ry+40,Y))          # pelipis di depan untai tetap bersih
        if getattr(ac,'keriput',False): bl_=bl_*tanpaKeriput(s.S,ac.kulit,(X<rx-60)&(Y>ry-40))
        if getattr(ac,'gradasi',False) and getattr(s,'tel',None) is not None:   # daun telinga dan bayangannya bukan cukuran: daerahnya diisi dari sekelilingnya
            m_=nd.binary_dilation(s.tel,iterations=16);i_=nd.distance_transform_edt(m_,return_distances=False,return_indices=True);q=s.S[i_[0],i_[1]];q=np.stack([gs(q[...,i],20) for i in range(3)],-1);m_=gs(m_.astype(float),5)[...,None];s.S=s.S*(1-m_)+q*m_
        s.S=polos(s.S,ac.kulit,hb,ac.rata,bl_,lb_,gs(((Y>ry+25)&~((X<360)&(Y>ac.mulut[0]-120)&(Y<ac.mulut[1]+26))&(X<rx+10)).astype(float),5) if ac.brewokPutih else None,ry+75*sm(rx+25,rx+95,X[:1]) if getattr(ac,'gradasi',False) else None)
        if getattr(ac,'kerut',0):                                         # opsi `kerut`: lipatan yang sama di gambar samping (dahi, sudut mata, pipi)
            from mulus import kerut;kr=s.K0&~nd.binary_dilation(V,iterations=16)&~nd.binary_dilation(~s.K0,iterations=9)&(X<rx-55)&(Y<ac.dagu-60)&(np.hypot(X-300,Y-520)>78)&~((X<372)&(Y>ac.alisAtas-6)&(Y<475))&~((X<345)&(Y>470)&(Y<ac.mulut[0]-8)&(X<300))&~((X<350)&(Y>ac.mulut[0]-26))&~((X<400)&(Y>572))          # lipatan pipi depan sudah dibawa gambar depan, jangan dobel
            if (s.tambal or {}).get('noda'): from acuan import tambal;kr&=~tambal(np.zeros((H,W),bool),s.tambal,'noda',np.ones((H,W),bool))          # daerah 'noda' juga bebas garis kerut
            s.S=kerut(s.S,s.A,kr.astype(float),ac.kerut)
        if s.lebat:                                                       # bayangan rahang di belakang brewok bukan brewok
            u=nd.binary_opening((gs(s.S.mean(2),4)<.90*ac.rata.mean())&(Y>ry+130)&(Y<ry+230)&(X<rx),iterations=6);xb=X[u]
            if len(xb)>900: xb=np.percentile(xb,99);t=(sm(xb+3,xb+13,X)*np.maximum(sm(ry+15,ry+30,Y),sm(rx-10,rx+30,X)*s.botak)*(1-sm(rx-15,rx+10,X)*(not s.botak)))[...,None];s.S=s.S*(1-t)+ac.rata*t
        kb=ac.kulit*.95;gr_=getattr(ac,'gradasi',False)
        if gr_ and not b.botak:                                           # kulit di gambar belakang sering lebih gelap daripada di gambar samping: acuannya leher di gambar itu sendiri, supaya tengkuk tidak seluruhnya terbaca cukuran
            q=(b.C if getattr(b,'Ck',None) is None else b.Ck)[int(ry+60):int(ry+130),330:470].reshape(-1,3);q=np.median(q,0);kb=q if .62<q.mean()/kb.mean()<1.05 else kb
        b.Cm=polos(b.C if getattr(b,'Ck',None) is None else b.Ck,kb,hb,ac.rata,0. if b.botak else 1-sm(690,770,np.arange(b.H)[:,None]*np.ones((1,b.W))),np.ones((b.H,b.W)),gradasi=ry+75 if getattr(ac,'gradasi',False) else None)
        if gr_ and not b.botak:                                           # di belakang kuping gambar samping dan belakang bertemu: keduanya diarahkan ke warna yang sama supaya tidak ada batas tegak
            hl=lambda a:np.stack([nd.gaussian_filter1d(a[:,i],6) for i in range(3)],-1);xc=np.abs(np.arange(b.W)-400)[None]/(.127/SK*(1-.28*sm(ry-90,ry+10,np.arange(b.H)[:,None])));m_=((xc>.60)&(xc<.72))[...,None];cb=hl((b.Cm*m_).sum(1)/m_.sum(1))
            xr=np.where(s.K0.any(1),W-1-np.argmax(s.K0[:,::-1],1),0);xr=nd.gaussian_filter1d(nd.median_filter(np.where(xr>0,xr,850),9).astype(float),9)[:,None];xs=np.arange(W)[None];te=np.flatnonzero(s.tel.any(1)) if getattr(s,'tel',None) is not None else [];ex=nd.gaussian_filter1d(np.interp(np.arange(H),te,(W-1-np.argmax(s.tel[te][:,::-1],1)).astype(float)),14)[:,None] if len(te) else 0;ki=np.minimum(np.maximum(xr-185,ex+38),xr-55);m_=((xs>ki)&(xs<np.maximum(ki+28,xr-135)))[...,None];          # bukan dari daun telinganya
            cs=hl((s.S*m_).sum(1)/np.maximum(m_.sum(1),1))
            n_=min(len(cb),len(cs));w=sm(-10,10,cb[:n_].mean(1)-cs[:n_].mean(1))[:,None];cb[:n_]=cs[:n_]*(1-w)+cb[:n_]*w                # yang lebih terang: bayangan tepi gambar tidak ikut
            u=sm(.55,.74,xc)[...,None];b.Cm=b.Cm*(1-u)+cb[:,None]*u;u=sm(np.minimum(xr-165,ki-20),np.minimum(xr-85,ki+30),xs)[...,None];s.S[:n_]=s.S[:n_]*(1-u[:n_])+cb[:n_,None]*u[:n_]
        if s.cepakHalus and getattr(s,'_bt',None):                        # batok di bawah rambut cepak: warna cukuran di batasnya diteruskan ke atas, bukan warna dahi di sebelahnya
            e,q=s._bt;xi=np.maximum(np.arange(W),e+16);q=np.minimum(q,ry-45);r_=(q+12).clip(0,H-1).astype(int);c_=s.S[r_[xi],xi];c_=np.stack([nd.gaussian_filter1d(c_[:,i],10) for i in range(3)],-1);u=(sm(e-14,e+6,X)*(1-sm(q[None]-2,q[None]+16,Y)))[...,None];s.S=s.S*(1-u)+c_[None]*u
        if s.gimbal: w=gs(nd.binary_erosion(V,iterations=3).astype(float),3)[...,None];w=w*sm(5,45,X-55*s.sapu*(Y>s.kuping[0]-60)-(KZ-(((KZ-np.where(V[int(520-(.845-YM)/SK)])[0][:1])*SK-.026).max(initial=-.02))/SK))[...,None];w=w*(1-sm(*((-70,-20) if s.sapu else (-130,-70)),Y-(520-(b.panjang-YM)/SK)))[...,None];s.S=s.S*(1-w)+np.median(s.C[300:380,350:650],(0,1))*.62*w                # kulit di sela untai gelap
        d1=(Y>640)&(Y<ac.dagu-25)&ok&(X<s.kuping[1]-70);Yf,Xf=np.mgrid[0:ac.H,0:ac.W];d2=(Yf>640)&(Yf<ac.dagu-25)&nd.binary_erosion(ac.K,iterations=9)&(np.abs(Xf-400)>130);q1=np.percentile(s.S[d1],10,axis=0);q2=np.percentile(ac.A[d2],10,axis=0)
        if max(q1.mean(),q2.mean())<ac.kulit.mean()*.62: g_=1-sm(.35,.80,s.S.mean(2)/ac.kulit.mean());s.S=(s.S+(q2-q1).clip(-30,30)*g_[...,None]).clip(4,255)           # brewok samping sewarna brewok depan
        elif s.lebat:
            f=lambda C,d:(lambda m:np.median(C[m],0) if m.sum()>900 else None)(d&(gs(C.mean(2),1)<.72*ac.kulit.mean()));q1=f(s.S,d1);q2=f(ac.A,d2)
            if q1 is not None and q2 is not None: g_=1-sm(.45,.95,s.S.mean(2)/ac.kulit.mean());s.S*=1+((q2/q1).clip(.72,1.3)-1)*g_[...,None]
        if s.lebat:                                                       # warna rata-rata brewok di dagu, untuk bagian bawah dagu yang tidak ada di gambar
            m=(Y>ac.dagu-70)&(Y<ac.dagu-14)&(X<KZ-.05/SK)&nd.binary_erosion(K,iterations=7);s.wBrewok=s.S[m][np.argsort(s.S[m].mean(1))[:max(1,int(m.sum()*.6))]].mean(0)*.94 if m.sum()>400 else None
            if s.wBrewok is None or s.wBrewok.mean()>.92*ac.kulit.mean(): s.wBrewok=None
        else: s.wBrewok=None
        # potongan mendatar tiap baris: setengah lebar (depan) dan panjang (samping)
        if s.botak: return
        y=YM-(np.arange(H)-520)*SK;te=np.abs(P2[:,0])<.02;yy=np.arange(.66,1.03,.01);zf=np.array([P2[te&(np.abs(P2[:,1]-v)<.012),2].max(initial=.03) for v in yy]);zb=np.array([P2[te&(np.abs(P2[:,1]-v)<.012),2].min(initial=-.02) for v in yy]);zf=np.interp(y,yy,zf);zb=np.interp(y,yy,zb);pn=b.panjang is not None
        ko=(KZ-np.arange(W))*SK;ada=V.any(1);f0=np.where(ada,ko[np.argmax(V,1)],np.nan);b0=np.where(ada,ko[W-1-np.argmax(V[:,::-1],1)],np.nan);r=np.where(ada)[0];isi=lambda q:np.interp(np.arange(H),r,q[r]);f0,b0=isi(f0),isi(b0);g=lambda q,mx:nd.gaussian_filter1d((nd.maximum_filter1d if mx else nd.minimum_filter1d)(q,13),5)
        if s.tonjol: b0=np.maximum(b0,zb-.016)
        s.zf=g(np.where(y>.80,np.maximum(f0,zf),f0),1);s.zb=g(np.minimum(b0,zb),0);w=[]
        for sd in(-1,1):
            q=ac.K&(np.arange(ac.W)*sd>400*sd);q=q&(ac.R|(np.arange(H)<432)[:,None]);e=np.array([np.abs(np.where(c)[0]-400).max() if c.any() else 0 for c in q])*SK;ks=np.interp(y,ac.yb,ac.tg);e=np.where(np.arange(H)<432,e,np.maximum(e,np.where(ada,np.minimum(ks,.124)+.007+.020*(s.V[:,s.kuping[1]-20:s.kuping[1]+20].mean(1)>.5)*(y<.84)*s.gimbal,np.minimum(ks,.124))));w.append(g(e,1))
        if s.urai: k_=sm(440,500,np.arange(H));w=[q*(1-k_)+np.maximum(q,nd.gaussian_filter1d(nd.grey_closing(np.pad(q,200,mode='edge'),300),14)[200:-200])*k_ for q in w]          # lebar rambut terurai di balik telinga rata, tidak keluar-masuk jadi sirip
        s.wx=w;s.zc=np.where(y>.83,-.015,(s.zf+s.zb)/2);s.zc=nd.gaussian_filter1d(s.zc,12)
        if s.gimbal or s.ekor: s.untaiKan()
        if s.garis:                                                       # garis cukur di pelipis dan tengkuk: tajam, dicat di atas rambut dan kulit
            kl=ac.kulit*.96;t=gs((garisCukur(s.A,K,s.kulit)&(Y<s.kuping[0]+40)&(X>KZ-.06/SK)).astype(float),1.1)[...,None];s.C=s.C*(1-t)+kl*t;s.S=s.S*(1-t)+kl*t;t=gs(garisCukur(b.A,b.K0,b.kulit).astype(float),1.3)[...,None]
            for n in('C','Ck','Cm'):
                if getattr(b,n,None) is not None: setattr(b,n,getattr(b,n)*(1-t)+kl*t)
            s.Cb=s.Cb*(1-t)+kl*t
    def untaiKan(s):                                                      # gimbal: untai satu-satu sepanjang tepi rambut; ujung dan warnanya dibaca dari gambar samping (sisi) dan belakang
        b=s.b;H=s.H;y80=int(520-((.762 if s.ekor else .80)-YM)/SK);r84=int(520-((.752 if s.ekor else .845)-YM)/SK);k=np.where(s.V[r84])[0];zf=(KZ-k[0])*SK-.010 if len(k) else 0.;wx=min((s.wx[0][y80]+s.wx[1][y80])/2,.150)-.010;zb=s.zb[y80]+.010;zc=-.02;rng=np.random.default_rng(4);t=np.linspace(0,1,400)
        th=np.radians(np.linspace(20,180,900));px=wx*np.sign(np.sin(th))*np.abs(np.sin(th))**.85;pz=zc+np.where(np.cos(th)>0,.10,zc-zb)*np.sign(np.cos(th))*np.abs(np.cos(th))**.85;m=pz<=zf;px,pz=px[m],pz[m];d=np.r_[0,np.cumsum(np.hypot(np.diff(px),np.diff(pz)))];jr=[.35*.0268]
        while jr[-1]<d[-1]-.012: jr.append(jr[-1]+(.0245 if s.ekor else .037 if s.sapu and np.interp(jr[-1],d,pz)>-.075 else .0295 if s.sapu else .0268))
        n=int(d[-1]/.0268) if not(s.ekor or s.sapu) else len(jr)-1;s.untai=[];s.geser=[];s.wx80=wx;s.zt=(zf,zb)
        V=s.V;L=s.A.mean(2);kh=.5*s.kulit[1]/s.kulit[0]+.40;gr=gs(s.A[...,1],1.5)/(gs(s.A[...,0],1.5)+1);em=V&(gr>kh)&(L>.55*s.kulit.mean())&(not s.polos);jn=em&((s.A[...,0]-s.A[...,2])/(s.A[...,0]+1)>.42);em=jn if jn.sum()>.25*em.sum() else em;gp=V&(L<.50*s.kulit.mean());ujung=em.sum()>.06*V.sum();w0=np.median(s.C[300:380,350:650],(0,1))*1.12 if not s.ekor else np.median(s.A[V&(L<.45*s.kulit.mean())],0);e4=nd.binary_erosion(em,iterations=4);w1=np.percentile(s.A[e4],55,axis=0) if em.sum()>900 and e4.sum()>60 else w0;Yr=np.arange(H)
        lb,n_=nd.label(nd.binary_opening(em,iterations=4));cin=[] if ujung else [(q[0].start,q[0].stop,(q[1].start+q[1].stop)/2) for q in nd.find_objects(lb) if q[0].stop-q[0].start>18]      # cincin emas
        s.ulir=.03 if cin else .10;tua=0
        for j in range(n+1):
            i=np.searchsorted(d,min((j+.35)*d[-1]/(n+.7) if not(s.ekor or s.sapu) else jr[j],d[-1]-1e-6));x,z=px[i],pz[i];sis=abs(x/.13)>abs((z+.02)/.12)*.9 or z>-.02;c=int(np.clip(KZ-z/SK,15,s.W-16));q=V[:,c-14:c+15].mean(1)>.45
            if sis and q[300:].any(): u=np.where(q)[0][-1]
            else: u=int(520-(b.panjang-YM)/SK)-8+20*s.ekor
            g=gs(em[:,max(0,c-45):c+46].sum(1).astype(float),9)/(gs((em|gp)[:,max(0,c-45):c+46].sum(1).astype(float),9)+1);k=np.where((g>.5)&(Yr>330))[0];y1=min(k[0] if len(k) else tua or u-90,u-80) if ujung else 9999;tua=y1 if ujung else 0
            for sd in(1,-1):
                if j==n and sd<0 and abs(x)<.006: continue
                ur=u+rng.integers(-10,11)-(j%2)*26*(u>560);yg=y1+rng.integers(-16,17);t=sm(-14,14,Yr-yg+0.)[:,None];W=w0*(1-t)+w1*t;kd=1-.030*(j%2);s.untai.append([sd*x*kd,(z+.02)*kd-.02,YM-(ur-520)*SK+.004,W,rng.uniform(0,6.28)]);s.geser.append(np.clip(np.clip(zf-z,0,None)/(zf-zb),0,1))
        for r0,r1,c in cin:
            for sd in(1,-1): k=min((u for u in s.untai if u[0]*sd>0),key=lambda u:abs(KZ-u[1]/SK-c)+(abs(u[0])<.05)*200);k[3][r0:r1]=w1*1.05
    def dekatUntai(s,p):                                                  # jarak ke untai terdekat dan nomornya
        x,y,z=p.T;D=np.full(len(p),9.);s.D2=np.full(len(p),9.);s.jari=np.zeros(len(p));U_=np.zeros(len(p));N_=np.zeros(len(p),int);yr=np.arange(s.H);r_=520-(y-YM)/SK;h=sm(.79,.835,y);w=np.interp(r_,yr,(s.wx[0]+s.wx[1])/2);f=1+(np.clip((w-.007)/s.wx80,.5,1.15)-1)*h;zb=s.zb[int(520-(.80-YM)/SK)]+.030;fz=1+(np.clip((np.interp(r_,yr,s.zb)+.028)/zb,.4,1.15)-1)*h*(z<-.02)
        at=.800 if s.ekor else .930
        if s.sapu:                                                        # gimbal disapu ke belakang: tiap untai mengikuti tepi depan rambut di gambar samping, jadi lewat di belakang telinga
            e=np.where(s.V.any(1),np.argmax(s.V,1),0);e[:330]=e[330];e=gs(np.maximum.accumulate(e).astype(float),26);zf,zb_=s.zt;ez=np.interp(r_,yr,(KZ-e)*SK+.002);zc=-.02;ring=lambda z:np.maximum(1-np.clip((zc-z)/(zc-zb_),0,.995)**(2/.85),.02)**.425
        for j,(a,c,u,_,ph) in enumerate(s.untai):
            if s.sapu: c0=c;g_=(1-s.geser[j])*np.minimum(ez-zf,.05);c=c0+g_;a=a*ring(c)/ring(c0)
            ax_,cz_=np.broadcast_to(a*f,x.shape),np.broadcast_to((c+.02)*fz,x.shape);i=np.flatnonzero((np.abs(x-ax_)<.03)&(np.abs(z+.02-cz_)<.03)&(y>u-.01)&(y<at+.005));yy=y[i];dx,dz=x[i]-ax_[i],z[i]+.02-cz_[i];ul=np.sin(yy*2*np.pi/.021+ph+np.arctan2(dz,dx)*np.sign(ax_[i]+1e-9));r=(.0094 if s.ekor else .0120)*(1+s.ulir*ul)*np.sqrt(np.clip((yy-u)/.013,0,1));t=np.maximum(np.hypot(dx,dz)-r,np.maximum(u-yy,yy-at));t=np.minimum(t,np.sqrt(dx*dx+dz*dz+(yy-u-.013)**2)-.0125) if s.ekor else t;k=t<D[i];s.D2[i]=np.where(k,D[i],np.minimum(s.D2[i],t));D[i[k]]=t[k];N_[i[k]]=j;U_[i[k]]=ul[k];s.jari[i[k]]=np.hypot(ax_[i],cz_[i])[k]
        return D,N_,U_
    def rapikanBatok(s,X):                                                # belakang batok dan tengkuk mengikuti siluet gambar samping
        y=X[:,1];K=s.K0;b=np.array([(KZ-(np.where(r)[0][-1] if r.any() else 0))*SK for r in K]);b=nd.gaussian_filter1d(nd.minimum_filter1d(b,9),14);yr=YM-(np.arange(s.H)-520)*SK
        tj=np.interp(y,*BATOK.T);sil=np.interp(y,yr[::-1],b[::-1])+.0025;t=np.maximum(tj,sil) if not s.botak else sil;yy=np.arange(.66,1.03,.006);kp=(np.abs(X[:,0])<.03);mo=nd.gaussian_filter1d(np.array([X[kp&(np.abs(y-v)<.010),2].min(initial=-.02) for v in yy]),1.5);m=np.interp(y,yy,mo);z0=-.030;k=np.clip((t-z0)/np.minimum(m-z0,-.012),.55,1.06);k=1+(k-1)*sm(.668,.705,y);o=X.copy();w=(X[:,2]<z0)*(np.abs(X[:,0])<.2)*(1-sm(.108,.116,np.abs(X[:,0]))*(y>.745)*(y<.86)*(X[:,2]>-.066));o[:,2]=np.where(w>0,X[:,2]*(1-w)+(z0+(X[:,2]-z0)*k)*w,X[:,2])
        ax=np.abs(X[:,0]);rd=np.hypot(X[:,0],X[:,2]+.02)-.062;zz=X[:,2];jm=np.interp(zz,[-.04,-.02,0,.02,.06,.10],[.715,.709,.695,.685,.675,.666]);jd=.668+np.clip(.055-zz,0,.08)*.80;o[:,1]+=np.maximum(jd-jm,0)*sm(.004,.018,rd)*(1-sm(jd,.768,y))*(ax<.2)*(zz>-.04)*(y>.655)          # garis rahang naik miring ke telinga
        e=sm(.109,.121,ax)*(ax<.2)*(X[:,2]>-.066)*(X[:,2]<.03)*sm(.735,.750,y)*(1-sm(.850,.862,y));o[:,2]+=e*(.14*(X[:,2]+.022)-.002);o[:,1]+=e*.05*(y-.800);return o                       # daun telinga sebesar gambar
    def bobot(s,p,n=8):                                                   # bobot gambar: depan, samping, belakang, puncak
        tg=max(0,YM-(np.argmax(s.V.sum(1)>12)-520)*SK-.945) if s.rambutTinggi else 0;e=(p-[0,.845,-.018])/[.127,.127*(1+tg/.10),.122];e[:,1]=np.maximum(e[:,1],0)*sm(.90+tg,.95+tg,p[:,1]);e/=np.linalg.norm(e,axis=1)[:,None]+1e-6;w=np.stack([np.maximum(e[:,2],0)**n,np.abs(e[:,0])**n,np.maximum(-e[:,2],0)**n,(np.maximum(e[:,1],0)*.92)**n],1)+1e-12
        return w/w.sum(1)[:,None]
    def letak(s,p): r=520-(p[:,1]-YM)/SK;return np.stack([r,KZ-p[:,2]/SK])
    def puncak(s,p):
        col=400+p[:,0]/SK*.9;r=250-(p[:,2]+.045)/SK*.9;c=np.arange(s.b.W);a=np.interp(col,c,s._pk[0])+10;k=np.interp(col,c,s._pk[1]);r=np.where(r<a,2*a-r,r);return np.stack([np.clip(r,np.minimum(a,k),k),col])     # separuh depan puncak: helainya dicerminkan, bukan mengulang baris teratas
    def turunkan(s,p):                                                    # rambut yang di gambar lebih panjang daripada ruang di atas bahu dipendekkan halus, ujung helainya tetap ada
        if s.b.panjang is None: return p
        f=lambda V:YM-(np.where(V.sum(1)>12)[0][-1]-520)*SK
        k=max(0,(.676 if s.gimbal else .662)-max(f(s.V),f(s.b.R)));p=np.array(p,float);p[:,1]-=k*(1-sm(.655,.655+max(.06,3*k),p[:,1]));return p
    def bentuk(s,G,p,jd):                                                 # bidang jarak rambut dari tiga gambar
        ac,b=s.ac,s.b;am=lambda m,q,isi=None:nd.map_coordinates(m,q,order=1,mode='nearest') if isi is None else nd.map_coordinates(m,q,order=1,cval=isi);p=s.turunkan(p);x,y,z=p.T;q=s.letak(p);qd=ac.px(p);r=q[0];I=np.arange(s.H);iv=lambda a:np.interp(r,I,a)
        wx=np.where(x<0,iv(s.wx[0]),iv(s.wx[1]));zc=iv(s.zc);wz=np.where(z>zc,iv(s.zf)-zc,zc-iv(s.zb));wx=np.maximum(wx,.004);wz=np.maximum(wz,.004);n=np.where(z>zc,s.sudutDepan,2.7);u=((np.abs(x)/wx)**n+(np.abs(z-zc)/wz)**n)**(1/n);S=(u-1)*np.minimum(wx,wz)
        w=s.bobot(p,6);w[:,0]*=sm(.79,.84,y)*sm(-.01,.02,z);bw=1-sm(.78,.82,y);w[:,1]+=bw*(1-w[:,2])+1e-9;w/=w.sum(1)[:,None]
        m=w[:,0]*am(s.dR,qd)+w[:,1]*am(s.dV,q)+w[:,2]*b.ambil(b.dV,qd)+w[:,3]*.03;m=m if b.panjang else m+(np.minimum(m,np.minimum(am(s.dV,q),b.ambil(b.dV,qd)))-m)*(1-sm(.765,.785,y))*(z<-.02);tl=np.clip(jd-S,0,.045);vr=np.sqrt(np.clip(m/(.007 if s.gimbal else .016),0,1));ce=(1-w[:,0])*s.cepakHalus;mc=s.jarakCukur(p,w) if s.cepakHalus else m;vr=vr*(1-ce)+sm(0,.055,mc)*ce;W_=s.bobot(p,10)
        rl=W_[:,0]*am(s.rfd,qd)+W_[:,1]*am(s.rf,q)+W_[:,2]*b.ambil(b.rf,qd)+W_[:,3]*b.ambil(b.rf,s.puncak(p));rl=(np.clip(rl*.052,-.0062,.0055) if s.tonjol else np.clip(rl*.066,-.0080,.0068))*np.clip(b.Et/.05,.35,1)*np.clip(ac.tebal*1.4-.4,0,1)
        if s.urai: rl=rl*(1-.88*(1-sm(.800,.850,y))*sm(.066,.088,np.abs(x)))          # rambut di samping leher tipis: lekuk ikal sedalam itu memotongnya jadi sirip
        S=np.minimum(S,jd-.0045*(1-ce))+(1-vr)*np.minimum(tl,.03)-rl*vr+.0022*(1-sm(.003,.016,mc))*ce;S=np.maximum(S,-m)
        hl=lambda a,c,k:np.maximum(a,c)+np.maximum(k-np.abs(a-c),0)**2/(4*k)
        t=sm(.030,.075,np.abs(x));S=hl(S,-(am(s.sil,q,-.05)*(1-t)+am(s.silH,q,-.05)*t),.005);t=sm(.020,.055,np.abs(z+.015));S=hl(S,-(ac.ambil(ac.sil,p,-.05)*(1-t)+ac.ambil(s.sdH,p,-.05)*t),.005)          # siluet persis di garis tengahnya, tidak ditarik jadi alur
        if not b.panjang and not s.gimbal: S=np.maximum(S,jd-.009-.06*sm(.760,.835,y))          # di tengkuk rambut menempel leher
        if getattr(s,'kupingLepas',False): ry,rx=s.kuping;S=np.maximum(S,jd-.003-.10*sm(.80,1.20,(np.abs((q[1]-rx+6)/78.)**2.3+np.abs((q[0]-ry)/104.)**2.3)**(1/2.3)));S=np.maximum(S,jd-.0075-.10*np.maximum(np.maximum(sm(rx+20,rx+110,q[1]),sm(150,330,ry-q[0])),sm(40,90,q[0]-ry)))          # rambut diselipkan ke belakang telinga: di sekitar telinga ia menempel kepala
        S=np.where((m>.004)&((y>.72)|(b.panjang is None)),np.minimum(S,jd-.0045*sm(.004,.012,m)*(1-ce)-(.0030*sm(.004,.045,mc)-.0022*(1-sm(.003,.016,mc)))*ce+.001*(1-ce)),S)
        if b.panjang: S=np.maximum(S,-am(s.dV,q)-.10*sm(.715,.745,y))
        if b.panjang: S=np.maximum(S,-b.ambil(b.dR,qd,-.05)-.12*sm(.785,.815,y))
        if s.gimbal:                                                      # di bawah garis topi: hanya untai, dengan inti gelap di belakang telinga
            lp=sm(.066,.082,np.abs(x))+(z<-.02);inti=np.maximum(np.maximum(S+.031+.045*(1-sm(b.panjang+.040,b.panjang+.085,y)),z+.040),b.panjang+.045-y);S=np.where(lp>0,np.minimum(S+.05*(1-sm(.872,.905,y))*np.minimum(lp,1),inti),S);t=s.dekatUntai(p)[0];h_=np.clip(.5+.5*(S-t)/.003,0,1);S=S*(1-h_)+t*h_-.003*h_*(1-h_)
        if s.ekor:                                                        # ujung kepang: satu-satu, berujung bulat
            S=np.maximum(S+.011*(1-sm(.768,.805,y)),.768-y);t=s.dekatUntai(p)[0];h_=np.clip(.5+.5*(S-t)/.004,0,1);S=S*(1-h_)+t*h_-.004*h_*(1-h_)
        if not b.panjang and not s.gimbal and not s.tonjol and not s.cepakHalus:               # celah sempit antara tepi rambut dan batok di sudut belakang diisi
            k=.014;t=np.minimum(S,jd)-np.maximum(k-np.abs(S-jd),0)**2/(4*k)+.0012;w_=sm(.045,.065,np.abs(x))*sm(.825,.840,y)*(1-sm(.0,.02,z))*sm(-.010,-.005,m);S=np.where(w_>0,np.minimum(S,t+.02*(1-w_)),S)
        for x_,y_,rj,jn in b.tonjol:                                       # cepol / kuncir
            a=np.stack([(x_-400)*SK,YM-(y_-520)*SK]);zt=max((KZ-np.where(s.K0[int(y_)-(0 if jn=='sanggul' else 8)])[0][-1])*SK,-.150 if jn!='sanggul' else -1)
            if jn=='sanggul': zt=(KZ-max(np.where(q_)[0][-1] for q_ in s.K0[int(y_)-140:int(y_)+50]))*SK;t=np.linalg.norm((p-[a[0],a[1]+.010,zt+.040])/[1,1,.86],axis=1)-.045-rl
            else: u=np.clip((a[1]-y)/.125,0,1);v_=np.sin(np.pi*np.clip(u*.80+.05,0,1));t=np.minimum(np.linalg.norm((p-[a[0],a[1],zt+.012])/[1,.8,1],axis=1)-.021,np.maximum(np.sqrt((x-a[0])**2+((z-zt-.004+.036*np.sin(np.pi*u*.7))*1.05)**2)-(.013+.026*v_)*np.sqrt(np.clip((1-u)/.12,0,1))-rl,np.maximum(y-a[1],a[1]-.125-y)))
            if jn=='sanggul' and y_>700: S=np.maximum(S,np.minimum(a[1]-.030-y,.06-np.abs(x)));s.sanggul=np.array([a[0],a[1]+.016,zt+.040]);t=np.linalg.norm((p-s.sanggul)/[1,1,.86],axis=1)-.045-rl*sm(-.034,-.010,y-s.sanggul[1])          # sanggul rendah: tidak ada rambut yang menjuntai di bawahnya
            h_=np.clip(.5+.5*(S-t)/.006,0,1);S=S*(1-h_)+t*h_-.006*h_*(1-h_)
            if jn=='sanggul' and y_>700: k=np.flatnonzero((np.abs(x)<.06)&(z<-.06)&(G[:,1]<.75));S=np.maximum(S,np.where((np.abs(x)<.07)&(z<-.02),G[k[np.argmin(y[k])],1]-G[:,1],-9))          # di bawah titik terendah itu peta gambar berbalik arah: sanggul tidak boleh terulang
        return S
    def jarakCukur(s,p,w):                                                # jarak ke batas bawah rambut (ke cukuran saja, bukan ke dahi atau siluet kepala)
        if not hasattr(s,'_jc'):
            ed=nd.distance_transform_edt;X=np.arange(s.W);bt=np.where(s.V.any(0),s.H-1-np.argmax(s.V[::-1],0),0);a=np.flatnonzero(bt);d=np.median(bt[a[0]:a[0]+90]);e=np.flatnonzero((bt>d+50)&(X>a[0]+60));e=e[0] if len(e) else a[0]
            v=s.b.dV>0;b2=np.where(v.any(0),s.b.H-1-np.argmax(v[::-1],0),0);isi=lambda b,a:nd.gaussian_filter1d(np.interp(np.arange(len(b)),a,b[a]),4);l=lambda b,H:ed(np.arange(H)[:,None]<b[None])*SK;k=np.flatnonzero(s.V.any(0)&(X>e+4));s._jc=l(isi(bt,k)*(X>e)+s.H*(X<=e),s.H),l(isi(b2,np.flatnonzero(b2)[12:-12]),s.b.H)          # semua yang di atas batas cukur dihitung rambut
        f=lambda m,q:nd.map_coordinates(m,q,order=1,mode='nearest');u=w[:,2]/np.maximum(w[:,1]+w[:,2],1e-6);return f(s._jc[0],s.letak(p))*(1-u)+f(s._jc[1],s.ac.px(p))*u
    @property
    def cepakHalus(s): return bool(getattr(s.ac,'gradasi',False) and (s.ac.tebal<=.6 or s.tepiHalus) and s.b.panjang is None)          # opsi 'tepiHalus': rambut tebal pun menipis ke cukurannya
    @property
    def urai(s): return s.b.panjang is not None and not s.gimbal            # rambut panjang terurai
    def arah(s):
        if not hasattr(s,'_ar'): s._ar=np.gradient(gs(s.ac.Vh,3.5 if s.urai else 1.5))
        return s._ar
    def warnaRambut(s,p,z):
        ac,b=s.ac,s.b;p=s.turunkan(np.stack([p[:,0],p[:,1],z],1));w=s.bobot(p,12);g=[nd.map_coordinates(a,((p-ac.lo)/ac.h).T,order=1,mode='nearest') for a in s.arah()];t=sm(*((.35,.60) if s.urai else (.55,.85)),g[2]/(np.sqrt(g[0]**2+g[1]**2+g[2]**2)+1e-9));t=t*(1-sm(*((.89,.92) if s.urai else (.835,.86)),p[:,1]));hd=t;
        if s.paletRambut and not s.urai and not s.gimbal:                 # bagian samping yang menghadap ke depan atau ke belakang diwarnai dari gambar depan/belakang; dari gambar samping helainya melar jadi garis
            if not hasattr(s,'_arh'): V_=gs(ac.Vh,5);s._arh=np.gradient(V_,axis=0),np.gradient(V_,axis=2)
            gx,gz=[nd.map_coordinates(a,((p-ac.lo)/ac.h).T,order=1,mode='nearest') for a in s._arh];ny_=np.abs(gx)/(np.hypot(gx,gz)+1e-9);pd=w[:,1]*(1-sm(.45,.75,ny_));w[:,1]-=pd;w[:,2]+=pd*(gz<0);w[:,0]+=pd*(gz>=0)
        w*=(1-t)[:,None];w[:,0]+=t;am=lambda m,q:np.stack([nd.map_coordinates(m[...,i],q,order=1,mode='nearest') for i in range(3)],1);qd=ac.px(p);t=sm(-4,30,qd[0]-np.interp(qd[1],np.arange(b.W),s._pk[1]))[:,None]
        qb=qd
        if s.paletRambut and not s.urai and not s.gimbal:                 # rambut 3D lebih lebar daripada gambar belakangnya: helai di tepi direntangkan sampai ke sisi, bukan piksel tepinya ditarik jadi garis
            if not hasattr(s,'_lb'): v=b.v&b.K;e=np.abs(np.arange(b.W)-400)[None]*v;ad=v.sum(1)>30;R_=np.arange(b.H);bw=nd.gaussian_filter1d(np.interp(R_,R_[ad],e.max(1)[ad]),8)*.95;hw=np.interp(R_,np.arange(s.H),(s.wx[0]+s.wx[1])/2/SK);s._lb=(R_,bw,np.maximum(hw,bw))
            R_,bw,hw=s._lb;bw,hw=np.interp(qd[0],R_,bw),np.interp(qd[0],R_,hw);x_=np.abs(qd[1]-400);k0=.5*bw;x_=np.where(x_>k0,k0+(x_-k0)*(bw-k0)/np.maximum(hw-k0,bw-k0+1e-6),x_);qb=np.stack([qd[0],400+np.sign(qd[1]-400)*x_])
        bk=b.warna(qb)*t+b.warna(qb,s.Cb)*(1-t);qs=ac.sisi(p);qf=qs+(qd-qs)*hd
        if s.urai:                                                        # rambut lebih lebar daripada gambar depannya: helai di tepi dicerminkan, bukan ditarik jadi garis
            if not hasattr(s,'_tp'):
                M=nd.binary_erosion(np.pad(ac.R&ac.K,((0,0),(1,1))),iterations=5)[:,1:-1];ad=M.any(1);Wm=M.shape[1];f=lambda e:nd.gaussian_filter1d(nd.median_filter(np.interp(np.arange(len(ad)),np.flatnonzero(ad),e[ad]),15),3);iL=np.where(M[:,:400].any(1),399.-np.argmax(M[:,:400][:,::-1],1),399.);iR=np.where(M[:,401:].any(1),401.+np.argmax(M[:,401:],1),401.);s._tp=(f(np.argmax(M,1).astype(float)),f(Wm-1.-np.argmax(M[:,::-1],1)),f(iL),f(iR))
            r_=np.arange(len(s._tp[0]));a_,b_,iL,iR=(np.interp(qf[0],r_,v) for v in s._tp);x_=qf[1];kr=x_<400;u0=np.where(kr,a_,iR);u1=np.where(kr,iL,b_);lb=np.maximum(u1-u0,24);x_=u0+lb-np.abs(np.mod(x_-u0,2*lb)-lb);qf=np.stack([qf[0],x_])
        if s.sanggul is not None: k=1-sm(.050,.062,np.linalg.norm(p-s.sanggul,axis=1));w=w*(1-k)[:,None];w[:,2]+=k;e_=ac.px(s.sanggul[None]);bk=bk*(1-k)[:,None]+b.warna(e_+(qd-e_)*.72,s.Cb)*k[:,None]          # sanggul: warnanya dari tengah gambar belakang saja
        c=am(ac.rmb,qf)*w[:,:1]+am(s.C,s.letak(p))*w[:,1:2]+bk*w[:,2:3]+b.warna(s.puncak(p),s.Cb)*w[:,3:]
        if s.ekor:
            D,N_,U_=s.dekatUntai(p);cu=np.stack([u[3][0] for u in s.untai])[N_]*(1.10+1.7*s.ulir*U_)[:,None]*(.40+.60*sm(-.001,.006,s.D2))[:,None];k=((1-sm(.767,.782,p[:,1]))*(1-sm(.003,.008,D)))[:,None];c=c*(1-k)+cu*k
        if s.gimbal:
            D,N_,U_=s.dekatUntai(p);r=520-(p[:,1]-YM)/SK;W=np.stack([u[3] for u in s.untai]);i=np.clip(r,0,s.H-1).astype(int);cu=W[N_,i];m_=getattr(s,'_rapat',np.full(len(s.untai),.0022))
            for j in np.unique(N_[D<.003]): q=s.D2[(N_==j)&(D<.003)&(p[:,1]<.80)];m_[j]=max(m_[j],min(np.percentile(q,88),.0075)) if len(q)>40 else m_[j]
            s._rapat=m_;cu=cu*(1.0+1.7*s.ulir*U_)[:,None]*(.30+.70*np.clip((s.D2+.001)/(m_[N_]+.001),0,1)**1.4)[:,None]          # untai yang rapat tidak jadi gelap seluruhnya: bayangan diukur dari jarak antar-untainya sendiri
            D=np.where((s.jari>0)&(np.hypot(p[:,0],p[:,2]+.02)>s.jari-.003),0,D)          # sisi luar untai bukan celah gelap di antara untai
            cu=cu*np.array([.90 if (k//2)%2 else 1.05 for k in range(len(s.untai))])[N_][:,None];gl=np.median(s.C[300:380,350:650],(0,1))*.60
            k=((1-sm(.878,.912,p[:,1]))*np.maximum(sm(.066,.082,np.abs(p[:,0])),p[:,2]<-.02))[:,None];dl=sm(.0050,.0085,D)[:,None];c=c*(1-k)+(cu*(1-dl)+gl*dl)*k
        if s.cepakHalus:                                                  # potongan cepak bergradasi: warnanya menipis ke warna cukuran di bawahnya, tidak berhenti seperti tepi topi
            q=s.letak(p);m=s.jarakCukur(p,w);k=((1-sm(.009,.036,m))*(1-sm(.15,.5,w[:,0])))[:,None];kl=am(s.S,q)*(w[:,1:2]+w[:,3:])+b.warnaKulit(b.sisi(qd,z))*w[:,2:3];kl=kl/np.maximum(w[:,1:].sum(1),1e-6)[:,None];c=c*(1-k)+kl*k
        return s.keRambut(c) if hasattr(s,'_palet') and not s.cepakHalus else c
    def kulitSamping(s,pq,n,dasar,ye=None):                                       # warna kulit: gambar samping dan belakang menurut arah permukaannya; leher bawah = warna badan
        b=s.b;y=pq[:,1];ye=y if ye is None else ye;nz=n[:,2];e=(pq-[0,0,-.018])/[.127,1,.122];w1=np.abs(e[:,0])**5+1e-6;w2=np.maximum(-e[:,2],0)**5;w2=w2/(w1+w2);ps=pq.copy();z=pq[:,2];dc=YM-(s.ac.dagu-520)*SK;jm=dc+.002+np.clip(.055-z,0,.09)*.70;jd=dc+.005+np.clip(.06-z,0,.09)*.85;t=y<.77;ps[:,1]=np.where(t,np.where(y>jm,.77-(.77-y)*(.77-jd)/(.77-jm),jd+.0035),y);lhr=(1-sm(.066,.082,np.hypot(pq[:,0],pq[:,2]+.02)))*(y<.74)+(1-sm(-.985,-.88,n[:,1]))*(ye<jm+.01)          # rahang model lebih rendah di belakang daripada gambar
        c=np.stack([nd.map_coordinates(s.S[...,i],s.letak(ps),order=1,mode='nearest') for i in range(3)],1);cb=b.warnaKulit(b.sisi(s.ac.px(pq),pq[:,2]))
        c=c*(1-w2)[:,None]+cb*w2[:,None];a=sm(dc-.014,dc-.004,ye)[:,None];a=a*(1-lhr.clip(0,1)[:,None]*sm(0,.010,jm+.004-ye)[:,None]);a=a*(1-(1-sm(-.009,-.002,ye-jm))*(1-sm(.045,.065,z)))[:,None];
        if s.wBrewok is not None: u=(sm(.040,.062,z)*sm(dc-.075,dc-.055,ye))[:,None];dasar=dasar*(1-u)+s.wBrewok*u
        return c*a+dasar*(1-a)          # di bawah garis rahang samping: warna leher
if __name__=='__main__':                                                  # lembar periksa: gambar + batas rambut tebal
    import sys,os,json
    D=sys.argv[1];ids=sys.argv[3:];q=[];AC=json.load(open(os.path.join(D,'../acuan.json')))
    for k in ids:
        r=AC.get(k,{});f=np.asarray(Image.open(os.path.join(D,k+'.png')))[...,3]>127;f=nd.binary_opening(f,iterations=2);b=np.asarray(Image.open(os.path.join(D,k+'.belakang.png')));F0=np.where(f.sum(1)>25)[0][0];dg=np.where(f[:,370:430].any(1))[0][-1]-9
        from belakang import Belakang;b=Belakang(os.path.join(D,k+'.belakang.png'),r.get('panjang'),**r.get('belakang',{}));s=Samping(os.path.join(D,k),dg,F0,b.penuh,r.get('panjang'),b.tonjol,botak=b.botak,gimbal=r['gaya']=='gimbalPanjang');e=s.V^nd.binary_erosion(s.V,iterations=5);t=np.where(s.K0[...,None],s.A,[140,200,235]);t[e]=[255,0,0];bt=(KZ-np.interp(YM-(np.arange(s.H)-520)*SK,*BATOK.T)/SK).astype(int);t[np.arange(s.H),bt.clip(0,999)]=[0,0,255];t[np.arange(s.H),(bt+1).clip(0,999)]=[0,0,255];t[:,int(KZ-.113/SK)]=[0,0,255]
        q.append(t[:900:5,:960:5].clip(0,255).astype('u1'));print(k,'skala %.2f %.2f %.2f'%s.skala,flush=True)
    n=13;q+=[q[0]*0]*(-len(q)%n);Image.fromarray(np.concatenate([np.concatenate(q[i:i+n],1) for i in range(0,len(q),n)],0)).save(sys.argv[2])
