# Racik NPC (orang karangan, bukan orang asli): badan, muka, dan rambut memakai mesin pemain bola/alat/pahat/racik.py (dibaca saja, tidak diubah),
# lalu dipakaikan busana 3D sendiri (jas, celana panjang, rompi, gamis, kerudung, topi, sandal). Tanpa Tripo.
#   python3 npc/alat/racik-npc.py npc/npc.json dist/npc/tokoh NPC-wasit NPC-pelatih …      (atau: semua)
import os,sys,json,struct,time
sys.dont_write_bytecode=True;SINI=os.path.dirname(os.path.abspath(__file__));sys.path[:0]=[os.path.join(SINI,'../../bola/alat/pahat'),SINI]
_a=sys.argv;sys.argv=_a[:1]
import ctypes,racik as R
from racik import np,P,I,J,W,ke,nmj,IB,sm,hx,nd,cKDTree,marching_cubes,C,E,nrm
sys.argv=_a
warnai0,bentuk0=R.warnai,R.bentuk
SEND={n:np.linalg.inv(IB[i].reshape(4,4).T)[:3,3] for i,n in enumerate(nmj)}
X0,Y0,Z0=np.abs(P[:,0]),P[:,1],P[:,2]
PA=np.array([.0918,.5918]);AR=np.array([.6027,-.7980]);SL=(X0-PA[0])*AR[0]+(Y0-PA[1])*AR[1];TL=(X0-PA[0])*AR[1]-(Y0-PA[1])*AR[0]      # SL = jarak di sepanjang lengan dari bahu
LENGAN=(SL>.012)&(X0>.088+.4*np.maximum(0,.55-Y0))&(Y0<.64)&(Y0>.28);TANGAN=(SL>.186)&LENGAN;KEPALA=(Y0>.668)&(X0<.2)
KAKI=(Y0<.40)&~LENGAN;SEPATU=(Y0<.13)&KAKI&(np.abs(R.nd.map_coordinates(R.A[...,0]-R.A[...,1],[R.U[:,1]*R.N,R.U[:,0]*R.N],order=1))<45)

ED=ke[I];ED=np.concatenate([ED[:,[0,1]],ED[:,[1,2]],ED[:,[2,0]]]);ED=np.unique(np.sort(ED,1),axis=0);ED=ED[ED[:,0]!=ED[:,1]]
def licin(o,w,n):                                                                     # ratakan permukaan di daerah berbobot w
    m=ke.max()+1;X=np.zeros((m,3));X[ke]=o;ww=np.zeros(m);ww[ke]=w;d=(ww[ED]>0).any(1);e=ED[d];dg=np.maximum(np.bincount(e.ravel(),minlength=m),1)[:,None]
    for _ in range(n): S=np.stack([np.bincount(e[:,0],X[e[:,1],a],m)+np.bincount(e[:,1],X[e[:,0],a],m) for a in range(3)],1)/dg;X=X+(S-X)*ww[:,None]*.6
    return X[ke]
def bentuk(p,n,r,u):
    o=R.halusBatok(bentuk0(p,n,r,u));b=r['busana']
    if r.get('wanita'):                                                              # bahu dan pinggang lebih ramping
        w=sm(.40,.44,Y0)*(1-sm(.585,.625,Y0))*(1-sm(.075,.095,X0));o[:,0]*=1-.09*w*np.exp(-((Y0-.475)/.05)**2);o[:,2]*=1-.05*w
    if r.get('perut'): w=np.exp(-(((Y0-.47)/.075)**2+(P[:,0]/.085)**2))*sm(-.02,.03,Z0);o[:,2]+=.030*r['perut']*w
    o=licin(o,sm(.030,-.01,Z0)*sm(.668,.682,Y0)*(1-sm(.735,.765,Y0))*(X0<.1125),160)              # lipatan tengkuk
    if b.get('kakiPolos'): o=licin(o,KAKI*sm(.066,.09,Y0)*(1-sm(.235,.262,Y0)),90)
    if b.get('alas') in('sepatu','sandal','sendal'):                                    # pul sepatu bola dihilangkan
        k=SEPATU|((Y0<.10)&KAKI);y=o[k,1];tp=np.interp(Z0[k],[-.055,-.02],[.026,.014]);o[k,1]=np.where(y<tp,.0,y-tp*(1-sm(.0,.055,y-tp)))
        if b['alas']!='sepatu': o[k,1]+=.013*(1-sm(.03,.09,o[k,1]))
    return o

def warnai(r,u):
    T=warnai0(r,u);b=r['busana'];A=R.ada;q=R.q;t=T[A];lm=R.lum;KL=np.clip(hx(r['kulit'])*[1.02,.97,.90],0,255)
    if b.get('alas') in('sandal','sendal') or b.get('kakiPolos'):
        s=R.sepatu if b.get('alas')!='sepatu' else np.zeros(len(q),bool);k=s|(R.kaki if b.get('kakiPolos') else False);bay=np.clip(np.where(R.kaki,np.clip(R.bay,.86,1.04),.97),0,1.1);t[k]=(KL*.95*bay[:,None])[k]
        f=s&(R.y<.055)&(R.z>.040);a=np.arctan2(R.x-.085,R.z+.03)*180/np.pi;g=np.abs(((a+2)/11.)%1-.5)<.055;t[f&g]*=.72                                                    # garis jari kaki
    if b.get('alas')=='sepatu': s=R.sepatu&(R.y<.020);t[s]=hx(b.get('sol','#2a2626'))
    y,x,z=R.y,R.x,R.z;w=(1-sm(-.02,.02,z))*sm(.655,.67,y)*(1-sm(.735,.815,y))*(x<.105)*(R.kepala);t=t*(1-w[:,None])+KL*.96*w[:,None]          # cukuran memudar halus ke tengkuk
    if r.get('wanita') or r.get('pipiMerah'): w=.34*np.exp(-(((x-.066)/.017)**2+((y-.7655)/.012)**2))*(z>.03);t=t*(1-w[:,None])+(KL*[1.0,.62,.60])*w[:,None]
    T2=T.copy();T2[A]=np.clip(t,0,255);T2=T2[R._i[0],R._i[1]];j,rr=R.JJ,R.RR;v=(slice(j[0]-rr,j[0]+rr+1),slice(j[1]-rr,j[1]+rr+1));T2[v]=T[v];return T2
R.warnai,R.bentuk=warnai,bentuk

# ---------- alat busana: bentuk = medan jarak di kisi, dijadikan jala, warna per titik, bobot tulang dari badan di bawahnya ----------
def rantai(p,T_,r):                                                                   # pipa berjari-jari berubah
    o=np.full(len(p),9.);T_=np.asarray(T_,float)
    for i in range(len(T_)-1): v=T_[i+1]-T_[i];s=np.clip((p-T_[i])@v/(v@v),0,1);o=np.minimum(o,np.linalg.norm(p-T_[i]-s[:,None]*v,axis=1)-(r[i]+(r[i+1]-r[i])*s))
    return o
umin=R.umin;umax=lambda a,b,k:-umin(-a,-b,k)
def kotak(p,c,h,r=.003): d=np.abs(p-np.asarray(c))-np.asarray(h)+r;return np.linalg.norm(np.maximum(d,0),axis=1)+np.minimum(d.max(1),0)-r
SRGB=lambda c:np.where(c<=10.31,c/255/12.92,((c/255+.055)/1.055)**2.4)
class Badan:
    def __init__(s,P3,N3):
        s.P=P3;s.N=N3;s.pilih={}
        F=I;bs=np.array([[i/3,j/3,(3-i-j)/3] for i in range(4) for j in range(4-i)]);s.sp=(bs@P3[F]).reshape(-1,3);sn=(bs@N3[F]).reshape(-1,3);s.sn=sn/(np.linalg.norm(sn,axis=1)[:,None]+1e-12);s.fi=np.repeat(np.arange(len(F)),len(bs))
        s.mW=np.zeros((len(P),len(nmj)));np.add.at(s.mW,(np.arange(len(P))[:,None],J),W)
    def pohon(s,nama):
        if nama not in s.pilih:
            m=dict(badan=~LENGAN&(Y0>.36)&(Y0<.72),torso=~LENGAN&(Y0>.36)&(Y0<.668),semua=(Y0>.0),kaki=KAKI&(Y0>.02),kepala=(Y0>.66)&(X0<.2),muka=(Y0>.68)&(X0<.1125),alas=SEPATU|(KAKI&(Y0<.06)))[nama];f=m[I].all(1)[s.fi];p=s.sp[f];n=s.sn[f];_,u=np.unique(np.round(p/.0025),axis=0,return_index=True);s.pilih[nama]=(cKDTree(p[u]),p[u],n[u])
        return s.pilih[nama]
    def jarak(s,p,nama='badan',halus=8):
        tk,q,n=s.pohon(nama);d,i=tk.query(p,k=halus,workers=1);w=1/(d+1.5e-3)**2;j=(w*np.einsum('nkj,nkj->nk',p[:,None]-q[i],n[i])).sum(1)/w.sum(1);j=np.where((d[:,0]>.03),np.sign(j)*np.maximum(np.abs(j),d[:,0]*.95),j);return np.maximum(j,np.abs(p[:,0])-.122) if nama in('torso','badan') else j
def kisi(a,b,h):
    ax=[np.arange(a[i]-2*h,b[i]+3*h,h) for i in range(3)];return np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3),[len(x) for x in ax],np.array([x[0] for x in ax])
from meshoptimizer.simplifier import lib as _mo
_mo.meshopt_simplifyWithAttributes.restype=ctypes.c_size_t;_z,_p,_f=ctypes.c_size_t,ctypes.c_void_p,ctypes.c_float;_mo.meshopt_simplifyWithAttributes.argtypes=[_p,_p,_z,_p,_z,_z,_p,_z,_p,_z,_p,_z,_f,ctypes.c_uint,_p]
def sederhana(V,N,K,F,galat,sisa=.05):                                                  # kurangi segitiga selama bentuk, arah permukaan, dan warnanya tetap (meshoptimizer)
    i=F.ravel().astype(np.uint32).copy();v=V.astype('<f4').copy();a=np.ascontiguousarray(np.concatenate([N,K/255],1).astype('<f4'));w=np.array([.35]*3+[1.2]*3,'<f4');d=np.zeros(len(i),np.uint32)
    n=_mo.meshopt_simplifyWithAttributes(d.ctypes.data,i.ctypes.data,len(i),v.ctypes.data,len(v),12,a.ctypes.data,24,w.ctypes.data,6,None,int(len(i)*sisa)//3*3,galat,0,None);return d[:n].reshape(-1,3).astype(np.int64)
JENIS=dict(polos=0,kaos=1,rib=2,celana=3,katun=4,wol=5,pet=6,bucket=7,beludru=8,kerudung=9,rambut=10,kulit=11,sepatu=12,karet=13,rompi=14,tenun=15,handuk=16)      # bahan, sama dengan JENIS di npc/serat.js
class Busana:
    galat=.0016;j='katun'                                                             # j = bahan bagian yang sedang dibuat
    def __init__(s,bd): s.bd=bd;s.L=[]
    def tambah(s,a,b,h,f,warna,bobot,halus=.7,cermin=False,licin=0,utuh=False):
        a,b=np.array(a,float),np.array(b,float);p,sh,lo=kisi(a,b,h);S=f(p).reshape(sh);S=nd.gaussian_filter(np.clip(S,-.02,.02),halus) if halus else S
        for k in range(3): S[tuple(slice(None) if j!=k else [0,-1] for j in range(3))]=.02
        if utuh: lb,nl=nd.label(S<0);S[(S<0)&(lb!=1+np.argmax(np.bincount(lb.ravel())[1:]))]=.004               # serpihan lepas dibuang
        if S.min()>=0: raise SystemExit('busana kosong')
        v,t,_,_=marching_cubes(S,0);g=np.stack([nd.map_coordinates(x,v.T,order=1) for x in np.gradient(S)],1);n=g/(np.linalg.norm(g,axis=1)[:,None]+1e-12);v=v*h+lo
        if np.einsum('ij,ij->i',np.cross(v[t[:,1]]-v[t[:,0]],v[t[:,2]]-v[t[:,0]]),n[t].sum(1)).sum()<0: t=t[:,::-1]
        cl=warna(v) if callable(warna) else np.tile(hx(warna),(len(v),1)).astype(float);w=bobot(v)
        for m in ((1,-1) if cermin else (1,)):
            M=np.array([m,1,1]);ww=w if m==1 else w[:,TUKAR];s.L.append((v*M,n*M,cl,ww,t if m==1 else t[:,::-1],np.full(len(v),JENIS[s.j])))
    # bobot
    def ikut(s,sel,k=24,lebar=.03):
        m=np.flatnonzero(sel);tk=cKDTree(s.bd.P[m])
        def f(v): d,i=tk.query(v,k=k);w=np.exp(-((d-d[:,:1])/lebar)**2);w/=w.sum(1)[:,None];return np.einsum('nk,nkj->nj',w,s.bd.mW[m[i]])
        return f
    def hasil(s):
        o=0;V=[];N=[];K=[];WW=[];F=[];Z=np.concatenate([a[5] for a in s.L])
        for v,n,c,w,t,_ in s.L: V.append(v);N.append(n);K.append(c);WW.append(w);F.append(t+o);o+=len(v)
        w=np.concatenate(WW);j=np.argsort(-w,1)[:,:4];w=np.take_along_axis(w,j,1);w/=w.sum(1)[:,None]
        V,N,K,F=[np.concatenate(a) for a in(V,N,K,F)];F=sederhana(V,N,K,F,s.galat)
        pk,iv=np.unique(F,return_inverse=True);return V[pk],N[pk],K[pk],j[pk],w[pk],iv.reshape(-1,3),Z[pk]
TUKAR=[nmj.index(n.replace('Left','#').replace('Right','Left').replace('#','Right')) for n in nmj]
def satu(*n):
    w=np.zeros(len(nmj));[w.__setitem__(nmj.index(a),b) for a,b in n];return lambda v:np.tile(w,(len(v),1))
KEP=satu(('Head',1.))
def camp(a,b,t): return lambda v:(lambda k:a(v)*(1-k)+b(v)*k)(t(v)[:,None])

LG=[[.076,.600,-.024],[.0918+.6027*.03,.5918-.798*.03,-.025],[.150,.518,-.025],[.0918+.6027*.205,.5918-.798*.205,-.015]]           # poros lengan
def lenganS(p,r,sampai): q=np.abs(p)*[1,0,0]+p*[0,1,1];s=(q[:,0]-PA[0])*AR[0]+(q[:,1]-PA[1])*AR[1];return umax(rantai(q,LG,r),s-sampai,.002),s
KK=[[.050,.40,-.022],[.058,.33,-.022],[.073,.22,-.032],[.088,.10,-.043],[.091,.05,-.045]]                                       # poros kaki

def pakai(r,P3,N3):
    b=r['busana'];bd=Badan(P3,N3);B=Busana(bd);buang=np.zeros(len(P),bool);H=.0042;torso=B.ikut(~LENGAN&(Y0>.36)&(Y0<.67));lgn=B.ikut((SL>-.03)&(X0>.07)&(SL<.176)&(Y0<.66),lebar=.02)
    kiri=B.ikut(KAKI&(P[:,0]>0)&(Y0>.05)|(~LENGAN&(Y0>.36)&(Y0<.46)&(P[:,0]>0)),lebar=.028);rok_=None
    bajuBobot=camp(torso,lgn,lambda v:sm(-.012,.03,(np.abs(v[:,0])-PA[0])*AR[0]+(v[:,1]-PA[1])*AR[1])*sm(.074,.094,np.abs(v[:,0])))
    dB=lambda p,n='badan':bd.jarak(p,n)
    lap=lambda p:np.clip(p[:,1],0,1)
    corak={}
    def warnaKain(c):
        if isinstance(c,str): return c
        d=hx(c['dasar']);jn=c['corak']
        def f(v):
            o=np.tile(d,(len(v),1)).astype(float);a=np.arctan2(v[:,0],v[:,2]+.02);u=a*.115;y=v[:,1].copy();q=np.abs(v[:,0]);s=(q-PA[0])*AR[0]+(y-PA[1])*AR[1];tt=(q-PA[0])*AR[1]-(y-PA[1])*AR[0];m=(s>.022)&(q>.098)&(y>.40)&(not c.get('bawah'));u[m]=(np.arctan2(v[m,2]+.024,tt[m])*.040+.5)*np.sign(v[m,0]);y[m]=s[m]+.011;sepi=(np.abs(q-.098)<.014)&(v[:,1]>.455)
            if jn=='bunga':
                g=c.get('jarak',.052)
                for lp,(dx,wr,rr) in enumerate(((0,c['warna'],.0150),(.5,c['warna2'],.0125))):
                    i=np.floor(y/g+dx);uu=u/g+.5*(i%2)+dx;k=np.floor(uu);du=(uu-k-.5)*g;dy=(y/g+dx-i-.5)*g;R_=np.hypot(du,dy);t=np.arctan2(dy,du);m=R_<rr*(.78+.30*np.cos(5*t+i+k));o[m&~sepi]=hx(wr);m=(R_<rr*.30)&~sepi;o[m]=hx(c['tengah'])
            if jn=='garis': m=np.abs((v[:,0]/c.get('jarak',.020))%1-.5)<.14;o[m]=hx(c['warna'])
            if jn=='kotak': m1=np.abs(np.where(m,v[:,0]/.026,a*28/(2*np.pi))%1-.5)<.20;m2=np.abs((y/.026)%1-.5)<.20;w=hx(c['warna']);o[m1^m2]=o[m1^m2]*.5+w*.5;o[m1&m2]=w
            if jn=='belang': m=(np.floor(y/c.get('jarak',.03))%2)==0;o[m]=hx(c['warna'])
            return o
        return f
    def bobotRok(atas,y0=.43,y1=.30):                                                 # pinggul di atas, ikut kedua kaki makin ke bawah
        def f(v):
            w=atas(v);k=sm(y0,y1,v[:,1])[:,None];lr=sm(-.075,.075,v[:,0]);kn=sm(.30,.18,v[:,1]);z=np.zeros_like(w);i=nmj.index
            z[:,i('LeftUpLeg')]=lr*(1-kn);z[:,i('LeftLeg')]=lr*kn;z[:,i('RightUpLeg')]=(1-lr)*(1-kn);z[:,i('RightLeg')]=(1-lr)*kn;m=(np.abs(v[:,0])<.18)&(v[:,1]<.42);return np.where(m[:,None],w*(1-k)+z*k,w)
        return f
    # ---- sarung atau kain panjang
    if b.get('sarung'):
        B.j='tenun';c=b['sarung'];hs=c.get('hem',.070);hA=b.get('atasan',{}).get('hem',.355);pg=c.get('pinggang',.436);tbs=c.get('tebal',.0105)
        def g(p):
            y=p[:,1];a=np.arctan2(p[:,0],p[:,2]+.022);k=sm(.44,.06,y);lp=1+.030*k*np.cos(7*a+.8)+.018*k*np.sin(4*a+1);el=(np.sqrt((p[:,0]/((.097+.040*k)*lp))**2+((p[:,2]+.022)/((.080+.034*k)*lp))**2)-1)*(.080+.034*k);t=umin(np.maximum(dB(p,'torso')-tbs,.405-y),np.maximum(el,y-.425),.02)
            if c.get('gulung',True): t=umin(t,np.maximum(dB(p,'torso')-tbs-.007,np.abs(y-pg+.010)-.0085),.006)
            else: t=t+.013*sm(hA+.008,hA+.032,y)                                               # di bawah baju: masuk sedikit supaya tidak menembus baju saat bergerak
            t=np.maximum(np.maximum(t,y-pg),hs-y);return np.maximum(t,-np.maximum(t+.007,y-hs-.03))
        B.tambah([-.17,hs-.006,-.16],[.17,pg+.006,.13],.0036,g,warnaKain({**c['warna'],'bawah':1} if isinstance(c['warna'],dict) else c['warna']),bobotRok(torso));buang|=~LENGAN&(Y0>hs+.045)&(Y0<.418)&~SEPATU
    # ---- celana panjang
    if b.get('celana'):
        B.j='wol' if b.get('atasan',{}).get('buka') else 'celana';c=b['celana'];lbr=c.get('lebar',1);R_=[.054,.0535*lbr,.050*lbr,.0455*lbr,.0465*lbr];ba=c.get('sampai',.052)
        def f(p):
            q=np.abs(p)*[1,0,0]+p*[0,1,1];k=rantai(q,KK,R_)+.0012*np.sin(p[:,1]*210+q[:,0]*60)*(sm(.13,.09,p[:,1])+np.exp(-((p[:,1]-.235)/.02)**2));o=umin(np.maximum(k,p[:,1]-.405),np.maximum(dB(p,'torso')-.0035,np.maximum(.375-p[:,1],p[:,1]-.415)),.012);d=p[:,1]-ba;o=np.maximum(o,-d);return np.maximum(o,-np.maximum(k+.007,d-.02))
        def bw(v): w=kiri(v*np.where(v[:,:1]<0,-1,1)*[1,0,0]+v*[0,1,1]);kn=w[:,TUKAR];t=sm(-.012,.012,v[:,0])[:,None];return w*t+kn*(1-t)
        B.tambah([-.155,ba-.006,-.11],[.155,.432,.075],H,f,warnaKain(c['warna']),bw);buang|=KAKI&(Y0>ba+.036)&(Y0<.395)&~SEPATU
    B.j='polos'
    if b.get('sabuk'): B.tambah([-.12,.40,-.12],[.12,.44,.09],.0032,lambda p:np.maximum(dB(p,'torso')-.0085,np.abs(p[:,1]-.418)-.0085),b['sabuk'],torso);B.tambah([-.02,.40,.03],[.02,.436,.09],.0022,lambda p:np.maximum(dB(p,'torso')-.0115,np.maximum(np.abs(p[:,1]-.418)-.0095,np.abs(p[:,0])-.012)),'#d9b95a',torso,.4)
    # ---- atasan berlengan (jas, jaket, kemeja, gamis)
    if b.get('atasan'):
        B.j='wol' if b['atasan'].get('buka') else 'katun';c=b['atasan'];tb=c.get('tebal',.011);hem=c.get('hem',.355);sm_=c.get('lengan',.187);buka=c.get('buka');rok=c.get('rok');rl=c.get('jariLengan',.0400);kan=c.get('kancing')
        def muka(p): return -np.maximum(np.maximum(np.abs(p[:,0])-np.interp(p[:,1],[buka[0],buka[1],.70],[.0,buka[2],buka[2]*1.25]),buka[0]-p[:,1]),.0-p[:,2])       # bukaan depan berbentuk V
        def dasar(p):
            t=dB(p,'torso')-tb;y=p[:,1]
            if not rok:
                lv=.10+.012*sm(.44,hem,y);el=(np.sqrt((p[:,0]/lv)**2+((p[:,2]+.018)/(.082+.010*sm(.44,hem,y)))**2)-1)*.082;t=umin(np.maximum(t,.41-y),np.maximum(el,y-.455),.02)
            else:
                a=np.arctan2(p[:,0],p[:,2]+.022);k=sm(.44,.06,y);lp=1+.045*k*np.cos(9*a+.6*np.sin(2*a))+.02*k*np.sin(5*a+1);el=(np.sqrt((p[:,0]/((.099+.062*k)*lp))**2+((p[:,2]+.022)/((.082+.045*k)*lp))**2)-1)*(.082+.045*k);t=umin(np.maximum(t,.41-y),np.maximum(el,y-.50),.045)
            return t
        def f(p):
            t=dasar(p);l,s=lenganS(p,[.036,.0405,rl,rl*.98],sm_);t=np.maximum(t,p[:,1]-c.get('leher',.640)-.008*sm(.0,-.04,p[:,2]));o=umin(t,l,.016);o=np.maximum(o,hem-p[:,1]);d=p[:,1]-hem;o=np.maximum(o,-np.maximum(t+.007,d-(.035 if rok else .018)))
            q=np.abs(p[:,0])
            o=np.maximum(o,-np.maximum(np.maximum(l+.0065,sm_-.010-s),.12-q))
            return np.maximum(o,muka(p)) if buka else o
        kw=warnaKain(c['warna']);ls=c.get('lis')
        def wr(v):
            o=kw(v).copy() if callable(kw) else np.tile(hx(kw),(len(v),1)).astype(float);s=(np.abs(v[:,0])-PA[0])*AR[0]+(v[:,1]-PA[1])*AR[1]
            if ls: m=((s>sm_-.016)&(np.abs(v[:,0])>.12)&(v[:,1]>.40))|((v[:,1]<hem+.018)&(np.abs(v[:,0])<(.3 if rok else .125)));o[m]=hx(ls)
            return o
        if c.get('resleting'):
            wr0=wr
            def wr(v): o=wr0(v);o[(np.abs(v[:,0])<.0042)&(v[:,2]>0)&(v[:,1]<.66)]=hx(c['resleting']);return o
        bw=bajuBobot
        if rok:                                                                      # rok: pinggul di atas, ikut kedua kaki makin ke bawah
            bw=bobotRok(bajuBobot)
        B.tambah([-.245,hem-.006,-.165 if rok else -.125],[.245,.665,.15 if rok else .115],H if not callable(kw) else .0036,f,wr,bw)
        buang|=(SL>-.002)&(X0>.086)&(SL<sm_-.014)&(Y0<.66)&(Y0>.28);buang|=~LENGAN&(Y0>(.40 if not rok else max(.11,hem+.045)))&(Y0<.60)&((X0>.06)|(Z0<-.02) if buka else True)&~((Y0<.40)&(not rok))
        if rok: buang|=KAKI&(Y0>hem+.045)&~SEPATU
        if buka and c.get('kerah'):                                                    # kelepak jas
            def g(p): e=np.interp(p[:,1],[buka[0],buka[1],.70],[.0,buka[2],buka[2]*1.25]);q=np.abs(p[:,0]);lb=np.interp(p[:,1],[buka[0],buka[1]-.045,buka[1]-.03,.66],[.004,.034,.026,.022]);return np.maximum(np.maximum(dB(p,'torso')-tb-.0065,tb-.004-dB(p,'torso')),np.maximum(np.maximum(e-.001-q,q-e-lb),np.maximum(buka[0]+.004-p[:,1],np.maximum(p[:,1]-.632,.005-p[:,2]))))
            B.tambah([-.09,buka[0]-.005,0],[.09,.645,.10],.0030,g,c['kerah'],torso,.5)
        jl=B.j;B.j='polos'
        for y in kan or []: B.tambah([-.012,y-.01,.02],[.012,y+.01,.12],.0018,lambda p,y=y:np.maximum(dB(p,'torso')-tb-.0045,np.hypot(p[:,0],p[:,1]-y)-.0062),c.get('warnaKancing','#2a2423'),torso,.3)
        B.j=jl
        for (x_,y_,lw,lh) in c.get('saku',[]):
            B.tambah([x_-lw-.006,y_-lh-.006,.0],[x_+lw+.006,y_+lh+.006,.13],.0026,lambda p:np.maximum(np.maximum(np.abs(dasar(p))-.0045,0-p[:,2]),np.maximum(np.abs(p[:,0]-x_)-lw,np.abs(p[:,1]-y_)-lh)),c.get('warnaSaku') or c['kerah'],torso,.4,cermin=c.get('sakuDua',True))
    # ---- kerah kemeja/polo dan dasi
    if b.get('kerah'):
        B.j='rib';kc=b['kerah']
        def g(p):
            a=np.degrees(np.arctan2(np.abs(p[:,0]),p[:,2]+.02));bw_=np.interp(a,[0,16,34,60,180],[.640,.606,.622,.628,.630]);at=np.interp(a,[0,20,60,180],[.646,.652,.658,.662]);d=dB(p,'badan');return np.maximum(np.maximum(d-.0095,-.001-d),np.maximum(np.maximum(bw_-p[:,1],p[:,1]-at),np.radians(4-a)*.06))
        B.tambah([-.10,.60,-.11],[.10,.672,.09],.0026,g,kc,B.ikut(~LENGAN&(Y0>.58)&(Y0<.67)),.6)
    B.j='kaos'
    for c in b.get('tempel',[]):                                                       # saku atau tempelan kecil di dada
        B.tambah([c['x']-c['lebar']-.01,c['y']-c['tinggi']-.01,0],[c['x']+c['lebar']+.01,c['y']+c['tinggi']+.01,.12],.0024,lambda p:np.maximum(np.maximum(np.abs(dB(p,'torso'))-c.get('tebal',.0042),-p[:,2]),kotak(p*[1,1,0],[c['x'],c['y'],0],[c['lebar'],c['tinggi'],.1],.004)),c['warna'],torso,.4,cermin=c.get('dua',False))
    if b.get('kerahBulat'):
        B.j='rib'
        def g(p): a=np.degrees(np.arctan2(np.abs(p[:,0]),p[:,2]+.02));y0=np.interp(a,[0,40,90,180],[.6235,.633,.644,.648]);d=dB(p,'badan');return np.maximum(np.maximum(d-.0068,-.003-d),np.abs(p[:,1]-y0)-.0092)
        B.tambah([-.10,.605,-.11],[.10,.672,.09],.0026,g,b['kerahBulat'],B.ikut(~LENGAN&(Y0>.58)&(Y0<.67)),.7)
    if b.get('dasi'):
        B.j='tenun'
        def g(p): y=p[:,1];lb=np.interp(y,[.42,.445,.60,.612,.628,.634],[.002,.0165,.0085,.0075,.0125,.0125]);return np.maximum(dB(p,'torso')-.0075-.004*sm(.606,.614,y),np.maximum(np.abs(p[:,0])-lb,np.maximum(y-.634,.42-y)))
        B.tambah([-.03,.415,.0],[.03,.645,.10],.0024,g,warnaKain(b['dasi']),torso,.4)
    # ---- rompi
    if b.get('rompi'):
        B.j='rompi' if b['rompi'].get('garis') else 'katun';c=b['rompi'];hm=c.get('hem',.385)
        def dsr(p): y=p[:,1];lv=.0985+.006*sm(.44,hm,y);el=(np.sqrt((p[:,0]/lv)**2+((p[:,2]+.018)/.082)**2)-1)*.082;return umin(np.maximum(dB(p,'torso')-.0115,.41-y),np.maximum(el,y-.455),.02)
        def g(p):
            y=p[:,1];q=np.abs(p[:,0]);d=dsr(p);o=np.maximum(np.maximum(d,-d-.014+.012*0),np.maximum(hm-y,y-.628));e=np.interp(y,[hm,.52,.63],[.012,.014,.044]);o=np.maximum(o,-np.maximum(q-e,-p[:,2]));lub=np.interp(y,[.50,.54,.60,.63],[.12,.0885,.080,.078]);return np.maximum(o,(q-lub)*.9)
        def wv(v):                                                                    # garis pantul rompi petugas: dua sabuk dan dua tali bahu
            o=np.tile(hx(c['warna']),(len(v),1)).astype(float);w=hx(c['garis']);m=(np.abs(v[:,1]-.432)<.0085)|(np.abs(v[:,1]-.492)<.0085)|((np.abs(np.abs(v[:,0])-.058)<.0085)&(v[:,1]>.492));o[m]=w;return o
        B.tambah([-.125,hm-.004,-.125],[.125,.64,.10],.0034 if not c.get('garis') else .0028,g,wv if c.get('garis') else c['warna'],torso)
        for x_,y_,lw,lh in ((.052,.43,.027,.024),(.050,.525,.019,.018)) if c.get('saku') else ():
            B.tambah([x_-lw-.01,y_-lh-.006,.0],[x_+lw+.01,y_+lh+.008,.12],.0026,lambda p:np.maximum(np.maximum(np.abs(dsr(p))-.0065,-p[:,2]),kotak(p*[1,1,0],[x_,y_,0],[lw,lh,.1])),c['saku'],torso,.5,cermin=True)
            B.tambah([x_-lw-.01,y_+lh-.016,.0],[x_+lw+.01,y_+lh+.008,.12],.0024,lambda p:np.maximum(np.maximum(np.abs(dsr(p))-.0092,-p[:,2]),kotak(p*[1,1,0],[x_,y_+lh-.004,0],[lw+.0015,.0075,.1],.002)),c['warna'],torso,.4,cermin=True)
    # ---- celemek: kain di depan badan, tali leher, tali pinggang
    if b.get('celemek'):
        B.j='katun';c=b['celemek'];hc=c.get('hem',.235);ts=c.get('luar',.0085)
        def dsc(p): y=p[:,1];k=sm(.44,hc,y);el=(np.sqrt((p[:,0]/(.104+.016*k))**2+((p[:,2]+.018)/(.082+.012*k))**2)-1)*.082;return umin(np.maximum(dB(p,'torso')-ts,.41-y),np.maximum(el,y-.455),.02)
        def g(p): y=p[:,1];q=np.abs(p[:,0]);d=dsc(p);lb=np.interp(y,[hc,.44,.475,.565],[.088,.088,.058,.050]);return np.maximum(np.maximum(np.maximum(d-.0015,-d-.0055),np.maximum(q-lb,.004-p[:,2])),np.maximum(hc-y,y-.565))
        B.tambah([-.10,hc-.004,-.0],[.10,.572,.13],.0028,g,warnaKain(c['warna']),bobotRok(torso),.5)
        B.tambah([-.125,.42,-.13],[.125,.46,.10],.0026,lambda p:np.maximum(np.maximum(dB(p,'torso')-ts-.0045,-.002-dB(p,'torso')),np.abs(p[:,1]-.440)-.0058),c.get('tali',c['warna'] if isinstance(c['warna'],str) else '#f1ede2'),torso,.5)
        B.tambah([-.09,.555,-.11],[.09,.67,.11],.0026,lambda p:np.maximum(np.maximum(dB(p,'badan')-ts-.003,-.001-dB(p,'badan')),np.maximum(np.abs(np.abs(p[:,0])-np.interp(p[:,1],[.555,.60,.645],[.044,.054,.054]))-.0048,np.maximum(np.maximum(.555-p[:,1],p[:,1]-.652),-.030-p[:,2]))),c.get('tali',c['warna'] if isinstance(c['warna'],str) else '#f1ede2'),torso,.4)
        B.tambah([-.055,.32,.0],[.055,.385,.13],.0026,lambda p:np.maximum(np.maximum(np.abs(dsc(p))-.0052,-p[:,2]),kotak(p*[1,1,0],[0,.352,0],[.040,.026,.1])),c.get('saku','#ffffff'),bobotRok(torso),.4)
    # ---- handuk kecil di bahu kiri
    if b.get('handuk'):
        B.j='handuk';c=b['handuk'];lh_=c.get('luar',.010)
        def g(p): d=np.minimum(dB(p,'badan'),bd.jarak(p,'semua'));pj=np.where(p[:,2]>-.02,.497,.520);return np.maximum(np.maximum(d-lh_-.0055,lh_-.0015-d),np.maximum(np.abs(p[:,0]-.066)-.0195,pj-p[:,1]))
        def wh(v): o=np.tile(hx(c['warna']),(len(v),1)).astype(float);m=((v[:,1]>.507)&(v[:,1]<.516)&(v[:,2]>-.02))|((v[:,1]>.530)&(v[:,1]<.539)&(v[:,2]<-.02));o[m]=hx(c['garis']);return o
        B.tambah([.036,.49,-.13],[.096,.66,.12],.0026,g,wh,torso,.5,utuh=True)
    if b.get('kalung'):                                                                # tali leher + kartu kosong
        B.j='polos';c=b['kalung'];ly=c.get('luar',.0135);yk=c.get('y',.475)
        def g(p): y=p[:,1];q=np.abs(p[:,0]);xx=np.interp(y,[yk+.03,.60,.645],[.004,.046,.055]);return np.maximum(np.maximum(dB(p,'badan')-ly-.0025,ly-.001-dB(p,'badan')),np.maximum(np.abs(q-xx)-.0038,np.maximum(yk+.025-y,y-.648)))
        B.tambah([-.07,yk,-.02],[.07,.66,.12],.0024,g,c['tali'],torso,.4)
        zz=float((bd.P[(X0<.02)&(np.abs(Y0-yk)<.02)&(Z0>0)][:,2]).max())+ly+.004
        B.tambah([-.03,yk-.035,zz-.01],[.03,yk+.035,zz+.012],.002,lambda p:kotak(p,[0,yk,zz],[.021,.027,.0032],.002),'#f4f1ea',torso,.3)
        B.tambah([-.03,yk-.03,zz-.0],[.03,yk+.03,zz+.012],.002,lambda p:np.minimum(kotak(p,[0,yk+.0185,zz+.003],[.0205,.0065,.0016],.001),kotak(p,[0,yk-.006,zz+.003],[.010,.0115,.0016],.001)),c['tali'],torso,.3)
    # ---- semua yang dipasang di kepala: dibuat di kepala ukuran dewasa, lalu ikut membesar untuk anak
    sk=R.UMUR[r.get('umur') or 'kini']['kepala'];PV=R.PV;awal=len(B.L);bd0=bd
    if sk!=1: w=sm(.655,.70,Y0)*(X0<.2);Pk=P3.copy();m=w>.999;Pk[m]=PV+(P3[m]-PV)/sk;P3=Pk;bd=B.bd=Badan(P3,N3)
    # ---- kerudung
    if b.get('kerudung'):
        B.j='kerudung';c=b['kerudung'];s_=P3[KEPALA&(X0<.11)]
        def g(p):
            y=p[:,1];x=p[:,0];z=p[:,2];q=np.abs(x);kp=(((np.abs(p-[0,.842,-.022])/[.146,.146,.148])**2.35).sum(1)**(1/2.35)-1)*.14;dg=(np.sqrt((x/.118)**2+((y-.745)/.105)**2+((z-.004)/.118)**2)-1)*.11;k=umin(kp,dg,.03)
            lh=rantai(p,[[0,.72,-.012],[0,.64,-.02]],[.086,.086]);k=umin(k,lh,.03);d=dB(p,'torso')-.027;l=rantai(np.abs(p)*[1,0,0]+p*[0,1,1],[LG[0],[.135,.548,-.025]],[.056,.062]);t=umin(d,l,.03)+.0035*np.cos(9*np.arctan2(x,z+.02))*sm(.61,.52,y)
            bt=np.interp(q,[0,.05,.10,.16],[.492,.505,.548,.565])+np.where(z<0,.0,0);t=np.maximum(np.maximum(t,bt-y),-np.maximum(t+.007,y-bt-.016));o=umin(k,np.maximum(t,y-.66),.035)
            el=np.sqrt((x/.0985)**2+((y-.7965)/np.where(y>.7965,.1085,.1180))**2)-1;return np.maximum(o,-np.maximum(el*.09,.0-z)-.0)
        kw=warnaKain(c['warna'])
        def bw(v): t=sm(.655,.715,v[:,1])[:,None];return (torso if False else B.ikut((Y0>.45)&(Y0<.665)&(SL<.09),lebar=.035))(v)*(1-t)+KEP(v)*t
        B.tambah([-.185,.485,-.165],[.185,.985,.155],.0040,g,kw,bw,.9)
        if c.get('ciput'):
            el=lambda p,k:np.sqrt((p[:,0]/(.0985+k))**2+((p[:,1]-.7965)/np.where(p[:,1]>.7965,.1085+k,.1180+k))**2)-1
            B.tambah([-.11,.82,.0],[.11,.925,.14],.0028,lambda p:np.maximum(np.maximum(dB(p,'kepala')-.0055,-.004-dB(p,'kepala')),np.maximum(-el(p,-.0085)*.09,np.maximum(el(p,.004)*.09,.835-p[:,1]))),c['ciput'],KEP,.5)
        buang|=(Y0>.60)&(X0<.2)&((X0>.1155)|(Z0<.01)|(Y0>.930)|(Y0<.665));
    # ---- rambut perempuan (selubung sendiri, garis rambut mulus)
    if b.get('rambut'):
        B.j='rambut';c=b['rambut'];jn=c['jenis'];RB=hx(r['rambut']);bl=c.get('belah',.03);pj=c.get('panjang',.715)
        def alurR(p): a=np.arctan2(p[:,0]-bl*.5,p[:,2]+.02);return (.65*np.cos(a*19+1.1*np.sin(p[:,1]*30))+.35*np.cos(a*31+2+1.5*np.sin(p[:,1]*22+1)))*sm(.965,.90,p[:,1])
        kul=lambda p:(((np.abs(p-[0,.845,-.020])/[.1405,.1405,.1465])**2.6).sum(1)**(1/2.6)-1)*.135
        def g(p):
            x,y,z=p[:,0],p[:,1],p[:,2];q=np.abs(x);a=np.degrees(np.arctan2(q,z+.01));o=kul(p)
            if jn=='bob':
                kl=rantai(p,[[0,.83,-.022],[0,.75,-.030],[0,pj,-.030]],[.138,.1425,.131]);kl=np.maximum(kl,-z-.158);o=umin(o,np.maximum(kl,pj-y+.25*np.maximum(0,z)),.02);d=x-bl;tp=np.interp(d,[-.14,-.105,-.06,0,.045,.085,.12],[.74,.845,.892,.922,.895,.845,.74]);lb=np.interp(y,[.68,.74,.80,.88],[.092,.098,.1035,.11]);muka=np.maximum(np.maximum(y-tp,q-lb),.018+.35*np.maximum(0,.76-y)-z);o=np.maximum(o,-muka)
                o=np.maximum(o,-np.maximum(np.maximum(np.sqrt(x*x+(z+.012)**2)-.082,y-.742),-.05-z))
            else:
                hl=np.interp(a,[0,14,30,44,58,70,84,96,104,120,180],[.928,.930,.922,.902,.872,.846,.846,.852,.842,.756,.742]);o=(((np.abs(p-[0,.845,-.012])/[.1315,.1450,.1355])**2.7).sum(1)**(1/2.7)-1)*.133;o=o+.034*sm(.815,.745,y)*sm(-.02,-.07,z);o=np.maximum(o,(hl-y)*.85);o=np.maximum(o,-np.maximum(np.maximum(.1125-q,y-.848),np.maximum(-.056-z,z-.030)))
                if jn=='kuncir': rp=c.get('rapat',0);ek=rantai(p,[[0,.905,-.150],[0,.905,-.185+rp*.6],[0,.865,-.215+rp],[0,.79,-.215+rp],[0,pj,-.190+rp*.7]],[.020,.030,.039,.034,.007]);o=umin(o,ek,.012)
                if jn=='sanggul': o=umin(o,np.linalg.norm((p-[0,.885,-.176])/[1.05,1,.9],axis=1)-.050,.012)
            return o+.0024*alurR(p)
        def wr(v): t=np.clip(.92+.16*alurR(v),.7,1.12)[:,None];o=RB*1.08*t+[6,4,3];return o
        B.tambah([-.165,min(pj,.74)-.02,-.262 if jn=='kuncir' else -.225],[.165,1.0,.155],.0034,g,wr,KEP,.6)
        if jn=='kuncir': B.tambah([-.04,.86,-.20],[.04,.95,-.14],.0024,lambda p:np.maximum(np.linalg.norm(p*[1,1,0]-[0,.905,0],axis=1)-.029,np.abs(p[:,2]+.170)-.0065),c.get('ikat','#d2453a'),KEP,.5)
        buang|=KEPALA&(Y0>.93)
        if jn=='bob': buang|=KEPALA&((X0>.1165)|((Z0<-.03)&(Y0>.765)))
    # ---- topi
    if b.get('topi'):
        # topi mengikuti kepala di bawahnya: R_(arah) = jarak selubung cembung kepala dari pusat, S_(sudut) = penampang mendatar terlebar di tinggi topi
        from scipy.spatial import ConvexHull
        B.j=dict(peci='beludru').get(b['topi']['jenis'],b['topi']['jenis']);c=b['topi'];jn=c['jenis'];pd_=c.get('padat');pt=np.array([0,.850,-.012]);q_=bd.sp[(bd.sp[:,1]>.843)&(np.abs(bd.sp[:,0])<.2)];q_=np.concatenate([q_,q_*[-1,1,1]]);hl_=ConvexHull(np.concatenate([q_,q_*[1,0,1]+[0,.80,0]])-pt).equations
        nA,nE=97,49;ga=np.linspace(-np.pi,np.pi,nA);ge=np.linspace(-.35,np.pi/2,nE);A_,E_=np.meshgrid(ga,ge,indexing='ij');u_=np.stack([np.sin(A_)*np.cos(E_),np.sin(E_),np.cos(A_)*np.cos(E_)],-1).reshape(-1,3)
        un=u_@hl_[:,:3].T;TR=np.where(un>1e-6,-hl_[:,3]/np.maximum(un,1e-6),9.).min(1).reshape(nA,nE);TR=R.nd.gaussian_filter(np.concatenate([TR[:-1]]*3),(1.6,1.6),mode='nearest')[nA-1:2*nA-1]
        k_=(q_[:,1]>.86)&(q_[:,1]<.935);h2=ConvexHull(q_[k_][:,[0,2]]-pt[[0,2]]).equations;un=np.stack([np.sin(ga),np.cos(ga)],1)@h2[:,:2].T;TS=np.where(un>1e-6,-h2[:,2]/np.maximum(un,1e-6),9.).min(1);TS=R.nd.gaussian_filter1d(TS[:-1],1.6,mode='wrap');TS=np.append(TS,TS[0])
        def luarK(p): v=p-pt;r_=np.linalg.norm(v,axis=1)+1e-9;return r_-R.nd.map_coordinates(TR,[(np.arctan2(v[:,0],v[:,2])+np.pi)/(2*np.pi)*(nA-1),(np.arcsin(np.clip(v[:,1]/r_,-1,1))-ge[0])/(ge[-1]-ge[0])*(nE-1)],order=1,mode='nearest')
        def mendatar(p): z=p[:,2]-pt[2];return np.hypot(p[:,0],z),np.interp(np.arctan2(p[:,0],z),ga,TS)
        def depan(p): z=p[:,2]-pt[2];return z/(np.hypot(p[:,0],z)+1e-6)                 # 1 = dahi, -1 = tengkuk
        if jn=='bucket':
            lb=c.get('pinggir',.050);tepi=lambda p:.882+.011*depan(p);ukK=lambda y,S:S+np.interp(y,[.87,.985],[.0075,-.012])
            def g(p): y=p[:,1];r_,S=mendatar(p);tp=tepi(p);kr=ukK(y,S);m=np.maximum(umax(r_-kr,y-.996,.030),tp-y);m=m if pd_ else np.maximum(m,-np.maximum(r_-kr+.008,y-.95));yb=tp+.004-.46*(r_-S);br=np.maximum(np.abs(y-yb)*.88-.0042,np.maximum(r_-S-lb,S-.001-r_));return umin(m,br,.006)
            B.tambah([-.21,.83,-.22],[.21,1.005,.20],.0032,g,c['warna'],KEP,.6)
            if c.get('lis'):                                                          # pita: lembar tipis sendiri supaya tepinya lurus
                def gp(p): r_,S=mendatar(p);k=r_-ukK(p[:,1],S);return np.maximum(k-.0045 if pd_ else np.abs(k)-.0026,np.abs(p[:,1]-tepi(p)-.024)-.0085)
                B.tambah([-.17,.86,-.18],[.17,.94,.16],.0026,gp,c['lis'],KEP,.4)
        if jn=='pet':
            tepi=lambda p:np.interp(depan(p),[-1,-.55,.1,1],[.846,.852,.870,.887])
            def g(p):
                x,y,z=p.T;d=luarK(p);k=d-.0075-.011*sm(.90,.985,y)-.006*sm(.3,.95,depan(p))*sm(.885,.93,y);m=np.maximum(k,tepi(p)-y);m=m if pd_ else np.maximum(m,-np.maximum(k+.009,y-.95))
                return np.minimum(m,np.linalg.norm((p-[0,.9905,-.012])*[1,1.5,1],axis=1)-.0105)
            def lidah(p): x,y,z=p.T;yy=.8935-1.9*x*x-.25*np.maximum(0,z-.095);return np.maximum(np.abs(y-yy)*.94-.0042,np.maximum((np.sqrt((x/.101)**2+((z-.080)/.125)**2)-1)*.10,np.maximum(.05-z,-luarK(p)-.002)))
            B.tambah([-.16,.835,-.175],[.16,1.006,.16],.0032,g,c['warna'],KEP,.6);B.tambah([-.115,.85,.04],[.115,.905,.215],.0026,lidah,c.get('lis') or c['warna'],KEP,.5)
        if jn=='peci':
            tepi=lambda p:.882+.010*depan(p)
            def g(p): y=p[:,1];r_,S=mendatar(p);kr=S+np.interp(y,[.87,.995],[.0055,-.002]);m=np.maximum(umax(r_-kr,y-.991-.05*p[:,2],.010),tepi(p)-y);return np.maximum(m,-np.maximum(r_-kr+.008,y-.968))
            B.tambah([-.17,.85,-.19],[.17,1.012,.16],.0032,g,c['warna'],KEP,.55)
        r['_topi']=lambda v:(lambda q:q[:,1]>tepi(q)+.010)(PV+(v-PV)/sk);buang|=KEPALA&(P3[:,1]>tepi(P3)+.010)                                            # rambut dan batok di bawah topi tidak ikut digambar
    B.j='polos'
    # ---- headset: bando, dua bantalan kuping, mikrofon kecil
    if b.get('headset'):
        c=b['headset'];at=c.get('tinggi',.992);lx_=c.get('lebar',.139);yk_=.800;a_=np.radians(np.linspace(0,180,19));bn_=np.stack([lx_*np.cos(a_),yk_+.03+(at-yk_-.03)*np.sin(a_)**.85,np.full(19,-.018)],1)
        B.tambah([-.17,.78,-.05],[.17,at+.02,.015],.0028,lambda p:rantai(p*[1,1,.62]+[0,0,-.018*.38],bn_,[.0062]*19),c['warna'],KEP,.4)
        ku=np.abs(P3[:,0])*((P3[:,1]>.765)&(P3[:,1]<.845)&(P3[:,2]>-.055)&(P3[:,2]<.03));xl=max(lx_+.0085,float(ku.max())+.0065);xd=lx_-.0165;xt,xs=(xl+xd)/2,(xl-xd)/2                # bantalan membungkus kuping
        def bt(p): q=np.abs(p)*[1,0,0]+p*[0,1,1];d=q-[xt,yk_+.002,-.018];r_=np.sqrt((d[:,1]/1.15)**2+d[:,2]**2);return umax(r_-.036,np.abs(d[:,0])-xs,.010)
        B.tambah([-xl-.01,.75,-.065],[xl+.01,.855,.03],.0028,bt,c.get('bantal','#2b2d33'),KEP,.5)
        B.tambah([-.16,.72,-.03],[-.02,.81,.17],.0024,lambda p:np.minimum(rantai(p,[[-lx_-.004,.795,.0],[-lx_+.004,.768,.055],[-.092,.744,.108],[-.052,.738,.132]],[.0038]*4),np.linalg.norm(p-[-.048,.738,.134],axis=1)-.0105),c.get('bantal','#2b2d33'),KEP,.4)
    if b.get('kacamata'):
        ze=lambda x_,y_:float(P3[(np.abs(P3[:,0]-x_)<.012)&(np.abs(Y0-y_)<.012)&(Z0>.05)][:,2].max());z1=ze(.045,.81)+.009
        def g(p):
            q=np.abs(p)*[1,0,0]+p*[0,1,1];zz=z1-1.9*np.maximum(0,q[:,0]-.02)**2;d=q-[.0455,.8125,0];e=np.maximum(np.abs(d[:,0])/.036,0)**3+np.maximum(np.abs(d[:,1])/.032,0)**3;ri=(e**(1/3)-1)*.033;o=np.sqrt(ri**2+(p[:,2]-zz)**2)-.0036
            o=np.minimum(o,rantai(q,[[0,.819,z1+.001],[.0115,.8175,z1]],[.0034,.0034]));zu=z1-1.9*.0615**2;return np.minimum(o,rantai(q,[[.0805,.818,zu],[.118,.820,zu-.040],[.1235,.822,.0],[.1225,.815,-.03]],[.0032,.0032,.0030,.0028]))
        B.tambah([-.135,.77,-.04],[.135,.856,z1+.012],.0026,g,b['kacamata'],KEP,.35)
    if r.get('wanita'):
        ds=(Z0>.05)&(X0<.10);tz=cKDTree(P3[ds][:,:2]);zz=lambda x_,y_:float(P3[ds][tz.query([x_,y_],k=4)[1],2].mean())
        def g(p):
            q=np.abs(p)*[1,0,0]+p*[0,1,1];o=np.full(len(p),9.)
            for a,pj in((18,.0085),(36,.0095),(54,.0080)):
                a=np.radians(a);A_=np.array([.0428+.0250*np.cos(a),.8136+.0250*np.sin(a)]);B_=A_+pj*np.array([np.cos(a-.15),np.sin(a+.1)]);o=np.minimum(o,rantai(q,[[*A_,zz(*A_)+.002],[*((A_+B_)/2+[.0,-.0006]),zz(*A_)+.0050],[*B_,zz(*A_)+.0066]],[.0023,.0019,.0006]))
            return o
        B.tambah([-.082,.81,.04],[.082,.85,.13],.0014,g,'#241a18',KEP,.3)
    if sk!=1:
        for i in range(awal,len(B.L)): v,*x=B.L[i];k=sm(.655,.70,v[:,1])[:,None];B.L[i]=(v*(1-k)+(PV+(v-PV)*sk)*k,*x)
        bd=B.bd=bd0;P3=bd0.P
    # ---- alas kaki
    B.j='karet'
    if b.get('alas')=='sandal':
        tk=cKDTree(P3[(Y0<.05)&KAKI&(P[:,0]>0)][:,[0,2]])
        from scipy import ndimage as nd
        gx,gz=np.arange(.02,.19,.001),np.arange(-.125,.12,.001);G_=np.stack(np.meshgrid(gx,gz,indexing='ij'),-1).reshape(-1,2);isi=nd.binary_fill_holes((tk.query(G_)[0]<.007).reshape(len(gx),-1));dt=(nd.distance_transform_edt(~isi)-nd.distance_transform_edt(isi))*.001      # tapak penuh tanpa lubang di tengah
        def g(p): d=nd.map_coordinates(dt,[(p[:,0]-gx[0])/.001,(p[:,2]-gz[0])/.001],order=1,mode='nearest');return np.maximum(d,np.maximum(p[:,1]-.0135,.0005-p[:,1]))
        Bk=B.ikut(KAKI&(Y0<.06)&(P[:,0]>0),lebar=.02);B.tambah([.03,.0,-.115],[.18,.016,.11],.0030,g,b.get('warnaAlas','#3a6fb0'),Bk,.5,cermin=True)
        buang|=KAKI&(P3[:,1]<.0150)&(N3[:,1]<-.5)                                             # telapak di dalam sandal
        fj=SEPATU&(P[:,0]>0)&(Z0>.03);aX=float(P3[SEPATU&(P[:,0]>0)&(Z0>.05)][:,0].mean())
        def g2(p): t=np.clip((.074-p[:,2])/.062,0,1);u=np.abs(p[:,0]-(aX-.012*t))-(.004+.036*t);d=bd.jarak(p,'alas');return np.maximum(np.maximum(d-.0062,-.002-d),np.maximum(np.abs(u)-.0058,np.maximum(p[:,2]-.078,.013-p[:,2])))
        B.tambah([.04,.012,.0],[.18,.10,.09],.0026,g2,b.get('warnaTali','#f1ede2'),Bk,.4,cermin=True)
    return B.hasil(),buang

def tulis(f,r):
    d=open(f,'rb').read();L=struct.unpack('<I',d[12:16])[0];g=json.loads(d[20:20+L]);BIN=bytearray(d[28+L:])
    def acc(i): a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']];dt={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']];return np.frombuffer(bytes(BIN),dt,a['count']*n,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,n).copy()
    bn=[n for n in g['nodes'] if n.get('name')=='badan'][0];pr=g['meshes'][bn['mesh']]['primitives'][0];P3=acc(pr['attributes']['POSITION']).astype(float)[:len(P)];N3=acc(pr['attributes']['NORMAL']).astype(float)[:len(P)];F=acc(pr['indices']).reshape(-1,3)
    nb=R.normal(P3,I,ke);w=KEPALA*sm(.662,.675,Y0)*(1-sm(.770,.790,Y0))*(1-sm(.110,.116,X0))
    if r['busana'].get('kakiPolos'): w=np.maximum(w,KAKI*sm(.05,.066,Y0)*(1-sm(.245,.262,Y0)))
    N3=N3*(1-w[:,None])+nb*w[:,None];N3/=np.linalg.norm(N3,axis=1)[:,None]+1e-12;vN=g['bufferViews'][g['accessors'][pr['attributes']['NORMAL']]['bufferView']].get('byteOffset',0);BIN[vN:vN+12*len(P)]=N3.astype('<f4').tobytes()      # arah permukaan dihitung ulang: goresan tengkuk dan pipi hilang
    (V,N,K,Jn,Wn,T,Zn),buang=pakai(r,P3,N3);mu=[n for n in g['nodes'] if n.get('name')=='muka'][0]['extras']['muka']
    if r.get('wanita'):
        for k in mu['alis']:
            n=len(k)
            for i,e in enumerate(k): t=(e[1]+e[2])/2-8-14*np.sin(np.pi*i/(n-1));h=(e[2]-e[1])/2*.58;e[1]=round(t-h,1);e[2]=round(t+h,1)
        mu['bibir']['tebal']=max(mu['bibir']['tebal'],r['wajah'].get('lipstik',.42))
    if r['wajah'].get('iris'): mu['iris']=r['wajah']['iris']
    def taruh(a,dt,ty,mm=False):
        while len(BIN)%4: BIN.append(0)
        a=np.ascontiguousarray(a).astype(dt);g['bufferViews'].append(dict(buffer=0,byteOffset=len(BIN),byteLength=a.nbytes));BIN.extend(a.tobytes());q=dict(bufferView=len(g['bufferViews'])-1,componentType={'<f4':5126,'<u2':5123,'<u4':5125,'u1':5121}[dt],count=a.size if ty=='SCALAR' else len(a),type=ty)
        if dt=='u1': q['normalized']=True
        if mm: q.update(min=a.min(0).tolist(),max=a.max(0).tolist())
        g['accessors'].append(q);return len(g['accessors'])-1
    bg=np.concatenate([buang,np.zeros(int(F.max())+1-len(buang),bool)]);
    if '_topi' in r: Pr=acc(pr['attributes']['POSITION']).astype(float)[len(buang):len(bg)];bg[len(buang):]|=r.pop('_topi')(Pr)                # helai rambut (titik tambahan) di dalam topi
    pr['indices']=taruh(F[~bg[F].all(1)],'<u4','SCALAR')
    lin=SRGB(np.clip(K,0,255));g['materials'].append(dict(name='busana',pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.85)))
    # tanpa celah: bobot 4 tulang, warna linear per titik
    g['meshes'].append(dict(name='busana',primitives=[dict(attributes=dict(POSITION=taruh(V,'<f4','VEC3',True),NORMAL=taruh(N,'<f4','VEC3'),COLOR_0=taruh(np.concatenate([lin*255+.5,Zn[:,None]],1),'u1','VEC4'),JOINTS_0=taruh(Jn,'<u2','VEC4'),WEIGHTS_0=taruh(Wn,'<f4','VEC4')),indices=taruh(T,'<u4','SCALAR'),material=len(g['materials'])-1)]))
    g['nodes'].append(dict(name='busana',mesh=len(g['meshes'])-1,skin=bn.get('skin',0)));i=len(g['nodes'])-1;ib=g['nodes'].index(bn);ind=[n for n in g['nodes'] if ib in n.get('children',[])];(ind[0]['children'] if ind else g['scenes'][0]['nodes']).append(i)
    while len(BIN)%4: BIN.append(0)
    g['buffers']=[dict(byteLength=len(BIN))];j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4);open(f,'wb').write(struct.pack('<III',0x46546C67,2,28+len(j)+len(BIN))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(BIN),0x004E4942)+bytes(BIN));return len(V),len(T)

DASAR=dict(kulit='#d99a68',rambut='#1f1a1a',gaya='rapi',wajah={},kepala={},telinga=1.2,volume=1,nomor=None,tim='NPC',negara='',baju='#f5f3ec',celana='#2b2f3a',kausKaki='#f5f3ec',warnaKerah='#f5f3ec',warnaNomor='#ffffff',sepatu='#2a2626',skala=1.,gemuk=0,brewok=None,cara=2,busana={})
WAJAH=dict(hidung=[1.2,1.05,1.1],bibir='#b9705a',alis=1,alisWarna=None,mata=1);KEPALA_=dict(lebar=1.02,tinggi=1.,rahang=0)
def resep(n,d):
    r={**DASAR,**d};r['nama']=d.get('nama',n);r['wajah']={**WAJAH,**d.get('wajah',{})};r['wajah']['alisWarna']=r['wajah']['alisWarna'] or r['rambut'];r['kepala']={**KEPALA_,**d.get('kepala',{})};return r
def _satu(a):
    n,d,out=a;t=time.time()
    try: id_=n+('@'+d['umur'] if d.get('umur') else '');r=resep(n,d);f=R.racik(id_,{n:r},out);g=os.path.join(out,n+'.glb');os.replace(f,g);v=tulis(g,r);return '%s: busana %d titik, %d segitiga, %.1f dtk'%(n,*v,time.time()-t)
    except BaseException as e: import traceback;return 'GAGAL '+n+' '+traceback.format_exc()[-700:]
if __name__=='__main__':
    from multiprocessing import Pool
    D=json.load(open(sys.argv[1]));os.makedirs(sys.argv[2],exist_ok=True);L=[n for n in D if not n.startswith('_')] if sys.argv[3:]==['semua'] else sys.argv[3:]
    with Pool(min(4,len(L))) as p:
        for h in p.imap_unordered(_satu,[(n,D[n],sys.argv[2]) for n in L],chunksize=1): print(h,flush=True)
