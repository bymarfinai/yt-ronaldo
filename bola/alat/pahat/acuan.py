# Tokoh yang mukanya disamakan dengan gambar kiriman user (bola/alat/acuan/<id>.png dari ambil-acuan.py). Dipakai racik.py.
# Dari gambar diambil: kontur kepala dan rahang, letak mulut, hidung, telinga, bentuk alis, brewok, tahi lalat, garis rambut, siluet dan helai rambut.
# Ukuran gambar: 1 px = 0,0004 satuan model; tengah mata (400,520) = (0; 0,8136).
import os,numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.interpolate import PchipInterpolator as Pc
SK=.0004;YM=.8136
sm=lambda a,b_,x:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(x,float)-a)/(b_-a),0,1))
class Acuan:
    def __init__(s,f,P,rahang_model):
        a=np.asarray(Image.open(f)).astype(float);s.A=a[...,:3];s.K=nd.binary_opening(a[...,3]>127,iterations=2);s.L=nd.gaussian_filter(s.A.mean(2),.8);H,W=s.K.shape;s.H,s.W=H,W;Y,X=np.mgrid[0:H,0:W]
        pip=s.A[600:640,[*range(255,300),*range(500,545)]].reshape(-1,3);s.kulit=np.median(pip[pip.mean(1)>np.percentile(pip.mean(1),50)],0);lk=s.kulit.mean()
        # rambut = gumpal gelap yang tersambung ke puncak kepala
        gel=(s.L<lk*.60)&s.K;gel=nd.binary_opening(gel,iterations=3);gel[640:]&=(np.abs(X[640:]-400)>150);al=(Y>395)&(Y<475)&(np.abs(X-400)>28)&(np.abs(X-400)<222)
        lb,n=nd.label(gel&~(al&(np.abs(X-400)<150)));uk=np.bincount(lb[:330][lb[:330]>0],minlength=n+1);i=uk.argmax();s.R=nd.binary_closing(lb==i,iterations=7)&s.K;s.R[:250]|=nd.binary_fill_holes(s.R)[:250];s.rambut=np.median(s.A[s.R],0)
        s.dalam=(nd.distance_transform_edt(s.R)-nd.distance_transform_edt(~s.R))*SK;s.sil=(nd.distance_transform_edt(s.K)-nd.distance_transform_edt(~s.K))*SK
        # alis: tepi atas/bawah tiap lajur
        gl=(s.L<lk*.52)&~nd.binary_dilation(s.R,iterations=2);s.alis=[]
        for sd in(-1,1):
            z=gl&al&((X-400)*sd>0);l2,m=nd.label(nd.binary_opening(z,iterations=2));j=np.bincount(l2.ravel(),minlength=2)[1:].argmax()+1;o=l2==j;xs=np.where(o.any(0))[0];kol=np.linspace(xs[0]+1,xs[-1]-1,16).round().astype(int);s.alis.append([(k,np.where(o[:,k])[0][0],np.where(o[:,k])[0][-1]+1) for k in kol]);
        s.warnaAlis=np.median(s.A[o],0)
        # mulut: gumpal gigi putih di bawah hidung
        g=(s.L>205)&(s.A.max(2)-s.A.min(2)<40)&(Y>650)&(Y<830)&(np.abs(X-400)<140);l3,m=nd.label(g);o=l3==(np.bincount(l3.ravel())[1:].argmax()+1);yy,xx=np.where(o);s.mulut=(yy.min(),yy.max(),xx.min(),xx.max())
        s.dagu=np.where(s.K[:,370:430].any(1))[0][-1]-9
        # setengah lebar tiap baris; telinga dan leher dibuang
        w=np.array([(np.where(r)[0][[0,-1]] if r.any() else (400,400)) for r in s.K]);s.kn=(w[:,1]-w[:,0])/2;kn=nd.gaussian_filter1d(s.kn,3);my=(s.mulut[0]+s.mulut[1])/2;a0=int(my)-10;d=np.gradient(kn);b0=a0+15
        while b0<s.dagu-25 and not(d[b0]>-.12 and b0>a0+45): b0+=1
        b0-=6;ys=np.arange(a0,b0);t=np.arange(b0,s.dagu+1);sl=min(-.05,d[b0-8:b0].mean());ek=kn[b0]*np.sqrt(np.clip(1-((t-b0)/(s.dagu-b0+1e-6))**2.4,0,1));s.jy=np.r_[ys,t];s.jw=np.r_[kn[ys],ek]
        at=[y for y in range(330,440)];s.atas=np.percentile(kn[330:420],40)
        te=np.arange(460,int(my));tw=s.kn[te];s.telinga=(te[tw>tw.max()-14].mean(),tw.max())
        # peta y: mata tetap, mulut dan dagu mengikuti gambar
        depan=(P[:,2]>.06)&(P[:,1]>.655)&(np.abs(P[:,0])<.03);dm=P[depan][:,1].min();ym=lambda v:YM-(v-520)*SK
        s.dagu_m=dm;mc=ym((s.mulut[0]+s.mulut[1])/2);dc=ym(s.dagu);hd=ym(s.mulut[0]-58);s.fp=Pc([dm-.03,dm,.7365,.786,.84,.90,1.,1.1],[dc-.03,dc,mc,.7855,.84,.90,1.,1.1]);s.fy=Pc([dm-.03,dm,.7365,.773,.791,.838,.90,1.,1.1],[dc-.03,dc,mc,hd,hd+.0165,.838,.90,1.,1.1])
        s.angkat=max(0,dm-dc)*.85+.002
        # skala lebar tiap tinggi: bandingkan dengan kontur model
        yb=np.linspace(dc+.002,.93,48);kep=(P[:,1]>.655)&~((np.abs(P[:,0])>.1125)&(P[:,1]>.75)&(P[:,1]<.872));Q=P[kep];qy=s.fp(Q[:,1]);mw=np.array([np.abs(Q[np.abs(qy-v)<.006][:,0]).max() if (np.abs(qy-v)<.006).any() else np.nan for v in yb]);ok=~np.isnan(mw);mw=np.interp(yb,yb[ok],mw[ok]);mw=nd.gaussian_filter1d(mw,1.2)
        yj=ym(s.jy)[::-1];jw=s.jw[::-1]*SK;tg=np.where(yb<yj[-1],np.interp(yb,yj,jw),np.nan);pip_=jw[-1];tp=np.clip(s.atas*SK,pip_*.98,pip_*1.12);tp=min(tp,.119);tg=np.where(np.isnan(tg),np.interp(yb,[yj[-1],.86,.93],[pip_,tp,tp]),tg);tg=tg*1.045;r=nd.gaussian_filter1d(np.clip(tg/mw,.70,1.18),1.);s.yb,s.rs,s.tg=yb,r,tg;s.mw=mw
    def lengkung(s,p,telinga=True):                                       # titik model → titik yang sudah mengikuti gambar (belum diangkat)
        p=np.asarray(p,float);o=p.copy();x,y,z=np.abs(p[:,0]),p[:,1],p[:,2];w=np.maximum(sm(.655,.70,y),sm(.01,.045,z)*sm(.646,.658,y))*(x<.2)
        cy=np.clip(y,s.dagu_m-.03,1.1);t_=sm(.020,.034,x);ny=s.fy(cy)*(1-t_)+s.fp(cy)*t_;hw=np.interp(ny,s.yb,s.mw);r=np.interp(ny,s.yb,s.rs);xx=np.minimum(x,hw);k=1+(r-1)*sm(.45,.95,xx/hw);nx=xx*k+(x-xx)
        hd=np.exp(-(x/.024)**4)*np.exp(-((y-.783)/.020)**4)*sm(.10,.115,z);nx=nx*(1+.24*hd);nz=z*(1+(np.clip(r,.85,1.05)-1)*.35)
        if telinga:
            e=sm(.108,.116,x)*(y>.745)*(y<.875);ty=YM-(s.telinga[0]-520)*SK;tl=s.telinga[1]*SK*1.09;ew=np.interp(ty,s.yb,s.tg);ox=np.maximum(0,x-.112);nx=nx*(1-e)+(np.interp(ny,s.yb,s.tg)*.0+ew-.004+ox*np.clip((tl-ew+.004)/.040,.6,1.6))*e;ny=ny*(1-e)+(ty+(y-.807)*.95)*e
        o[:,0]=np.sign(p[:,0])*(x+(nx-x)*w);o[:,1]=y+(ny-y)*w;o[:,2]=z+(nz-z)*w;return o,w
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
        p,_=s.lengkung(G,False);di=s.ambil(s.dalam,p,-.05)+.0028;z=G[:,2];y=p[:,1];f=sm(-.035,.012,z)
        hp=nd.gaussian_filter(s.L,2)-nd.gaussian_filter(s.L,16);hp=np.where(s.R,hp,0);rl=np.clip(s.ambil(hp,p,0.)*.00030,-.006,.006)*sm(0,.010,di)
        d0=np.maximum(di,0);tb=np.minimum(np.sqrt(d0*.022),.019+.016*sm(.90,.96,y));fk=sm(.875,.925,y);tb=tb if penuh else tb*fk-.004*(1-fk);rl=rl if penuh else rl*fk;tb=np.where(di>0,tb,di*.8)
        al=.0014*np.cos(np.degrees(np.arctan2(G[:,0],-z))*.32)*sm(.90,.94,y);bl=(.017*sm(.735,.775,G[:,1])+.008*sm(.84,.92,G[:,1])-.004+al) if penuh else(.024*sm(.862,.915,G[:,1])-.004+al)
        kul=jd-(tb*f+bl*(1-f))-rl*f;tz=np.minimum(np.sqrt(d0*.13),.078);pu=np.abs(z-(z0-.10*np.maximum(0,.93-y)))-tz-rl;pu=np.where((di>0)&((y>.90)|penuh),pu,9)
        h_=np.clip(.5+.5*(kul-pu)/.012,0,1);S=kul*(1-h_)+pu*h_-.012*h_*(1-h_);return np.maximum(S,np.where(z>-.02,-di-.03*(1-sm(-.02,.004,z)),-9)),di
    def pelat(s,n):                                                       # dua gambar tempelan n × n: muka (mata, alis, mulut dihapus) dan rambut
        Y,X=np.mgrid[0:s.H,0:s.W];ko=np.zeros_like(s.K)
        for cx in(293,507): ko|=np.hypot(X-cx,Y-520)<70
        for k in s.alis:
            for (a,t,b),(a2,t2,b2) in zip(k,k[1:]): ko[min(t,t2)-9:max(b,b2)+11,max(0,a-10):a2+11]=1
        ko&=~s.R;y0,y1,x0,x1=s.mulut;ko|=(np.abs(X-(x0+x1)/2)/((x1-x0)/2+38))**4+(np.abs(Y-(y0+y1)/2+4)/((y1-y0)/2+18))**4<1
        A=s.A.copy();i=nd.distance_transform_edt(ko,return_distances=False,return_indices=True);B=A[i[0],i[1]]
        for sg in(24,12,6,3): B=np.where(ko[...,None],np.stack([nd.gaussian_filter(B[...,c],sg) for c in range(3)],-1),A)
        m=nd.gaussian_filter(nd.binary_dilation(ko,iterations=4).astype(float),3)[...,None];F=B.copy()
        for sg in(16,8): F=np.where(nd.binary_dilation(ko,iterations=8)[...,None],np.stack([nd.gaussian_filter(F[...,c],sg) for c in range(3)],-1),B)
        B=B*(1-m)+F*m;dl=nd.binary_erosion(s.K,iterations=7);i=nd.distance_transform_edt(~dl,return_distances=False,return_indices=True);B=B[i[0],i[1]]
        r=nd.binary_erosion(s.R&s.K,iterations=9)&(s.A[...,0]-s.A[...,2]<np.median((s.A[...,0]-s.A[...,2])[s.R])+13);i=nd.distance_transform_edt(~r,return_distances=False,return_indices=True);C=s.A[i[0],i[1]];hl=np.stack([nd.gaussian_filter(C[...,c],3) for c in range(3)],-1);dt=nd.gaussian_filter(sm(0,45,nd.distance_transform_edt(~r)),4)[...,None];C=np.where(r[...,None],C,hl*(1-.75*dt)+s.rambut*.75*dt)
        s.muka=B;return [np.asarray(Image.fromarray(v.clip(0,255).astype('u1')).resize((n,n),Image.LANCZOS)).astype(float) for v in(B,C)]
    def tepi(s,p):                                                        # warna di tepi muka tiap tinggi (fade, cambang), untuk samping dan belakang kepala
        if not hasattr(s,'_te'):
            v=np.arange(s.H);hw=np.interp(YM-(v-520)*SK,s.yb,s.tg)/1.045/SK-9;t=0
            for d in(-1,1):
                for g in(0,5,10): t=t+np.stack([nd.map_coordinates(s.muka[...,i],[v,400+d*(hw-g)],order=1,mode='nearest') for i in range(3)],1)/6
            s._te=nd.gaussian_filter1d(t,9,axis=0)
        k=520-(p[:,1]-YM)/SK;return np.stack([np.interp(k,np.arange(s.H),s._te[:,i]) for i in range(3)],1)
    def uv(s,p,petak): c=s.px(p);return np.stack([(petak+np.clip(c[1]/s.W,.003,.997))/3,np.clip(c[0]/s.H,.003,.997)],1)
    def data(s,mu):                                                       # ukuran muka hidup: mata, bola mata, mulut
        o=[];pu=[];Y,X=np.mgrid[0:s.H,0:s.W]
        for cx in(293,507):
            g=(np.hypot(X-cx,Y-520)<50)&(s.L<110);l,n=nd.label(nd.binary_opening(g,iterations=3));g=nd.binary_fill_holes(l==np.bincount(l.ravel())[1:].argmax()+1);yy,xx=np.where(g);pu.append([round(500+((xx.min()+xx.max())/2-400)*2,1),round(332+((yy.min()+yy.max())/2-520)*2,1),round((xx.max()-xx.min()+yy.max()-yy.min())/2+2,1)]);o.append([500+(cx-400)*2,332,118])
        y0,y1,x0,x1=s.mulut;c=lambda v:332+(v-520)*2;a,b=c(y0)-4,c(y1)+5;mu['mata']=o;mu['pupil']=pu;mu['geser']=round((a+b)/2-712,1);mu['tengah']=round(500+((x0+x1)/2-400)*2,1);mu['grin']=dict(w=x1-x0+42,s=a-13,a=a,b=b-5,lid=.05,lb=0,g=1);mu['grin']={k:round(float(v),2) for k,v in mu['grin'].items()}
    def kolAlis(s,grin):                                                  # ke satuan peta muka, dan dikurangi geseran ekspresi grin supaya saat tersenyum persis gambar
        o=[]
        for i,k in enumerate(s.alis):
            K=np.array([(501+(a-400)*2,332+(t-520)*2,332+(b-520)*2) for a,t,b in k],float);e=(K[:,0]-K[0,0])/(K[-1,0]-K[0,0]);u=e if i else 1-e;q=grin[0]*(1-u)*(1-2*u)+grin[1]*4*u*(1-u)+grin[2]*u*(2*u-1);K[:,1]=nd.gaussian_filter1d(K[:,1],.6)+q;K[:,2]=nd.gaussian_filter1d(K[:,2],.6)+q;o.append(K.round(1).tolist())
        return o
