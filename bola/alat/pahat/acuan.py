# Tokoh yang mukanya disamakan dengan gambar kiriman user (bola/alat/acuan/<id>.png dari ambil-acuan.py). Dipakai racik.py.
# Dari gambar diambil: kontur kepala dan rahang, letak mulut, hidung, telinga, bentuk alis, brewok, tahi lalat, garis rambut, siluet dan helai rambut.
# Ukuran gambar: 1 px = 0,0004 satuan model; tengah mata (400,520) = (0; 0,8136).
import os,numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from scipy.interpolate import PchipInterpolator as Pc
from belakang import bersihHijau
SK=.0004;YM=.8136
sm=lambda a,b_,x:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(x,float)-a)/(b_-a),0,1))
def tambal(m,t,sisi,K):                                                    # opsi 'tambal' di acuan.json: masker rambut dibetulkan dengan poligon; '+' menambah, '-' menghapus (satuan titik gambar)
    for tanda,*ti in (t or {}).get(sisi,[]):
        from PIL import ImageDraw
        g=Image.new('1',(m.shape[1],m.shape[0]));ImageDraw.Draw(g).polygon([tuple(v) for v in ti],fill=1);g=np.asarray(g);m=(m|g&K) if tanda=='+' else m&~g
    return m
class Acuan:
    garisDagu=None                                                        # lengkung dagu dari ambil-dagu.py, kalau ada
    tambal=None;hidungTurun=0;sudutMulut=0;alisTitik=None;telingaTitik=None;gigiRapat=False;rahangMulai=0;brewokPutih=False
    def __init__(s,f,P,rahang_model,cara=1,panjang=None,alisLepas=False,aksen=False,bl=None,cermin=None):
        a=np.asarray(Image.open(f)).astype(float);s.A=a[...,:3];s.K=nd.binary_opening(a[...,3]>127,iterations=2);s.L=nd.gaussian_filter(s.A.mean(2),.8);H,W=s.K.shape;s.H,s.W=H,W;Y,X=np.mgrid[0:H,0:W]
        if bl is not None: s.A=bersihHijau(s.A,s.K)
        if os.path.exists(f[:-4]+'.dagu.npy'): c_=np.load(f[:-4]+'.dagu.npy');s.K&=Y<=c_[None]+9;x_=np.where(c_<9000)[0];s.garisDagu=np.interp(np.arange(W),x_,c_[x_]);s.K=nd.binary_opening(s.K,iterations=2)          # leher di bawah garis dagu bukan muka (ambil-dagu.py)
        if cermin: s.K[cermin:,1:]&=s.K[cermin:,1:][:,::-1]                                               # kuncir yang mengintip di samping rahang
        K0=s.K;s.K=tambal(s.K,s.tambal,'siluet',s.K)                               # opsi: rambut yang terlihat di balik telinga atau rahang bukan lebar muka
        if cara>1: s.K&=~((s.A.min(2)>185)&(s.A.max(2)-s.A.min(2)<34)&((Y<420)|(np.abs(X-400)>232)));s.K=tambal(nd.binary_opening(s.K,iterations=2),s.tambal,'siluet',K0)     # sisa latar di sela rambut
        pip=s.A[600:640,[*range(255,300),*range(500,545)]].reshape(-1,3);s.kulit=np.median(pip[pip.mean(1)>np.percentile(pip.mean(1),50)],0);lk=s.kulit.mean()
        # rambut = gumpal gelap yang tersambung ke puncak kepala
        s.bl=bl;s.sp=None;s.cara=cara;gel=(s.L<lk*.60)&s.K if cara==1 else s.K&(Y<0) if bl is not None and bl.botak else s.pisah(Y,X) if cara==2 else s.K&((s.L<lk*.60)|(nd.gaussian_filter(s.A[...,2],1.5)/(nd.gaussian_filter(s.A[...,0],1.5)+1)<.84*s.kulit[2]/s.kulit[0]))&(Y<560)&~((np.abs(X-400)>235)&(Y>490));g0=nd.binary_opening(gel,iterations=1);gel=nd.binary_opening(gel,iterations=3);gel[640:]&=(np.abs(X[640:]-400)>150);al=(Y>395)&(Y<475)&(np.abs(X-400)>28)&(np.abs(X-400)<222)
        bw_=bl is not None and (gel[680:860,300:500].mean()>.22 or cara==3 and (s.L[700:860,300:500]<.86*lk).mean()>.30)          # berjambang tebal
        lb,n=nd.label(gel&~(al&(np.abs(X-400)<150)));uk=np.bincount(lb[:330][lb[:330]>0],minlength=n+1);i=uk.argmax() if len(uk) and uk.max() else -1;s.R=nd.binary_closing(lb==i,iterations=7)&s.K;s.R[:250]|=nd.binary_fill_holes(s.R)[:250]
        if cara>1:
            s.R[:330]|=nd.binary_fill_holes(s.R)[:330];t0=np.where(s.R.any(0),np.argmax(s.R,0),0);s.R|=s.K&(Y<t0[None])&(Y<330)                    # semua di atas garis rambut = rambut
            if cara==3: c_=nd.binary_closing(np.pad(s.R[:330],20),iterations=16)[20:-20,20:-20];s.R[:300]|=(nd.binary_fill_holes(c_)&s.K[:330]&(Y[:330]<t0[None]+150))[:300]&(Y[:300]<230)
            if alisLepas: s.R&=~(al&(np.abs(X-400)<214))                                                # rambut menyentuh ujung alis
            if panjang:
                s.R|=g0&(Y>560)&(np.abs(X-400)>np.where(bw_&(Y<870),222,165))          # berjambang tebal: tepi brewok bukan rambut
        if panjang and cara==3: s.R|=nd.binary_opening(s.K,iterations=4)&(np.abs(X-400)>228)&(Y<455)          # kilau helai pirang di luar muka tetap rambut
        s.R=tambal(s.R,s.tambal,'depan',s.K)
        s.botak=not s.R.any()
        if s.botak: s.R=np.zeros_like(s.K)
        s.rambut=s.kulit if s.botak else np.median(s.A[s.R],0) if cara==1 else np.percentile(s.A[s.R],42,axis=0)
        bw=s.R&(np.abs(X-400)>120)&(Y>(0 if s.botak else np.percentile(np.where(s.R)[0],60)));s.fade=np.median(s.A[bw],0) if cara>1 and bw.sum()>200 else s.rambut
        s.gimbal=s.kepang=False;s.panjang=panjang;s.lajur=13;s.tebal=1.;s.aksen=aksen;s.depanKuping=False
        if panjang: s.R|=nd.binary_opening(s.K&(Y>680)&(np.abs(X-400)>np.where(bw_&(Y<870),252,212))&(np.linalg.norm(s.A-s.kulit*np.clip(s.A.mean(2)/lk,.5,1.1)[...,None],axis=2)>(0 if aksen else 26)),iterations=2)                # anting dan cincin rambut ikut rambut
        if bl is not None and not panjang: s.R&=Y<560                     # brewok tebal yang menyambung ke rambut bukan rambut
        s.dalam=(nd.distance_transform_edt(s.R)-nd.distance_transform_edt(~s.R))*SK;s.sil=(nd.distance_transform_edt(s.K)-nd.distance_transform_edt(~s.K))*SK
        # alis: tepi atas/bawah tiap lajur
        if bl is not None: mt=(np.hypot(X-293,Y-520)<71)|(np.hypot(X-507,Y-520)<71);al=(Y>368)&(Y<475)&(np.abs(X-400)>28)&(np.abs(X-400)<222)&~mt               # lengkung atas alis tebal ikut, garis mata tidak
        amb=lk*.52 if cara==1 and bl is None else np.percentile(s.L[al&s.K&~nd.binary_dilation(s.R,iterations=3)],3)*.54+lk*.46;gl=s.L<amb
        if bl is not None and amb>lk*.70: bi=nd.gaussian_filter(s.A[...,1]-s.A[...,2],1.5)/(nd.gaussian_filter(s.A[...,0],1.5)+1);v_=bi[al&s.K&~nd.binary_dilation(s.R,iterations=5)];gl=bi>np.percentile(v_,93)*.5+np.percentile(v_,35)*.5                    # alis pirang dikenali dari warnanya
        gl&=~nd.binary_dilation(s.R,iterations=2);s.alis=[]
        for sd in(-1,1):
            z=gl&al&((X-400)*sd>0);l2,m=nd.label(nd.binary_opening(z,iterations=2));j=np.bincount(l2.ravel(),minlength=2)[1:].argmax()+1;o=l2==j;xs=np.where(o.any(0))[0];at_=np.argmax(o,0);bw_=o.shape[0]-np.argmax(o[::-1],0)
            if bl is not None:                                            # rambut atau bayangan mata yang menempel ke alis dibuang
                tb_=(bw_-at_)[xs];bk=tb_>=1.30*np.median(tb_);n_=len(xs);lu=np.arange(n_) if sd<0 else np.arange(n_)[::-1];pt=[c for c in np.flatnonzero(bk) if lu[c]<n_*.22];m_=max([lu[c]+1 for c in pt],default=0);sah=lu>=m_;xs=xs[sah];bk=bk[sah];g_=xs[~bk];at_[xs]=np.where(bk,np.maximum(at_[xs],np.interp(xs,g_,at_[g_])-3),at_[xs]);bw_[xs]=np.where(bk,np.minimum(bw_[xs],np.interp(xs,g_,bw_[g_])+3),bw_[xs])
            kol=np.linspace(xs[0]+1,xs[-1]-1,16).round().astype(int);s.alis.append([(k,at_[k],bw_[k]) for k in kol]);
        s.warnaAlis=np.median(s.A[o],0)
        if s.alisTitik:                                                   # opsi 'alisTitik': tepi atas dan bawah alis kiri dari gambar [x,atas,bawah]; kanan cerminnya
            T_=np.array(s.alisTitik,float);kol=np.linspace(T_[0,0],T_[-1,0],16).round().astype(int);L_=[(int(k),int(round(np.interp(k,T_[:,0],T_[:,1]))),int(round(np.interp(k,T_[:,0],T_[:,2])))) for k in kol];s.alis=[L_,[(800-k,t,b) for k,t,b in L_[::-1]]]
            wa_=np.median(np.concatenate([s.A[t+3:max(b-2,t+5),k-3:k+4].reshape(-1,3) for q in s.alis for k,t,b in q]),0);s.warnaAlis=wa_ if np.linalg.norm(wa_-s.warnaAlis)>18 else s.warnaAlis                    # alis putih: warnanya dari letak yang ditandai
        # mulut: gumpal gigi putih di bawah hidung
        g=(s.L>205)&(s.A.max(2)-s.A.min(2)<40)&(Y>650)&(Y<830)&(np.abs(X-400)<140);g=nd.binary_closing(g,iterations=5) if s.gigiRapat else g;l3,m=nd.label(g);o=l3==(np.bincount(l3.ravel())[1:].argmax()+1);yy,xx=np.where(o);s.mulut=(yy.min(),yy.max(),xx.min(),xx.max())
        s.dagu=np.where(s.K[:,370:430].any(1))[0][-1]-9
        # setengah lebar tiap baris; telinga dan leher dibuang
        w=np.array([(np.where(r)[0][[0,-1]] if r.any() else (400,400)) for r in s.K]);KK=s.K&~nd.binary_dilation(s.R,iterations=2)
        if panjang:                                                       # rambut panjang di samping tidak dihitung sebagai muka
            for y in range(440,H):
                r=KK[y];k=np.where(~r[:400])[0];l=np.where(~r[400:])[0];w[y]=(k[-1]+1 if len(k) else 0,400+l[0]-1 if len(l) else W-1) if r[400] else w[y-1]
        s.kn=(w[:,1]-w[:,0])/2;kn=nd.gaussian_filter1d(s.kn,3);my=(s.mulut[0]+s.mulut[1])/2;a0=int(my)-10;tb=int(s.rahangMulai);kn[a0:max(tb,a0)]=kn[tb]+.3*(tb-np.arange(a0,max(tb,a0)));d=np.gradient(kn);b0=a0+15
        while b0<s.dagu-25 and not(d[b0]>-.12 and b0>a0+45): b0+=1
        b0-=6;ys=np.arange(a0,b0);t=np.arange(b0,s.dagu+1);sl=min(-.05,d[b0-8:b0].mean());ek=kn[b0]*np.sqrt(np.clip(1-((t-b0)/(s.dagu-b0+1e-6))**2.4,0,1));s.jy=np.r_[ys,t];s.jw=np.r_[kn[ys],ek]
        at=[y for y in range(330,440)];s.atas=np.percentile(kn[330:420],40)
        te=np.arange(460,int(my));tw=s.kn[te];s.telinga=tuple(s.telingaTitik) if s.telingaTitik else (te[tw>tw.max()-14].mean(),tw.max())          # opsi 'telingaTitik' [baris,setengah lebar]: dipakai bila rambut lebih lebar dari telinga dan ikut terbaca telinga
        # peta y: mata tetap, mulut dan dagu mengikuti gambar
        depan=(P[:,2]>.06)&(P[:,1]>.655)&(np.abs(P[:,0])<.03);dm=P[depan][:,1].min();ym=lambda v:YM-(v-520)*SK
        s.dagu_m=dm;yt=P[(np.abs(P[:,0])<.05)][:,1].max();at_=np.where(s.K[:,380:420].any(1))[0][0];yn=min(yt,ym(at_)-.009) if cara>1 else yt;mc=ym((s.mulut[0]+s.mulut[1])/2);dc=ym(s.dagu);hd=ym(s.mulut[0]-58);s.fp=Pc([dm-.03,dm,.7365,.786,.84,.90,yt,yt+.15],[dc-.03,dc,mc,.7855,.84,.90,yn,yn+.15]) if cara>1 else Pc([dm-.03,dm,.7365,.786,.84,.90,1.,1.1],[dc-.03,dc,mc,.7855,.84,.90,1.,1.1]);s.fy=Pc([dm-.03,dm,.7365,.773,.791,.838,.90,yt,yt+.15],[dc-.03,dc,mc,hd,hd+.0165,.838,.90,yn,yn+.15]) if cara>1 else Pc([dm-.03,dm,.7365,.773,.791,.838,.90,1.,1.1],[dc-.03,dc,mc,hd,hd+.0165,.838,.90,1.,1.1])
        s.angkat=max(0,dm-dc)*.85+.002
        # skala lebar tiap tinggi: bandingkan dengan kontur model
        yb=np.linspace(dc+.002,.93,48) if cara==1 else np.linspace(dc+.002,yn-.004,60);kep=(P[:,1]>.655)&~((np.abs(P[:,0])>.1125)&(P[:,1]>.75)&(P[:,1]<.872));Q=P[kep];qy=s.fp(Q[:,1]);mw=np.array([np.abs(Q[np.abs(qy-v)<.006][:,0]).max() if (np.abs(qy-v)<.006).any() else np.nan for v in yb]);ok=~np.isnan(mw);mw=np.interp(yb,yb[ok],mw[ok]);mw=nd.gaussian_filter1d(mw,1.2)
        yj=ym(s.jy)[::-1];jw=s.jw[::-1]*SK;tg=np.where(yb<yj[-1],np.interp(yb,yj,jw),np.nan);pip_=jw[-1];tp=np.clip(s.atas*SK,pip_*.98,pip_*1.12);tp=min(tp,.119);tg=np.where(np.isnan(tg),np.interp(yb,[yj[-1],.86,.93],[pip_,tp,tp]),tg);tg=tg*1.045;kh=np.interp(520-(yb-YM)/SK,np.arange(H),kn)*SK;s.lebih=lambda y:np.interp(520-(y-YM)/SK,np.arange(H),kn)*SK-tp
        if cara>1: tg=np.where(yb>.885,np.minimum(tg,kh-.004-.010*sm(.90,.95,yb)),tg)
        r=nd.gaussian_filter1d(np.clip(tg/mw,.70 if cara==1 else .45,1.18),1.);s.yb,s.rs,s.tg=yb,r,tg;s.mw=mw
    def pisah(s,Y,X):                                                     # cara 2: tiap piksel ikut warna terdekat, kulit atau rambut (untuk rambut pirang, kulit gelap, dua warna)
        from scipy.cluster.vq import kmeans2
        f=s.A@np.array([[.45,.70,.5],[.45,-1.4,.5],[.45,.70,-1.]]);puncak=np.argmax(s.K,0);jr=Y-puncak[None];rb=f[s.K&(jr>8)&(jr<70)&(np.abs(X-400)<230)];md=s.K&(((Y>585)&(Y<655)&(np.abs(X-400)<150)));kl=f[md]
        np.random.seed(1);cr=kmeans2(rb,4,minit='++',seed=1)[0];ck=kmeans2(kl,3,minit='++',seed=1)[0];cr=cr[[np.linalg.norm(ck-c,axis=1).min()>22 for c in cr]]
        dr=np.min([np.linalg.norm(f-c,axis=-1) for c in cr],0);dk=np.min([np.linalg.norm(f-c,axis=-1) for c in ck],0);return (dr<dk*.95)&s.K
    def lengkung(s,p,telinga=True):                                       # titik model → titik yang sudah mengikuti gambar (belum diangkat)
        p=np.asarray(p,float);o=p.copy();x,y,z=np.abs(p[:,0]),p[:,1],p[:,2];w=np.maximum(sm(.655,.70,y),sm(.01,.045,z)*sm(.646,.658,y))*(x<.2)
        cy=np.clip(y,s.dagu_m-.03,1.1);t_=sm(.020,.034,x);ny=s.fy(cy)*(1-t_)+s.fp(cy)*t_;hw=np.interp(ny,s.yb,s.mw);r=np.interp(ny,s.yb,s.rs);xx=np.minimum(x,hw);k=1+(r-1)*sm(.45,.95,xx/hw);nx=xx*k+(x-xx)
        hd=np.exp(-(x/.024)**4)*np.exp(-((y-.783)/.020)**4)*sm(.10,.115,z);nx=nx*(1+.24*hd);nz=z*(1+(np.clip(r,.85,1.05)-1)*.35)
        if telinga:
            e=sm(.108,.116,x)*(y>.745)*(y<.875) if s.cara==1 else sm(.108,.116,x)*(y>.745)*(1-sm(.829,.846,y))*sm(-.064,-.050,z);ex=e;ty=YM-(s.telinga[0]-520)*SK;tl=s.telinga[1]*SK*1.09;ew=np.interp(ty,s.yb,s.tg);ox=np.maximum(0,x-.112);nx=nx*(1-ex)+(np.interp(ny,s.yb,s.tg)*.0+ew-.004+ox*np.clip((tl-ew+.004)/.040,.6,1.6))*ex;ny=ny*(1-e)+(ty+(y-.807)*.95)*e
        o[:,0]=np.sign(p[:,0])*(x+(nx-x)*w);o[:,1]=y+(ny-y)*w;o[:,2]=z+(nz-z)*w;return o,w
    def masukkan(s,w0,P2,lo,h,n,P,k=None,F=None):                                       # batok di bawah rambut dimundurkan sedikit supaya tidak menyembul
        from mulus import _telinga
        n=P2-[0,0,-.018];n[:,1]=np.maximum(P2[:,1]-.86,0);n/=np.linalg.norm(n,axis=1)[:,None]+1e-9                 # arah keluar dari sumbu kepala: mulus, tidak terlipat di pangkal telinga
        d=nd.map_coordinates(s.Vh,((P2-lo)/h).T,order=1,cval=.03);te=_telinga(P,.004);b=(P[:,1]>.68)*(np.abs(P[:,0])<.2)*sm(.001,.012,cKDTree(P[te]).query(P,distance_upper_bound=.05)[0].clip(0,.05));ha=bool(getattr(s.sp,'cepakHalus',False));g=(.0018 if ha else .0055)*sm(.0012,.0032,-d)*b;t=w0-s.lengkung(P2)[0]
        for _ in range(3): e=nd.map_coordinates(s.Vh,((P2+t-n*g[:,None]-lo)/h).T,order=1,cval=.03);g=np.minimum(g+np.clip(e+(.0010 if ha else .0040),0,.012)*sm(.0008,.0022,-d)*b,.022)      # yang masih menyembul didorong lagi sampai benar-benar di bawah rambut
        if k is not None:                                                  # besar dorongan diratakan ke titik tetangga
            from scipy.sparse import coo_matrix
            m=k.max()+1;c=np.maximum(np.bincount(k,minlength=m),1);a=np.bincount(k,g,m)/c;e=np.concatenate([k[F[:,[0,1]]],k[F[:,[1,2]]],k[F[:,[2,0]]]]);A=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(m,m)).tocsr();q=np.maximum(np.asarray(A.sum(1)).ravel(),1);mx=a.copy()
            for _ in range(8): a=np.maximum((A@a)/q,mx*.6)
            g=a[k]*(np.abs(P[:,0])<.2)*~te
        return w0-n*g[:,None]
    def kubah(s,o,z0):                                                    # kepala gundul: puncaknya dibulatkan persis siluet gambar
        H=(o[:,1]>.85)&(np.abs(o[:,0])<.2);j=np.abs(o[:,1]-.862)<.012;zf,zb=z0[j].max(),z0[j].min();zc=(zf+zb)/2;yt=YM-(np.where(s.K[:,380:420].any(1))[0][0]-520)*SK-.85;W=np.abs(o[j&(np.abs(o[:,0])<.125)][:,0]).max();v=o-[0,.85,zc];n=((np.abs(v)/[W,yt,(zf-zb)/2])**2.1).sum(1)**(1/2.1);w=(sm(.852,.890,o[:,1])*H)[:,None];o=o*(1-w)+([0,.85,zc]+v/np.maximum(n,1e-6)[:,None])*w
        ax,y=np.abs(o[:,0]),o[:,1];d=o-[0,0,zc];r=np.hypot(d[:,0],d[:,2]);t=np.degrees(np.arctan2(d[:,0],d[:,2]))%360;m=(y>.80)&(y<1.)&(ax<.2)&(r>.02)&~((ax>.110)&(y<.864)&(o[:,2]>-.070)&(o[:,2]<.045))     # sudut di atas telinga dilandaikan: jari-jari keliling batok diratakan
        i=((y[m]-.80)/.005).astype(int);j=(t[m]/5).astype(int)%72;c=np.zeros((40,72));q=c.copy();np.add.at(c,(i,j),1);np.add.at(q,(i,j),r[m]/np.maximum(1-(np.maximum(y[m]-.85,0)/yt)**2.1,.05)**(1/2.1));k=nd.distance_transform_edt(np.tile(c,3)==0,sampling=(1,1),return_distances=False,return_indices=True);R=np.tile(q/np.maximum(c,1),3)[k[0],k[1]]
        G=nd.gaussian_filter(R,(6.,2.5),mode='nearest');e=nd.map_coordinates(G/nd.gaussian_filter(R,(.6,.6),mode='nearest'),[(y-.80)/.005-.5,t/5-.5+72],order=1,mode='nearest');w=sm(.820,.858,y)*(1-sm(.915,.955,y))*(1-sm(-.005,.040,o[:,2]))*(ax<.2)*(1-((ax>.110)&(y<.864)&(o[:,2]>-.070)));e=1+(np.clip(e,.88,1.06)-1)*w
        o[:,0]*=e;o[:,2]=zc+(o[:,2]-zc)*e;return o
    def naik(s,p,w): o=p.copy();o[:,1]+=s.angkat*w;return o
    def px(s,p): x=p[:,0]*(1-.043*sm(.05,.105,np.abs(p[:,0])));return np.stack([520-(p[:,1]-YM)/SK,400+x/SK])
    def ambil(s,m,p,isi=0.,order=1): return nd.map_coordinates(m,s.px(p),order=order,mode='nearest' if isi is None else 'constant',cval=0. if isi is None else isi)
    def gelapnya(s):                                                      # 0 kulit … 1 bulu; mata, alis, mulut dikosongkan
        lk=s.kulit.mean();ld=min(60,np.percentile(s.L[s.R],30));d=sm(.17,.80,(lk-s.L)/(lk-ld));Y,X=np.mgrid[0:s.H,0:s.W]
        for cx in(293,507): d[np.hypot(X-cx,Y-520)<76]=0
        ko=np.zeros_like(s.K)
        for k in s.alis:
            for (a,t,b),(a2,t2,b2) in zip(k,k[1:]): ko[min(t,t2)-7:max(b,b2)+8,a-7:a2+8]=1
        ko&=~s.R;y0,y1,x0,x1=s.mulut;cy=(y0+y1)/2;ko|=(np.abs(X-(x0+x1)/2)<(x1-x0)/2+20)&(Y>y0-14)&(Y<y1+15);ko|=(np.abs(X-400)<75)&(Y>560)&(Y<y0-48)       # hidung
        ko|=(Y>y1)&(Y<y1+42)&(np.abs(X-400)<50)&(s.A[...,0]-s.A[...,2]>58);d[ko]=0;d[nd.binary_erosion(s.K,iterations=6)==0]=0;return nd.gaussian_filter(d,.7)
    def lapisan(s,G,jd,penuh,z0=.004):                                    # bidang jarak rambut: siluet dan garis depannya persis gambar, belakangnya mengikuti batok
        if s.sp is not None: return s.sp.bentuk(G,s.lengkung(G,False)[0],jd),None
        p,_=s.lengkung(G,False);di=s.ambil(s.dalam,p,-.05)+.0028;z=G[:,2];y=p[:,1];f=sm(-.035,.012,z)
        hp=nd.gaussian_filter(s.L,2)-nd.gaussian_filter(s.L,16);hp=np.where(s.R,hp,0);rl=np.clip(nd.map_coordinates(hp,s.sisi(p),order=1,cval=0.)*.00030,-.006,.006)*sm(0,.010,di)
        d0=np.maximum(di,0);tb=s.tebal*np.minimum(np.sqrt(d0*.022),.019+.016*sm(.90,.96,y));fk=sm(.875,.925,y);lb=sm(.001,.010,s.lebih(y))*(y>.80)*(s.cara>1);fk=np.maximum(fk,lb);tb=tb if penuh else tb*fk-.004*(1-fk);rl=rl if penuh else rl*fk;tb=np.where(di>0,tb,di*.8)
        al=.0014*np.cos(np.degrees(np.arctan2(G[:,0],-z))*.32)*sm(.90,.94,y);bl=(.017*sm(.735,.775,G[:,1])+.008*sm(.84,.92,G[:,1])-.004+al) if penuh else(.024*sm(.862,.915,G[:,1])-.004+al if s.cara==1 else .022*sm(.868,.955,G[:,1])-.0032+al*.6-.005*(1-sm(.868,.886,G[:,1])))
        if s.cara>1 and not penuh: bl=np.maximum(bl,lb*.014*sm(-.075,-.01,z)-.0075+.0035*sm(.868,.886,G[:,1]))
        kul=jd-(tb*f+bl*(1-f))-rl*f
        if s.panjang: kul=kul+.05*(1-sm(.775,.800,y))*sm(-.045,-.025,z);rl=rl*sm(-.055,-.030,z)
        dp=(1-sm(.835,.895,y))*(s.panjang is not None and not s.depanKuping);tz=np.minimum(np.sqrt(d0*.13),.078-.040*dp)*(np.sqrt(np.clip((G[:,1]-.664)/.03,0,1)) if s.panjang else 1.);pu=np.abs(z-(z0-.10*np.maximum(0,.93-y)*(1-dp)-.055*dp))-tz-rl;pu=np.where((di>0)&((y>.90)|penuh|(lb>.4)),pu,9)
        h_=np.clip(.5+.5*(kul-pu)/.012,0,1);S=kul*(1-h_)+pu*h_-.012*h_*(1-h_);S=np.maximum(S,np.where(z>-.02,-di-.03*(1-sm(-.02,.004,z)),-9))
        if s.bl is not None and not s.bl.botak: return s.lapisBelakang(S,G,p,jd,di),di
        if s.panjang:                                                     # lembar rambut di belakang kuping, lalu tirai rambut di belakang leher sampai setinggi s.panjang
            
            if not hasattr(s,'s2'): k=np.pad(s.K,40);k=nd.binary_fill_holes(nd.binary_closing(k,iterations=22))[40:-40,40:-40];s.s2=(nd.distance_transform_edt(k)-nd.distance_transform_edt(~k))*SK
            d2=s.ambil(s.s2,p,-.05);lb2=np.maximum(np.abs(z+.058)-np.minimum(np.sqrt(np.maximum(d2,0)*.16),.036),.0025-d2);lb2=np.maximum(lb2,(s.panjang+.012-y)*.8);h_=np.clip(.5+.5*(S-lb2)/.016,0,1);S=S*(1-h_)+lb2*h_-.016*h_*(1-h_);a=np.arctan2(G[:,0],-(z+.02));u=np.cos(a*s.lajur);yy=G[:,1];sm_=sm(s.panjang,.80,yy);q=np.sqrt((G[:,0]/(.108+.020*sm_))**2+((z+.030)/(.088+.018*sm_))**2);ti=(q-1)*.092-.0042*u;ti=np.maximum(ti,s.panjang+.010*(1-u)+.010*np.sin(a*3.1)**2-yy);ti=np.maximum(ti,yy-.83);ti=np.maximum(ti,z+.012+.02*sm(.72,.70,yy));h_=np.clip(.5+.5*(S-ti)/.022,0,1);S=S*(1-h_)+ti*h_-.022*h_*(1-h_)
        return S,di
    def lapisBelakang(s,S,G,p,jd,di):                                      # belakang kepala dari gambar belakang: tebal, batas cukur, helai, dan rambut yang menggantung
        b=s.bl;z=G[:,2];y=G[:,1];q=b.sisi(s.px(p),z);f=sm(-.055,-.005,z);dv=b.ambil(b.dV,q);vr=np.sqrt(np.clip(dv/.016,0,1));d0=np.maximum(b.ambil(np.maximum(b.g[2],0),s.px(p))*SK,0)
        tb=s.tebal*np.minimum(np.sqrt(d0*.022),.017+.012*sm(.90,.96,y));tb=np.maximum(tb,np.minimum(s.lebih(p[:,1]),.03)*sm(-.13,-.03,z));rl=np.clip(b.ambil(b.rf,q)*.050,-.0060,.0050)*np.clip(b.Et/.05,.0,1)*np.clip(s.tebal*1.4-.4,0,1)
        kul=jd-((tb+rl)*vr-.006*(1-vr)-.3*np.maximum(0,-dv));pu=S;S=pu*f+np.maximum(kul,np.where(dv<0,-dv,-9))*(1-f)
        dp=(1-sm(.835,.895,y))*(b.panjang is not None and not s.depanKuping)*.048;lu=np.abs(z+.012+dp)-np.sqrt(np.maximum(di,0)*.115)-rl*np.clip(di/.01,0,1);lu=np.maximum(lu,-di);lu=np.maximum(lu,np.maximum(z-.02+dp,np.where(dv<.004,.004-dv,-9)));k=.010;h_=np.clip(.5+.5*(S-lu)/k,0,1);S=S*(1-h_)+lu*h_-k*h_*(1-h_)*(z<.0)          # siluet samping/atas tetap persis gambar
        S=np.maximum(S,np.where(z<-.03,-b.ambil(b.g[2],s.px(p))*SK,-9))
        if b.panjang:                                                     # rambut jatuh: selubung yang turun dari batok, dipotong persis bentuk ujungnya di gambar
            yy=np.maximum(y,.800);e=np.sqrt((G[:,0]/.122)**2+((z+.022)/.112)**2);ti=(e-1)*.112-.010-rl*1.2+.10*np.maximum(0,.80-y)*(z<0)*.3;dr=b.ambil(b.dR,q,-.05);ti=np.maximum(ti,-(e-1)*.112-.030);r_=.006;t2=np.sqrt(np.maximum(ti+r_,0)**2+np.maximum(-dr+r_,0)**2)+np.minimum(np.maximum(ti+r_,-dr+r_),0)-r_;zc=z+.040+.030*(1-sm(.80,.835,y))*0;t2=np.maximum(t2,y-.835);r_=.014;t2=np.sqrt(np.maximum(t2+r_,0)**2+np.maximum(zc+r_,0)**2)+np.minimum(np.maximum(t2+r_,zc+r_),0)-r_;h_=np.clip(.5+.5*(S-t2)/.012,0,1);S=S*(1-h_)+t2*h_-.012*h_*(1-h_)
        if b.panjang: S=np.maximum(S,b.panjang-.014-y)
        if b.panjang and not s.gimbal: r_=.012;k_=-b.ambil(b.dR,s.px(p),-.05)-.12*(sm(.785,.815,y)+sm(-.005,.012,z));S=np.sqrt(np.maximum(S+r_,0)**2+np.maximum(k_+r_,0)**2)+np.minimum(np.maximum(S+r_,k_+r_),0)-r_         # ujung bawahnya membulat seperti gambar
        if s.gimbal or s.kepang:                                          # gimbal di samping: untai satu-satu, di belakang dan di depan telinga, ujungnya setinggi gambar
            ax=np.abs(G[:,0]);S=S+s.gimbal*.06*(1-sm(.845,.875,y))*sm(.084,.094,ax)*sm(-.116,-.098,z);m=np.flatnonzero((ax>.05)&(y<.93)&(z<.07));g=np.stack([p[m,0],p[m,1],z[m]],1);t=np.full(len(m),9.);yb=np.arange(.62,.95,.002);hw=nd.gaussian_filter1d(np.interp(520-(yb-YM)/SK,np.arange(b.H),b.K0.sum(1)/2*SK),6).clip(.122,.150)
            for sd in(-1,1):
                for j,a in enumerate([42,56,70,84,*([112,126] if s.depanKuping else [])] if s.gimbal else [44,58,72]):
                    c=np.sin(a*3.7+sd*1.9);an=np.radians(a);uj=b.panjang-.004+.014*c+(.045 if a>100 else 0);r=(.0118 if s.gimbal else .0080)*(1+.07*c)*(1+.13*np.sin(g[:,1]*2*np.pi/.0165+a))*np.sqrt(np.clip((g[:,1]-uj)/.012,0,1));R_=np.interp(g[:,1],yb,hw)-.011-.003*(j%2);d=np.hypot(g[:,0]-sd*np.sin(an)*R_*1.02,g[:,2]+.022+np.cos(an)*(R_*.90))-r;d=np.maximum(d,np.maximum(uj-g[:,1],g[:,1]-(.905 if s.gimbal else .80)));t=np.minimum(t,d)
            h_=np.clip(.5+.5*(S[m]-t)/.003,0,1);S[m]=S[m]*(1-h_)+t*h_-.003*h_*(1-h_)
        for x_,y_,rj,jn in b.tonjol:                                       # cepol / kuncir yang menonjol ke belakang
            a=np.stack([(x_-400)*SK,YM-(y_-520)*SK]);
            if jn=='sanggul': t=np.linalg.norm((G-[a[0],a[1],-.150])/[1,1,.95],axis=1)-.052-rl
            else: t=np.minimum(np.linalg.norm(G-[a[0],a[1],-.148],axis=1)-.020,9);u=np.clip((a[1]-y)/.105,0,1);t=np.minimum(t,np.maximum(np.sqrt((G[:,0]-a[0])**2+((z+.158+.012*np.sin(np.pi*u))*1.35)**2)-(.014+.026*np.sin(np.pi*np.clip(u*.72+.06,0,1)))-rl,np.maximum(y-a[1],a[1]-.105-y)))
            h_=np.clip(.5+.5*(S-t)/.006,0,1);S=S*(1-h_)+t*h_-.006*h_*(1-h_)
        return S
    def warnaRambut(s,p,z):                                               # warna tiap titik rambut: depan dari gambar depan, belakang dari gambar belakang, dibaurkan di samping
        if s.sp is not None: return s.sp.warnaRambut(p,z)
        b=s.bl;c=s.sisi(np.stack([p[:,0],p[:,1],z],1));d=np.stack([nd.map_coordinates(s.rmb[...,i],c,order=1,mode='nearest') for i in range(3)],1);w=(sm(-.045,-.005,z) if b.panjang else sm(-.060,.022,z))[:,None];c=d*w+b.warna(b.sisi(s.px(p),z))*(1-w)
        if s.gimbal or s.kepang: k=(sm(-.112,-.088,z)*(1-sm(.045,.070,z))*(1-sm(.885,.925,p[:,1]) if s.gimbal else 1-sm(.765,.785,p[:,1]))*sm(.080,.095,np.abs(p[:,0])))[:,None];y=520-(p[:,1]-YM)/SK;h=np.stack([np.interp(y,np.arange(b.H),b.baris[:,i]) for i in range(3)],1)*((1.06+.09*np.sin(p[:,1]*2*np.pi/.0165+z*90))*(1-.50*sm(.24,.46,np.abs((np.degrees(np.arctan2(np.abs(p[:,0]),-(z+.022)/.9))/14+.5)%1-.5))))[:,None];c=c*(1-k)+h*k
        return c
    def bakar(s,v0,p,F,n):                                                # peta rambut: 5 bidang (belakang, depan, dua sisi, atas) dalam satu petak n × n. Mengembalikan petak, letak titik, dan segitiga baru
        e=(v0[F].mean(1)-[0,.845,-.015])/[.127,.122,.127];a=np.abs(e)*[1.,1.,1.12];a[:,1]*=(e[:,1]>0);k=a.argmax(1);lab=np.where(k==2,np.where(e[:,2]<0,0,1),np.where(k==0,np.where(e[:,0]>0,2,3),4))
        if s.sp is not None and s.panjang and not s.gimbal:                # rambut panjang: permukaan yang menghadap depan tidak dipanggang dari samping (helainya melar jadi garis)
            nf=np.cross(v0[F[:,1]]-v0[F[:,0]],v0[F[:,2]]-v0[F[:,0]]);nf/=np.linalg.norm(nf,axis=1)[:,None]+1e-12;nf*=np.sign((nf*e).sum()) or 1;sk_=np.stack([-nf[:,2],nf[:,2],nf[:,0],-nf[:,0],nf[:,1]],1);lab=np.where(sk_[np.arange(len(F)),lab]<.45,sk_.argmax(1),lab)
        s_=n/1024*1024/.76;pj={0:(0,1,(.200,1.055),(.008,.012)),2:(2,1,(.175,1.055),(.413,.012)),3:(2,1,(.175,1.055),(.583,.012)),1:(0,1,(.200,1.055),(.008,.425)),4:(0,2,(.200,.140),(.413,.425))}
        T=np.zeros((n,n,3));ada=np.zeros((n,n));V=[];FF=[];UV=[];asal=[];m=7;bs=np.array([[i/m,j/m,(m-i-j)/m] for i in range(m+1) for j in range(m+1-i)]);dasar=0
        for l,(ax,ay,(ox,oy),(lx,ly)) in pj.items():
            f=F[lab==l]
            if not len(f): continue
            w_,iv=np.unique(f,return_inverse=True);u=lambda q:np.stack([(q[:,ax]+ox)/.76*.72+lx,(oy-q[:,ay])/.76*.72+ly],1)
            V.append(w_);FF.append(iv.reshape(-1,3)+dasar);dasar+=len(w_);UV.append(u(v0[w_]));P0=(bs@v0[f]).reshape(-1,3);P1=(bs@p[f]).reshape(-1,3);c=np.round(u(P0)*n-.5).astype(int);c=c.clip(0,n-1);i=c[:,1]*n+c[:,0];K=s.warnaRambut(P1,P0[:,2])
            if s.gimbal: dl=(P0@np.array({0:[0,0,-1.],1:[0,0,1.],2:[1.,0,0],3:[-1.,0,0],4:[0,1.,0]}[l]));mx=np.full(n*n,-9.);np.maximum.at(mx,i,dl);mx=nd.maximum_filter(mx.reshape(n,n),3).ravel();lu=dl>mx[i]-.010;i=i[lu];K=K[lu]          # untai yang saling menutupi: hanya lapisan terluar yang memberi warna
            t_=np.stack([np.bincount(i,K[:,j],n*n) for j in range(3)],1).reshape(n,n,3);b_=np.bincount(i,minlength=n*n).reshape(n,n);T+=t_;ada+=b_
        T=T/np.maximum(ada,1)[...,None];i=nd.distance_transform_edt(ada==0,return_distances=False,return_indices=True);return T[i[0],i[1]],np.concatenate(UV),np.concatenate(FF),np.concatenate(V)
    def pelat(s,n):                                                       # dua gambar tempelan n × n: muka (mata, alis, mulut dihapus) dan rambut
        Y,X=np.mgrid[0:s.H,0:s.W];ko=np.zeros_like(s.K)
        for cx in(293,507): ko|=np.hypot(X-cx,Y-520)<70
        for k in s.alis:
            for (a,t,b),(a2,t2,b2) in zip(k,k[1:]): ko[min(t,t2)-(9 if s.cara==1 else 15):max(b,b2)+11,max(0,a-10):a2+11]=1
        ko&=~s.R;y0,y1,x0,x1=s.mulut;ko|=(np.abs(X-(x0+x1)/2)/((x1-x0)/2+38))**4+(np.abs(Y-(y0+y1)/2+4)/((y1-y0)/2+18))**4<1
        A=s.A.copy();i=nd.distance_transform_edt(ko,return_distances=False,return_indices=True);B=A[i[0],i[1]]
        for sg in(24,12,6,3): B=np.where(ko[...,None],np.stack([nd.gaussian_filter(B[...,c],sg) for c in range(3)],-1),A)
        m=nd.gaussian_filter(nd.binary_dilation(ko,iterations=4).astype(float),3)[...,None];F=B.copy()
        for sg in(16,8): F=np.where(nd.binary_dilation(ko,iterations=8)[...,None],np.stack([nd.gaussian_filter(F[...,c],sg) for c in range(3)],-1),B)
        B=B*(1-m)+F*m;dl=nd.binary_erosion(s.K,iterations=7)
        if s.panjang: dl&=~(nd.binary_dilation(s.R,iterations=9)&(Y>470))                                  # helai samping tidak tercetak di rahang
        i=nd.distance_transform_edt(~dl,return_distances=False,return_indices=True);B=B[i[0],i[1]]
        pt=None
        if s.brewokPutih: m0,m1,m2,m3=s.mulut;pt=nd.gaussian_filter((((Y>m0-10)|(np.abs(X-400)>130)&(Y>590))&~((Y>m0-22)&(Y<m1+26)&(X>m2-24)&(X<m3+24))).astype(float),5)          # opsi 'brewokPutih': gigi dan bibir tidak ikut
        if s.botak and s.sp is not None:
            from mulus import polos
            B=polos(B,s.kulit,s.rambut if s.rambut.mean()<.6*s.kulit.mean() else s.kulit*.25,s.rata,(1-np.exp(-(((X-400)/66.)**4+((Y-628)/60.)**4)))*sm(470,540,Y),None,pt)
        if s.botak: s.muka=B;s.rmb=B;return [np.asarray(Image.fromarray(v.clip(0,255).astype('u1')).resize((n,n),Image.LANCZOS)).astype(float) for v in(B,B)]
        r=nd.binary_erosion(s.R&s.K,iterations=9 if s.cara==1 else 6)&(s.cara>1)&s.aksen|nd.binary_erosion(s.R&s.K,iterations=9 if s.cara==1 else 6)&(s.A[...,0]-s.A[...,2]<np.median((s.A[...,0]-s.A[...,2])[s.R])+13)
        if s.sp is not None and s.panjang and s.rambut.mean()<.5*s.kulit.mean(): La=s.A.mean(2);Yb=np.arange(len(La))[:,None];r&=~nd.binary_dilation(((La>.60*s.kulit.mean())|(s.A[...,2]>.82*s.A[...,0])&(La>.32*s.kulit.mean()))&(Yb>455),iterations=5)          # telinga dan anting tidak ikut jadi warna rambut
        i=nd.distance_transform_edt(~r,return_distances=False,return_indices=True);C=s.A[i[0],i[1]];hl=np.stack([nd.gaussian_filter(C[...,c],3) for c in range(3)],-1);dt=nd.gaussian_filter(sm(0,45,nd.distance_transform_edt(~r)),4)[...,None];C=np.where(r[...,None],C,hl*(1-.75*dt)+(s.fade if s.cara>1 and s.aksen and not s.panjang else s.rambut)*.75*dt)
        if s.sp is not None:                                              # rambut depan dihapus dari cat kulit; garis rambutnya dari bentuk rambutnya
            from samping import isiHalus
            from mulus import polos,bukanBayangan,tanpaBrewok
            i=nd.distance_transform_edt(~(nd.binary_erosion(s.K,iterations=20 if s.adaBrewok in('penuh','kambing') else 18)|(Y<700)),return_distances=False,return_indices=True);B=isiHalus(B[i[0],i[1]],nd.binary_dilation(s.R,iterations=8)&(Y<470));
            if s.gimbal:                                                  # untai yang turun melewati mata tidak ikut tercetak di kulit; isinya hanya dari kulit, bukan dari mata
                un=nd.binary_dilation(s.R&(Y>380),iterations=15)&(Y>=440)&(Y<660)&(np.abs(X-400)>95);kl_=(np.linalg.norm(B-s.kulit*(B.mean(2)/s.kulit.mean())[...,None],axis=2)<.16*s.kulit.mean())&(B.mean(2)>.72*s.kulit.mean())&(B.mean(2)<1.25*s.kulit.mean())
                un|=nd.binary_dilation(un,iterations=22)&~kl_&(np.abs(X-400)>95)&(Y<660);B=isiHalus(B,un,nd.binary_erosion(kl_,iterations=5))
            bl_=(1-np.exp(-(((X-400)/66.)**4+((Y-628-s.hidungTurun)/60.)**4)))*(1-(1-sm(150,185,np.abs(X-400)))*(1-sm(455,490,Y)))*(1 if s.adaBrewok else 1-sm(s.dagu-4,s.dagu+12,Y));k_=sm(s.dagu-110,s.dagu-70,Y);bl_=bl_*(1-k_+k_*(1 if s.adaBrewok in('penuh','kambing') else bukanBayangan(B,s.kulit,s.rambut if s.adaBrewok else None)));bl_=bl_*(1-sm(108,128,np.abs(X-400))*sm(680,712,Y)) if s.adaBrewok=='janggutKecil' else bl_;bl_=bl_ if s.adaBrewok else bl_*tanpaBrewok(B,s.kulit,600)
            if getattr(s,'keriput',False): from samping import tanpaKeriput;bl_=bl_*tanpaKeriput(B,s.kulit,Y>540)
            B=polos(B,s.kulit,s.rambut,s.rata,bl_,sm(150,185,np.abs(X-400))*(1-sm(500,560,Y)),pt)
        if getattr(s,'bintik',False): from mulus import bintik;B=bintik(B,s.A,s.K)
        if (s.tambal or {}).get('nodaDepan'): t=nd.gaussian_filter(tambal(np.zeros(s.K.shape,bool),s.tambal,'nodaDepan',np.ones(s.K.shape,bool)).astype(float),6)[...,None];B=B*(1-t)+s.rata*t          # opsi: kerutan yang tertinggal jadi goresan disapu warna kulit (satuan gambar depan)
        if getattr(s,'kerut',0) and s.sp is not None:                     # dahi, sudut mata, dan lipatan pipi; alis, mata, hidung, mulut, dan rambut tidak ikut
            from mulus import kerut;m0,m1,m2,m3=s.mulut;kr=nd.binary_erosion(s.K,iterations=10)&~nd.binary_dilation(s.R,iterations=16)&(Y<s.dagu-60)&~((np.abs(np.abs(X-400)-112)<92)&(Y>s.alisAtas-6)&(Y<475))&~((np.abs(X-400)<92)&(Y>470)&(Y<m0-8))&~((Y>m0-26)&(Y<m1+26)&(X>m2-26)&(X<m3+26))
            for cx in(293,507): kr&=np.hypot(X-cx,(Y-520))>80
            kr&=np.abs(X-400)<205
            B=kerut(B,s.A,kr.astype(float),s.kerut)
        ks_=s.adaBrewok not in(None,False,'janggutKecil')
        if s.adaBrewok=='janggutKecil': ks_=(B.mean(2)[(Y>s.mulut[0]-45)&(Y<s.mulut[0]-30)&(np.abs(X-400)<80)]<.80*np.mean(s.rata)).mean()>.04          # ada kumis di gambar
        sm_=s.sudutMulut or (0 if ks_ else 72);sb_=0 if s.sudutMulut else 8
        if sm_ and s.sp is not None: y0,y1,x0,x1=s.mulut;e=(np.abs(X-(x0+x1)/2)/((x1-x0)/2+sm_))**4+(np.abs(Y-(y0+y1)/2+6+sb_)/((y1-y0)/2+22+sb_))**4;t=nd.gaussian_filter((e<1).astype(float),3)[...,None];B=B*(1-t)+s.rata*t          # ujung garis senyum di gambar tidak tertinggal jadi titik (bawaan untuk yang tanpa kumis)
        q=s.A[r][:,1]/(s.A[r][:,0]+1) if r.any() else np.array([9.]);C[...,1]=np.minimum(C[...,1],C[...,0]*max(np.median(q)*1.04,np.percentile(q,90)))                 # pantulan layar hijau
        s.muka=B;s.rmb=C;return [np.asarray(Image.fromarray(v.clip(0,255).astype('u1')).resize((n,n),Image.LANCZOS)).astype(float) for v in(B,C)]
    def tepi(s,p):                                                        # warna di tepi muka tiap tinggi (fade, cambang), untuk samping dan belakang kepala
        if not hasattr(s,'_te'):
            v=np.arange(s.H);hw=np.interp(YM-(v-520)*SK,s.yb,s.tg)/1.045/SK-9;t=0
            for d in(-1,1):
                for g in(0,5,10): t=t+np.stack([nd.map_coordinates(s.muka[...,i],[v,400+d*(hw-g)],order=1,mode='nearest') for i in range(3)],1)/6
            s._te=nd.gaussian_filter1d(t,9,axis=0)
        k=520-(p[:,1]-YM)/SK;return np.stack([np.interp(k,np.arange(s.H),s._te[:,i]) for i in range(3)],1)
    def uv(s,p,petak): c=s.sisi(p) if petak==2 else s.px(p);return np.stack([(petak+np.clip(c[1]/s.W,.003,.997))/3,np.clip(c[0]/s.H,.003,.997)],1)
    def uvBelakang(s,p):                                                  # sudut keliling kepala × tinggi → petak helai belakang
        a=np.arctan2(p[:,0],-(p[:,2]+.02));kol=400+np.clip(a/2.1,-1,1)*142;bar=655+np.clip((.985-p[:,1])/.33,0,1)*330;return np.stack([(2+kol/s.W)/3,bar/s.H],1),a
    def helai(s,R_,gaya,sb):                                              # helai belakang searah lajur bentuknya, digambar ke R_; sb = (sudut, tinggi baris 0..1, uv depan) titik sambungan
        n=len(R_);q=s.A[s.R];l=q.mean(1);tua,mid,mda=[np.median(q[np.abs(l-np.percentile(l,k))<6],0) for k in(8,42,82)];r0,r1,k0,k1=[int(round(v)) for v in(640/s.H*n,1000/s.H*n,250/s.W*n,551/s.W*n)];Y,X=np.mgrid[r0:r1,k0:k1];Y=Y/n*s.H;X=X/n*s.W;a=(X-400)/142*2.1;t=Y-655.;rng=np.random.default_rng(3);d=nd.gaussian_filter(rng.random(a.shape),(30,1.2));d=(d-d.mean())/d.std()
        if gaya in('gimbalPanjang','cornrow'): f=a*s.lajur;u=(1+np.cos(f))/2;v=u**.45*(.82+.18*np.cos(t*2*np.pi/19+2.2*np.sin(f)))
        else: f=(a+.05*np.sin(t/34+a*2)*(s.panjang is not None))*s.lajur;v=.45*((1+np.cos(f))/2)**.7+.22*(1+np.cos(f*3+1))/2+.10*d+.20
        v=np.clip(v,0,1)[...,None];w=np.where(v<.5,tua+(mid-tua)*v*2,mid+(mda-mid)*(v*2-1)*.8)
        if gaya=='cornrow': k=((1-u)**9*.55*(1-sm(120,200,t)))[...,None];w=w*(1-k)+s.kulit*.85*k
        b=sm(.85,1.62,np.abs(a))[...,None];ed=np.zeros_like(w);sa,br,uv=sb;W_=nd.map_coordinates;cl=np.stack([W_(R_[...,i],[uv[:,1]*n,(uv[:,0]*3-2)*n],order=1,mode='nearest') for i in range(3)],1);g=np.arange(0,1.001,.02);cl=np.where((np.linalg.norm(cl-s.rambut,axis=1)>75+45*(s.cara==3))[:,None],s.rambut,cl)          # cincin/anting tidak ikut melar
        for sd in(-1,1):
            m=sa*sd>0;z=np.exp(-((g[:,None]-br[m][None])/.022)**2)+1e-9;kl=z@cl[m]/z.sum(1)[:,None];h=np.stack([np.interp((Y[:,0]-655)/330,g,kl[:,i]) for i in range(3)],1)[:,None];ed=np.where((a*sd>0)[...,None],h,ed)
        R_[r0:r1,k0:k1]=w*(1-b)+(ed+(w-w.mean((0,1)))*.22)*b
    def sisi(s,p):                                                        # letak di gambar; samping dan puncak kepala melipat ke dalam gambar supaya helainya tidak melar
        c=s.px(p)
        if s.cara==1: return c
        if not hasattr(s,'_gr'): e=nd.gaussian_filter(np.maximum(s.sil,-.02)/SK,8);gy,gx=np.gradient(e);l=np.hypot(gx,gy)+1e-6;s._gr=(gy/l,gx/l)
        at=[nd.map_coordinates(q,c,order=1,mode='nearest') for q in(*s._gr,s.sil/SK)];w=(1-sm(15,95,at[2]))*np.clip(1-np.abs(p[:,2]+.018)/.062,0,1)*85*(1-sm(500,580,c[0]));return np.stack([c[0]+at[0]*w,c[1]+at[1]*w])
    def data(s,mu):                                                       # ukuran muka hidup: mata, bola mata, mulut
        o=[];pu=[];Y,X=np.mgrid[0:s.H,0:s.W]
        for cx in(293,507):
            for bt in(110,90,72,56,40):                                    # kulit gelap ikut terbaca bola mata: ambangnya diturunkan sampai ukurannya masuk akal
                g=(np.hypot(X-cx,Y-520)<50)&(s.L<bt);l,n=nd.label(nd.binary_opening(g,iterations=3));g=nd.binary_fill_holes(l==np.bincount(l.ravel())[1:].argmax()+1);yy,xx=np.where(g)
                if xx.max()-xx.min()+yy.max()-yy.min()<144: break
            pu.append([round(500+((xx.min()+xx.max())/2-400)*2,1),round(332+((yy.min()+yy.max())/2-520)*2,1),round((xx.max()-xx.min()+yy.max()-yy.min())/2+2,1)]);o.append([500+(cx-400)*2,332,118])
        y0,y1,x0,x1=s.mulut;c=lambda v:332+(v-520)*2;a,b=c(y0)-4,c(y1)+5;mu['mata']=o;mu['pupil']=pu;mu['geser']=round((a+b)/2-712,1);mu['tengah']=round(500+((x0+x1)/2-400)*2,1);mu['grin']=dict(w=x1-x0+42,s=a-13,a=a,b=b-5,lid=.05,lb=0,g=1);mu['grin']={k:round(float(v),2) for k,v in mu['grin'].items()}
    def kolAlis(s,grin):                                                  # ke satuan peta muka, dan dikurangi geseran ekspresi grin supaya saat tersenyum persis gambar
        o=[]
        for i,k in enumerate(s.alis):
            K=np.array([(501+(a-400)*2,332+(t-520)*2,332+(b-520)*2) for a,t,b in k],float);e=(K[:,0]-K[0,0])/(K[-1,0]-K[0,0]);u=e if i else 1-e;q=grin[0]*(1-u)*(1-2*u)+grin[1]*4*u*(1-u)+grin[2]*u*(2*u-1);K[:,1]=nd.gaussian_filter1d(K[:,1],.6)+q;K[:,2]=nd.gaussian_filter1d(K[:,2],.6)+q;o.append(K.round(1).tolist())
        return o
