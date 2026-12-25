# Racik pemain bola 3D sebanyak-banyaknya dari badan ronaldo.glb, TANPA Tripo. Resepnya dari bola/pemain.js.
#   node bola/alat/resep.cjs dist/bola/resep.json
#   python3 bola/alat/pahat/racik.py dist/bola/resep.json dist/bola/tokoh FRA-kylian-mbappe NOR-erling-haaland@remaja …   (atau: semua, semua@anak)
# Umur: anak (±9 th) · remaja (±15) · muda (±20) · tanpa akhiran = sekarang. Rangka tidak berubah, jadi geraknya cocok; tinggi badan ditulis di extras.tokoh.skala.
import os;os.environ.setdefault('OMP_NUM_THREADS','1');os.environ.setdefault('OPENBLAS_NUM_THREADS','1')
import sys,re,json,time;sys.dont_write_bytecode=True;SINI=os.path.dirname(os.path.abspath(__file__));sys.path.insert(0,SINI)
from ambil import *
from PIL import ImageDraw,ImageFont
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from skimage.measure import marching_cubes
from acuan import Acuan
from mulus import lipatan,ratakanLipatan,haluskan,arahHalus,kulitKuping,profil,tambalTelinga,_telinga
from samping import Samping,rataSambungan,SK,YM
from belakang import Belakang
import shutil,ujung
AKAR=os.path.join(SINI,'../../..');MASUK=os.path.join(AKAR,'bola/tokoh/ronaldo.glb');N=1024
hx=lambda s:np.array([int(s[i:i+2],16) for i in(1,3,5)],float)
sm=lambda a,b_,x:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(x,float)-a)/(b_-a),0,1))
UMUR=dict(anak=dict(kepala=1.27,skala=.74,mata=1.23,alis=.62,brewok=0,kurus=.90,pipi=1.,hidung=.45,kerut=0),remaja=dict(kepala=1.09,skala=.93,mata=1.09,alis=.8,brewok=0,kurus=.92,pipi=.4,hidung=.8,kerut=0),muda=dict(kepala=1.02,skala=.99,mata=1.02,alis=.95,brewok=.3,kurus=.965,pipi=.1,hidung=.95,kerut=0),kini=dict(kepala=1,skala=1,mata=1,alis=1,brewok=1,kurus=1,pipi=0,hidung=1,kerut=1))
# rambut masa muda yang memang beda dari sekarang (perkiraan dari ciri khas zamannya)
DULU={'ARG-lionel-messi':dict(anak=dict(gaya='belahTengah',garisRambut='poni'),remaja=dict(gaya='gondrong'),muda=dict(gaya='gondrong')),'BRA-neymar':dict(muda=dict(gaya='mohawk'),anak=dict(gaya='cepak'),remaja=dict(gaya='cepak')),
 'POR-cristiano-ronaldo':dict(anak=dict(gaya='rapi'),remaja=dict(gaya='keriting'),muda=dict(gaya='jambul')),'CRO-luka-modric':dict(anak=dict(gaya='belahTengah',topi=None),remaja=dict(gaya='gondrong',topi=None),muda=dict(gaya='gondrong'))}

g0,P,U,I,im=baca(MASUK);b=open(MASUK,'rb').read();L=struct.unpack('<I',b[12:16])[0];BIN=b[28+L:]
def acc(i):
    a=g0['accessors'][i];v=g0['bufferViews'][a['bufferView']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']];dt={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']];return np.frombuffer(BIN,dt,a['count']*n,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,n).copy()
pr0=g0['meshes'][0]['primitives'][0];at=pr0['attributes'];Nr=acc(at['NORMAL']);J=acc(at['JOINTS_0']).astype('<u2');W=acc(at['WEIGHTS_0']);W=W.astype(float)/(255. if W.dtype=='u1' else 1)
MK=[i for i,n in enumerate(g0['nodes']) if n.get('name')=='muka'][0];mp0=g0['meshes'][g0['nodes'][MK]['mesh']]['primitives'][0];nmj=[g0['nodes'][j]['name'][10:] for j in g0['skins'][0]['joints']];iK=nmj.index('Head')
A=np.asarray(Image.open(io.BytesIO(im)).convert('RGB').resize((N,N),Image.LANCZOS)).astype('f4')
SIMP=os.path.join(AKAR,'dist/bola/peta-%d.npy'%N)
if not os.path.exists(SIMP): os.makedirs(os.path.dirname(SIMP),exist_ok=True);np.save(SIMP+'.%d.npy'%os.getpid(),peta(P,U,I,N)[0]);os.replace(SIMP+'.%d.npy'%os.getpid(),SIMP)
M=np.load(SIMP);ada=~np.isnan(M[...,0]);q=M[ada].astype(float);c=A[ada].astype(float);lum=c.mean(1);y=q[:,1];x=np.abs(q[:,0]);z=q[:,2]
der=np.sin(q[:,0]*410+np.sin(y*330)*1.7)*np.sin(y*370+z*290)
# topeng bagian: sama seperti racik-messi.py
kepala=(y>.655)&(x<.15);hijau=(c[:,1]>c[:,0]*.98)&(c[:,0]<110)&(y<.66)&(y>.4);merah=(c[:,1]<c[:,0]*.42)&~kepala;sepatu=(y<.13)&(np.abs(c[:,0]-c[:,1])<45)&~merah;kulit=~hijau&~merah&~sepatu
K0=np.array([229,152,102.]);R0=np.median(c[merah&(y>.42)][:,0]);bay=np.clip(c[:,0]/R0,.35,1.12)**.75;hem=np.where(z>0,.4105,.417);kaus=merah&(y>hem);celana=merah&(y<=hem)&(y>.262);kaki=merah&(y<=.262)
_d=np.stack([x-.095,y-.60],1);tegak=_d@np.array([.78,.62]);lengan=(_d@np.array([.62,-.78])>-.022)&(x>.0705)&(tegak>-.043);sudut=np.degrees(np.arctan2(z+.012,tegak))
_i=nd.distance_transform_edt(~ada,return_distances=False,return_indices=True);_e=nd.distance_transform_edt(~ada);_e[[0,-1]]=0;tp=np.minimum.outer(np.minimum(np.arange(N),N-1-np.arange(N)),np.full(N,N));_e=np.minimum(_e,np.minimum(tp,tp.T));JJ=np.unravel_index(_e.argmax(),_e.shape);RR=int(_e.max()/1.45)
# tarikan lengan di dada dilepas (lihat racik-messi.py)
lgn=np.isin(J,[i for i,n in enumerate(nmj) if re.search('Arm|Hand',n)]);bw_=(1-sm(.056,.088,np.abs(P[:,0])))*(P[:,1]>.4)*(1-sm(.60,.63,P[:,1]));W=np.where(lgn,W*(1-bw_[:,None]),W);_s=1-W.sum(1);_k=W.argmin(1);_t=np.flatnonzero(_s>.3);J[_t,_k[_t]]=nmj.index('Spine2');W[_t,_k[_t]]=_s[_t];W=(W/W.sum(1,keepdims=True)).astype('<f4')
_,ke=np.unique(np.round(P,5),axis=0,return_inverse=True);ke=ke.ravel()
from scipy.sparse import coo_matrix,diags
def _halus():
    nn=ke.max()+1;F=ke[I];ed=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);ed=np.concatenate([ed,ed[:,::-1]]);X=np.zeros((nn,3));X[ke]=P;K=np.zeros((nn,3));K[ke]=Nr;Y=X[:,1]
    w=((Y>.243)&(Y<.292)|(Y>.085)&(Y<.198)|(Y>.64)&(Y<.71)&(X[:,2]<.03)|(Y>.775)&(Y<.93)&(np.abs(X[:,0])>.072)&(X[:,2]>-.03)&(X[:,2]<.105)&(np.abs(X[:,0])<.1215))&(np.abs(X[:,0])<.15);d=w[ed[:,0]]&w[ed[:,1]];A_=coo_matrix((np.ones(d.sum()),(ed[d,0],ed[d,1])),(nn,nn)).tocsr();n=np.asarray(A_.sum(1)).ravel();B=diags(1/np.maximum(n,1))@A_;a=n>0
    for _ in range(40): K[a]=K[a]*.3+.7*(B@K)[a];K/=np.linalg.norm(K,axis=1)[:,None]+1e-12
    sl=w[ke];Nr[sl]=K[ke][sl]
_halus()
def normal(X,F,k=None):
    v=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]]);G_=k[F] if k is not None else F;m=(k.max()+1) if k is not None else len(X);Z=np.stack([sum(np.bincount(G_[:,i],v[:,a],m) for i in range(3)) for a in range(3)],1);Z/=np.linalg.norm(Z,axis=1)[:,None]+1e-12;return Z[k] if k is not None else Z
n0=normal(P,I,ke);mP=acc(mp0['attributes']['POSITION']);_,II=cKDTree(P).query(mP);LAMA={k:acc(mp0['attributes'][k]) for k in('TEXCOORD_0','JOINTS_0','WEIGHTS_0')};MI=acc(mp0['indices']);IB=acc(g0['skins'][0]['inverseBindMatrices'])
C=np.array([0,.845,-.015]);E=np.array([.127,.122,.127]);PK=3.;PV=np.array([0,.672,-.005]);nrm=lambda v:(np.abs(v/E)**PK).sum(-1)**(1/PK)
h=.0032;lo=np.array([-.185,.66,-.2256]);ax=[np.arange(lo[i],hi,h) for i,hi in enumerate((.185,1.06,.165))];G=np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3);nG=nrm(G-C);aG=np.degrees(np.arctan2(np.abs(G[:,0]),G[:,2]))
umin=lambda a,b_,k:(lambda h_:b_*(1-h_)+a*h_-k*h_*(1-h_))(np.clip(.5+.5*(b_-a)/k,0,1))

def brewok(p,jenis,lembut=.003,isi=False):
    x,y,z=np.abs(p[:,0]),p[:,1],p[:,2];f=np.degrees(np.arctan2(x,z));atas=np.interp(f,[0,8,20,27,45,58,68,76,90],[.7675,.7695,.764,.752,.748,.757,.780,.835,.835])
    m=sm(-lembut,lembut,atas-y)*(1-sm(86-lembut*900,86+lembut*900,f))*(1-sm(.108,.113,x))*(1-sm(-4,4,f-np.interp(y,[.70,.755],[66,84])))*np.where(y<.72,sm(.03,.05,z),1)*sm(.655,.665,y)
    if jenis=='dagu': m*=1-sm(-5,5,f-np.interp(y,[.67,.70,.735,.77],[15,21,23,21]))
    if jenis=='janggutKecil': m=np.maximum(m*(1-sm(17,21,f))*sm(.751,.756,y)*.75,np.maximum(sm(-lembut,lembut,.0165*(1-(x/.036)**2)-(y-.672))*(x<.036)*sm(.02,.05,z),sm(0,.003,.0065-np.sqrt((x*.75)**2+(y-.719)**2))*(z>.05)*.7))
    if jenis=='kambing': m=np.maximum(m*np.maximum((1-sm(20,26,f))*sm(.748,.754,y),sm(0,.012,.712-y+.0009*np.maximum(0,f-20))),sm(0,.003,.0065-np.sqrt((x*.75)**2+(y-.719)**2))*(z>.05))
    if jenis in('tipis','tebal'): m*=(1-sm(17,23,f))*sm(.750,.756,y) if jenis=='tipis' else (1-sm(24,29,f))*sm(.738,.750,y)
    if not isi: m*=np.where(z>.05,sm(1-lembut*60,1+lembut*60,np.sqrt((x/.031)**2+((y-.7385)/.0085)**2)),1)
    return m

# goresan bulu brewok: baris pendek-pendek mengikuti arah tumbuh. [0] kuat goresan, [1] acak panjang tiap lajur
def _gores():
    fa=np.degrees(np.arctan2(q[:,0],z));tot=np.zeros(len(q));rn=np.random.default_rng(8);aj=rn.random((64,400))
    for lapis,(tg,lb) in enumerate(((.0105,2.7),(.0085,3.1))):
        br=np.floor(y/tg+lapis*.5).astype(int);v=y/tg+lapis*.5-br;c_=fa/lb+aj[br%64,7]*3+60+.35*np.sign(fa)*v;k=np.floor(c_).astype(int);e=c_-k-.5+(aj[(br+9*lapis)%64,k%400]-.5)*.45;tot=np.maximum(tot,(1-sm(.10,.24,np.abs(e)/(.35+.65*np.sin(np.pi*np.clip(v,0,1)))))*sm(0,.12,v)*(1-sm(.88,1,v)))
    return tot,aj[3,np.floor(fa/1.5+70).astype(int)%400]
GORES=_gores()

def helai(ti,jr,pipih=.62,ujung=.22):
    ti=np.asarray(ti,float);n=max(5,len(ti)+3);u=np.linspace(0,1,n);k=np.linspace(0,1,len(ti));f=np.stack([np.interp(u,k,ti[:,i]) for i in range(3)],1);f=nd.gaussian_filter1d(f,.9,axis=0,mode='nearest') if len(ti)>3 else f;R=np.interp(u,[0,.3,.72,1],np.array([.72,1,.85,ujung])*jr)
    a_=np.maximum(((f.min(0)-jr*1.8-lo)/h).astype(int),0);b_=np.minimum(((f.max(0)+jr*1.8-lo)/h).astype(int)+2,[len(a) for a in ax]);s=tuple(slice(i,j) for i,j in zip(a_,b_));dk=NOM[s].ravel()
    if not len(dk): return dk,np.zeros(0)
    p=G[dk];o=np.full(len(dk),9.)
    for a in range(n-1):
        A_,B=f[a],f[a+1];v=B-A_;s=np.clip((p-A_)@v/(v@v+1e-12),0,1);w=p-(A_+s[:,None]*v)
        if pipih<1: nz=((A_+B)/2-C)/E**2;nz/=np.linalg.norm(nz);w=w+((w@nz)*(1/pipih-1))[:,None]*nz
        o=np.minimum(o,(np.linalg.norm(w,axis=1)-(R[a]+s*(R[a+1]-R[a])))*pipih)
    return dk,o
NOM=np.arange(len(G)).reshape([len(a) for a in ax])
arah=lambda th,ph:np.array([np.sin(ph)*np.cos(th),np.sin(th),np.cos(ph)*np.cos(th)])      # th tinggi, ph 0 = depan
kulitK=lambda v,d=0:C+v*(1/nrm(v)+d)

_v=np.random.default_rng(5).normal(size=[len(a) for a in ax]);_v=nd.gaussian_filter(_v,2.3);DERAU=np.clip(.5+_v.ravel()/_v.std()*.38,0,1)            # gumpal acak untuk rambut keriting di belakang
PENUH=('rapi','sisir','kuncir','cepol','sanggul','belahTengah','gondrong','keriting','afro','acak','gimbal','gimbalPanjang','ombakPanjang','tirai','ikalLebat')                # belakang kepala tertutup rambut sampai tengkuk
def rambut(r,rng):
    gaya=r['gaya'];vol=r.get('volume') or 1.;gr=r.get('garisRambut');dalam=[]
    naikB={'mundur':.014,'tinggi':.010,'poni':-.004}.get(gr,0)
    def isi(t): return (nG-1-t)*.12
    batas=lambda a:np.interp(a,[0,40,60,90,180],[.930+naikB,.925+naikB*.8,.895,.866,.858])
    prof=[-.006,.002,.011,.03,.07];halus=.55;k_=.003
    blk=sm(96,108,aG)*(gaya in PENUH);S=np.maximum(isi((.045*sm(.885,.93,G[:,1])-.05*(1-sm(.87,.90,G[:,1])))*(1-blk)+.06*blk),(batas(aG)*(1-blk)+.752*blk)-G[:,1])
    def tambah(ti,jr,pipih=.62,ujung=.22,k=None):
        dk,o=helai(ti,jr,pipih,ujung)
        if len(dk): S[dk]=umin(S[dk],o,k or k_)
    def busur(z,a0,a1,naik,mundur,n=10,dasar=.002):
        L_=[]
        for t in np.linspace(0,1,n):
            a=np.radians(a0+(a1-a0)*t);zz=z-mundur*t-C[2];v=np.array([np.cos(a),np.sin(a),0.]);e=max(.05,1-abs(zz/(E[2]*1.02))**PK)**(1/PK)/nrm(v);L_.append(C+v*(e+dasar-.0135*sm(.45,1,t)+naik*np.sin(np.pi*min(1,t*.95+.12)))+[0,0,zz])
        return L_
    def alur(x0,naik,t0=50,t1=168,pusat=.25,n=9,dasar=.002):                               # helai dari dahi ke belakang
        L_=[]
        for t in np.linspace(0,1,n):
            a=np.radians(t0+(t1-t0)*t);v=np.array([x0*(1+.10*np.sin(np.pi*t)),np.sin(a)*.12,np.cos(a)*.12]);v/=np.linalg.norm(v);L_.append(kulitK(v,dasar+naik*np.exp(-((t-pusat)/.33)**2)-.010*sm(.75,1,t)))
        return L_
    def belakang(naik=.001,bawah=16):
        for a in(-64,-38,-13,13,38,64):
            tambah([kulitK(np.array([np.cos(l)*np.sin(np.radians(a)),np.sin(l),-np.cos(l)*np.cos(np.radians(a))]),naik-.0135*sm(50,18,np.degrees(l))) for l in np.radians(np.linspace(66,bawah,8))],.021,.6)
    def titik(n,thmin=18):                                                                    # titik merata di batok
        o=[]
        for i in range(n):
            th=np.arcsin(1-(i+.5)/n*(1-np.sin(np.radians(thmin))));v=arah(th,i*2.39996);p=kulitK(v)
            if p[1]>batas(np.degrees(np.arctan2(abs(p[0]),p[2])))+.004: o.append((v,p))
        return o
    bebas=False                                                                               # rambut panjang: batas tebal hanya di sekitar muka
    def sapu(arah_,vol,panjang=1.,z0=.088,z1=-.092,n=8):                                      # helai besar menyapu dari belahan ke seberang, lalu lapisan helai tipis di atasnya
        m=lambda L_:[p*[arah_,1,1] for p in L_]
        for i,z_ in enumerate(np.linspace(z0,z1,n)): d=1-i/(n-1);tambah(m(busur(z_,60+rng.uniform(-3,3),(138+16*panjang)+rng.uniform(-5,5),(.030*d+.008)*vol,.030+.030*d)),.0215,.7,.18)
        for z_,f_ in((z0-.002,.30),(z0-.004,.62),(z0-.018,.55)): tambah(m(busur(z_,60,(138+16*panjang),(.038*f_)*vol,.045)),.0195,.8,.2)          # isi rongga di bawah jambul
        for i,z_ in enumerate(np.linspace(z0+.004,z1+.02,n+1)): d=1-i/n;tambah(m(busur(z_,68+rng.uniform(-5,5),(132+16*panjang)+rng.uniform(-8,8),(.036*d+.010)*vol,.034+.034*d,dasar=.0085)),.0105,.85,.12,.0012)
        for z_ in np.linspace(.074,-.09,6): tambah(m(busur(z_,57,34+rng.uniform(-4,4),.004,.034,dasar=0)),.017)
    def ikal(v,p,R_,jr,naik):                                                                 # satu gelung ikal
        t=np.cross(v,rng.normal(size=3));t/=np.linalg.norm(t);w=np.cross(v,t);a0=rng.uniform(0,6.28);return [p+v*(naik+.006*np.sin(a*.7))+R_*(t*np.cos(a0+a)+w*np.sin(a0+a)) for a in np.linspace(0,4.4,7)]
    kk=lambda ph,th,d=0: kulitK(arah(np.radians(th),np.radians(ph)),d)                        # titik di kulit kepala: ph 0 depan (+ kiri tokoh), th tinggi
    LEPAS=[]                                                                                  # helai yang boleh jatuh ke dahi atau mencuat
    def gel(L_,amp,n,fase=0.):                                                                # helai bergelombang
        L_=np.asarray(L_,float);u_=np.linspace(0,1,14);L_=np.stack([np.interp(u_,np.linspace(0,1,len(L_)),L_[:,i]) for i in range(3)],1);L_=nd.gaussian_filter1d(L_,1.,axis=0,mode='nearest');tg=np.gradient(L_,axis=0);nr_=(L_-C)/E**2;sd=np.cross(tg,nr_);sd/=np.linalg.norm(sd,axis=1)[:,None]+1e-9;return L_+sd*(amp*np.sin(u_*n*2*np.pi+fase)*(.35+.65*u_))[:,None]
    def lepas(L_,jr,pipih=.8,ujung=.15,k=.0015): tambah(L_,jr,pipih,ujung,k);LEPAS.append(np.asarray(L_,float))
    if gaya=='botak': return None
    ar=r.get('arah') or 1
    if gaya=='sapuFade': sapu(ar,(1.15 if not r.get('penuh') else 1.0)*vol,.75);prof=[-.008,-.003,.006,.045,.10]
    if gaya=='sapuFade' and r.get('jatuh'): lepas([kk(-ar*10,64,.020),kk(ar*12,54,.022),kk(ar*28,42,.016),kk(ar*33,31,.010),kk(ar*29,23,.007)],.0125,.75,.08)
    if gaya=='sapuFade': pass
    elif gaya=='ombakFade':
        for i,z_ in enumerate(np.linspace(.092,-.09,8)): d=1-i/7;L_=[p*[ar,1,1] for p in busur(z_,128,48-26*d,.026*d+.012,.022,12)];tambah(gel(L_,.010,1.3,i*1.9),.0205,.8,.25,.0015)
        for i in range(9): a=np.linspace(-62,62,9)[i];lepas(ikal(arah(np.radians(58),np.radians(a)),kk(a,60-6*abs(a)/60,.012),.015,.0115,.010),.0108,1,.3)
        for j,(a,t0,t1) in enumerate(((58,52,27),(40,56,33),(22,60,39))): lepas(gel([kk(ar*(a-26),t0+8,.022),kk(ar*(a-12),t0,.022),kk(ar*a,(t0+t1)/2,.018),kk(ar*(a+6),t1,.012)],.008,1.1,j*1.3),.0135)
        prof=[-.008,-.003,.012,.045,.08]
    elif gaya in('ombakPanjang','tirai'):
        for z_ in np.linspace(.088,-.09,7):
            for a1 in(168,12): tambah(gel(busur(z_,90+(5 if a1>90 else -5),a1,.022,.028,12),.007,1.5,rng.uniform(0,6)),.0195,.8,.3,.0015)
        belakang(.004);bw=-26 if gaya=='ombakPanjang' else -6
        for sd in(-1,1):
            for j,a in enumerate((70,82,94,106,119,132,145,158,171)):
                b_=(bw+rng.uniform(-4,4)) if a>112 else (17);e=kk(sd*(a+5),b_,.012);L_=[kk(sd*(a-8),50,.012),kk(sd*(a-2),36,.014),kk(sd*a,22,.013),kk(sd*(a+1),8,.011),kk(sd*(a+3),b_+9,.007),e,e+arah(0,np.radians(sd*a))*.010+np.array([0,.006,0])];lepas(gel(L_,.0095,2.1,j*2.3),.0168 if a>92 else .0135,.72,.22,.0022)
        if gaya=='tirai':
            for sd in(-1,1): lepas([kk(sd*8,62,.020),kk(sd*20,52,.024),kk(sd*31,42,.020),kk(sd*36,32,.012),kk(sd*31,25,.008),kk(sd*25,28,.008)],.0115,.85,.3);lepas([kk(sd*22,58,.018),kk(sd*42,46,.020),kk(sd*53,32,.012),kk(sd*50,24,.008)],.0115,.85,.3)
        bebas='gel'
    elif gaya=='crop':
        S=np.maximum(isi(.02),batas(aG)-G[:,1])
        for th,n in((78,5),(64,11),(52,15)):
            for a in np.linspace(-100,100,n) if th<70 else np.linspace(0,288,n): tambah([kk(a,th+9,.003),kk(a+2,th,.008),kk(a+rng.uniform(-4,4),th-9,.003)],.0125,.75,.3,.0012)
        for x_ in np.linspace(-46,46,9): lepas([kk(x_*.8,55,.007),kk(x_*.95,46,.010),kk(x_+rng.uniform(-2,2),35.5+rng.uniform(-1,1.5),.004)],.0105,.75,.35,.0012)
        prof=[-.008,-.004,.007,.015,.018]
    elif gaya=='ikalPoni':
        for v,p in titik(62,42): tambah(ikal(v,p,.0135*rng.uniform(.85,1.2),.0105,.012),.0105,1,.4,.0010)
        for i,x_ in enumerate(np.linspace(-58,58,8)): sd=1 if i%2 else -1;lepas([kk(x_*.7,60,.014),kk(x_*.9,49,.017),kk(x_+4*sd,39,.014),kk(x_+2*sd,31,.009),kk(x_-6*sd,30,.008),kk(x_-6*sd,35,.010)],.0108,.9,.4)
        prof=[-.008,-.004,.014,.05,.08]
    elif gaya=='ikalLebat':
        for v,p in titik(78,14): tambah(ikal(v,p,.0165*rng.uniform(.85,1.25)*vol,.013,.016*vol),.0128,1,.35,.0012)
        for i,x_ in enumerate(np.linspace(-66,66,7)): sd=1 if i%2 else -1;lepas([kk(x_*.65,64,.018),kk(x_*.9,52,.026),kk(x_+7*sd,41,.022),kk(x_+4*sd,30,.012),kk(x_-7*sd,28,.010),kk(x_-9*sd,35,.012)],.0128,.95,.35)
        for sd in(-1,1):
            for a,t_ in((78,20),(92,14),(106,8),(122,0)): lepas([kk(sd*(a-8),46,.016),kk(sd*a,34,.024),kk(sd*(a+7),t_+10,.020),kk(sd*(a+2),t_,.014),kk(sd*(a-6),t_+4,.014)],.0128,.95,.35)
        prof=[-.004,.008,.028,.06,.10]
    elif gaya=='duri':
        for i,(v,p) in enumerate(titik(74,34)): d=v*.75+np.array([rng.uniform(-.35,.35)+.35*np.sign(v[0])*(abs(v[0])>.5),.55,rng.uniform(-.1,.35)]);d/=np.linalg.norm(d);lepas([p-v*.004,p+v*.008+d*.008,p+v*.010+d*.028,p+v*.008+d*.058],.0142,.9,.0)
        prof=[-.008,-.003,.012,.05,.10]
    elif gaya=='runcing':
        for i,z_ in enumerate(np.linspace(.088,-.09,8)): d=1-i/7;tambah([p*[-ar,1,1] for p in busur(z_,58,150,.030*d+.014,.02,12)],.0200,.8,.1,.0015)
        for j,(a,th,m_) in enumerate([(-70,52,20),(-52,62,24),(-30,70,24),(-10,74,26),(14,72,28),(34,64,30),(52,56,28),(66,46,24),(80,40,20),(-86,42,16),(-60,38,14)]): lepas([kk(ar*(a-m_),min(80,th+10),.016),kk(ar*(a-m_*.4),th+4,.022),kk(ar*a,th-6,.018),kk(ar*(a+m_*.5),th-15,.016)],.0165,.72,.04)
        for x_,t_ in((-34,37),(-16,36),(4,34),(22,31),(38,25)): lepas([kk(ar*(x_-24),60,.018),kk(ar*(x_-10),50,.020),kk(ar*x_,t_+6,.014),kk(ar*(x_+7),t_-4,.009)],.0125,.7,.04)
        prof=[-.008,-.003,.012,.05,.09]
    elif gaya in('cepak',): S=np.maximum(isi(.03),batas(aG)-G[:,1]);prof=[-.006,-.001,.006,.010,.012]
    elif gaya=='rapi':
        sapu(1 if rng.random()<.6 else -1,.8*vol)
        belakang()
    elif gaya in('fade','jambul','sisir','kuncir','cepol','sanggul'):
        nk=dict(fade=.022,jambul=.050,sisir=.014).get(gaya,.006)*vol;xs=np.linspace(-.075,.075,7) if gaya in('fade','jambul') else np.linspace(-.115,.115,9)
        for x0 in xs: tambah(alur(x0+rng.uniform(-.004,.004),nk*(1-(x0/.13)**2)*rng.uniform(.85,1.1),pusat=.14 if gaya!='sisir' else .3),.0205,.68)
        if gaya in('fade','jambul') and r.get('garisRambut')!='poni': S[:]=np.maximum(isi(.045*sm(.885,.93,G[:,1])-.05*(1-sm(.87,.90,G[:,1]))),batas(aG)-G[:,1]);sapu(1 if rng.random()<.6 else -1,(1.0 if gaya=='fade' else 1.7)*vol,.7)
        if gaya in('fade','jambul'): prof=[-.008,-.004,.004,.032,.085]
        else: belakang(0)
        if gaya=='sanggul': tambah([[0,.90,-.150],[0,.915,-.170],[0,.90,-.185]],.034,1,.9)
        if gaya=='cepol': tambah([[0,.945,-.105],[0,.968,-.125],[0,.975,-.132]],.034,1,.95);bebas='ikat'
        if gaya=='kuncir': tambah([[0,.90,-.140],[0,.895,-.170],[0,.86,-.186],[0,.80,-.182],[0,.75,-.170]],.022,1,.35)
        if gaya in('sanggul','kuncir'): bebas='ikat'
    elif gaya in('belahTengah','gondrong'):
        tb_=1.2 if gaya=='gondrong' else 1
        for z_ in np.linspace(.088,-.09,7):
            for a1 in(163,17): tambah(busur(z_,90+rng.uniform(-3,3)+(4 if a1>90 else -4),a1+rng.uniform(-4,4),.016*vol*tb_,.03),.021+rng.uniform(-.002,.002),.66)
        belakang(.004)
        if gaya=='gondrong':
            bebas='panjang'
            for a in np.linspace(100,260,11):
                v=arah(np.radians(24),np.radians(a));p=kulitK(v,.02);bw=.735+.018*np.cos(np.radians(a-180)*2)*-1;tambah([kulitK(arah(np.radians(58),np.radians(a)),.03),p+[0,.02,0],[p[0]*1.0,.82,p[2]*.98-.002],[p[0]*.92,.775,p[2]*.90-.004],[p[0]*.88,bw,p[2]*.90-.012]],.020,.7,.3)
    elif gaya in('keriting','fadeKeriting','afro'):
        af=gaya=='afro';t_=(.030 if af else .010)*vol;jr=.0185 if af else .0165;halus=.6
        for v,p in titik(120 if af else 85,20 if gaya!='fadeKeriting' else 40): p2=p+v*(t_*(.55+.45*sm(.3,.8,v[1]))+rng.uniform(-.002,.004)*vol);tambah([p2,p2+rng.normal(0,.004,3)],jr*.92,1,.9);tambah(ikal(v,p2,.0105*rng.uniform(.8,1.25),.0085,.0075),.0082,1,.35,.0008)
        prof=[-.004,.012,.028,.06,.1] if af else [-.006,.004,.016,.045,.08]
        if gaya=='fadeKeriting': prof=[-.008,-.004,.006,.05,.08]
        if af: bebas='afro'
    elif gaya in('acak','fadeAcak'):
        for v,p in titik(62,24 if gaya=='acak' else 42):
            d=v*.5+rng.normal(0,.45,3)+[0,.35,.25];d/=np.linalg.norm(d);n_=v@d;d=d-v*min(0,n_);tambah([p-v*.004,p+v*.010+d*.010,p+v*.014*vol+d*.030],.0165*rng.uniform(.85,1.15),.8,.2)
        prof=[-.006,.003,.014,.04,.07] if gaya=='acak' else [-.008,-.004,.006,.04,.07]
    elif gaya=='gimbal':
        for v,p in titik(64,22):
            t=np.cross(v,[0,1,0]);t/=np.linalg.norm(t)+1e-6;tr=np.cross(t,v)*-1;d=(tr+rng.normal(0,.25,3));L1=(.028+.008*(1-v[1]))*vol**.5;tambah([p,p+v*.013,p+v*.017+d*L1*.5,p+v*.010+d*L1],.0102,1,.8)
        prof=[.002,.014,.024,.04,.07];halus=.45;k_=.0015;bebas='gimbal'
    elif gaya=='gimbalPanjang':
        bebas='panjang';halus=.45;k_=.0015
        for x0 in np.linspace(-.105,.105,11): tambah(alur(x0,.008,pusat=.4,dasar=.004),.0115,.9)
        for a in np.linspace(98,262,17): v=arah(np.radians(26),np.radians(a));p=kulitK(v,.02);tambah([kulitK(arah(np.radians(60),np.radians(a)),.03),p+[0,.02,0],[p[0],.82,p[2]*.98-.003],[p[0]*.92,.765,p[2]*.92-.006],[p[0]*.90,.725+rng.uniform(-.012,.012),p[2]*.92-.012]],.0118,1,.7)
    elif gaya in('cornrow','kepang'):
        S=np.maximum(isi(.012),batas(aG)-G[:,1]);halus=.42;k_=.001
        for x0 in np.linspace(-.118,.118,13): tambah(alur(x0,.002,46,172,.4,11,.004),.0088,1,.7)
        prof=[-.004,.004,.012,.02,.03]
    elif gaya=='mohawk':
        S=np.maximum(isi(.02),batas(aG)-G[:,1])
        for x0 in(-.022,0,.022): tambah(alur(x0,.050*vol,48,172,.3),.019,.8)
        prof=np.array([-.006,-.003,.004,.05,.09])
    else: raise SystemExit('gaya rambut belum ada: '+gaya)
    if gr=='poni':
        for x0 in np.linspace(-.075,.075,7): v=lambda a,xx:(lambda u:u/np.linalg.norm(u))(np.array([xx,np.sin(np.radians(a))*.12,np.cos(np.radians(a))*.12]));tambah([kulitK(v(80,x0*.7),.006),kulitK(v(60,x0*.9),.012),kulitK(v(45,x0*1.02),.011),kulitK(v(35+rng.uniform(-2,2),x0*1.06),.007)],.0185,.6,.3)
    r['_lepas']=LEPAS;return S,prof,halus,bebas

FT=ImageFont.truetype([f for f in('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf','/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf') if os.path.exists(f)][0],200)
def nomor(no,cx,cy,tinggi):                                                                   # topeng angka di titik x,y badan (dibaca dari belakang)
    im_=Image.new('L',(420,240));d=ImageDraw.Draw(im_);bb=d.textbbox((0,0),no,font=FT);d.text((210-(bb[0]+bb[2])/2,120-(bb[1]+bb[3])/2),no,255,font=FT);a=np.asarray(im_)/255.;s=(bb[3]-bb[1])/tinggi
    return nd.map_coordinates(a,[120-(y-cy)*s,210-(q[:,0]-cx)*s],order=1,cval=0)

def warnai(r,u):
    KL=np.clip(hx(r['kulit'])*[1.02,.97,.90],0,255);RB=hx(r['rambut']);gl=KL.mean()<130;O=c.copy();rng=np.random.default_rng(3)
    O[kulit]=np.clip((c[kulit]/K0)**np.array([1.,.92,.86])*KL,0,255);gelap=1-lum/K0.mean();rb=kepala&(y>.735)&((y>.80)|(z<.03))&~((z>.06)&(y>.79)&(y<.875))&~((x>.1255)&(y<.832))
    t=np.where((y>.832)|((y>.795)&(x>.1)),sm(.07,.2,gelap),sm(.2,.42,gelap))*rb;pl=kepala&(y>.79)&(x>.072)&(x<.1235);t=np.where(pl,np.maximum(t,sm(.02,.06,np.abs(gelap))),t);ter=np.clip(.84+(lum-60)/500,.74,1.0);gy=r['gaya'];O=O*(1-t[:,None])+KL*.97*t[:,None]
    f_=np.degrees(np.arctan2(x,z));grs=sm(-.004,.004,y-np.interp(f_,[0,40,58,66,78,84,96,112,180],[.930,.925,.900,.865,.845,.79,.79,.745,.735])+.0012*der)*kepala*(1-((x>.1235)&(y<.838)&(f_<118)))
    kuat=dict(botak=.10,cepak=.88,fade=.80,sapuFade=.45 if r.get('penuh') is None else .95,ombakFade=.8,crop=.75,ikalPoni=.7,duri=.8,runcing=.85,fadeKeriting=.80,fadeAcak=.80,jambul=.85,mohawk=.5,cornrow=.62,kepang=.62).get(gy,1.)
    if gy in('sapuFade','ombakFade','crop','ikalPoni','runcing','duri','fade','fadeKeriting','fadeAcak','jambul','mohawk','cepak'): kuat=kuat*(.35+.65*sm(.765,.875,y))      # makin ke bawah makin tipis
    w=(grs*kuat)[:,None];O=O*(1-w)+RB*.92*w
    B=r.get('brewok');kb_=(B or {}).get('kuat',0)*u['brewok']
    if kb_>.02:
        fa=np.degrees(np.arctan2(q[:,0],z));bw=brewok(q+np.stack([0*y,-.0045*GORES[1],0*y],1),B['jenis'],.0035)*kepala;pk=np.clip((kb_-.42)/.3,0,1);dasar=bw*(.13+.17*min(1,kb_/.4)+.52*pk);gr=np.clip(brewok(q-np.stack([0*y,.004*GORES[1],0*y],1),B['jenis'],.002),0,1)*kepala*GORES[0]*(.55+.35*pk)*min(1,.35+kb_/.45)
        BW=hx(B['warna']);cr=np.clip(lum/K0.mean(),.6,1.06)[:,None];O=O*(1-dasar[:,None])+(BW*1.12+[10,6,3])*cr*dasar[:,None];O=O*(1-gr[:,None])+BW*.72*gr[:,None]
    if r.get('tahi'): tm=np.max([(1-sm(.0016,.0026,np.hypot(q[:,0]-tx,y-ty)))*(z>.04) for tx,ty in (r['tahi'] if isinstance(r['tahi'][0],list) else [r['tahi']])],0);O=O*(1-tm[:,None])+np.array([70,38,26.])*tm[:,None]
    if r.get('kumis') and u['brewok']>.5: bw=brewok(q,r.get('bentukKumis') or 'tipis',.002)*kepala*((.75 if r['bentukKumis']=='tebal' else .12)+.6*GORES[0]*(.4 if r['bentukKumis']=='tebal' else 1));O=O*(1-bw[:,None])+hx(r['kumis'])*bw[:,None]
    # baju
    BJ=hx(r['baju']);W1=hx(r['warnaPola']) if r.get('warnaPola') else BJ;W2=hx(r['warnaPola2']) if r.get('warnaPola2') else W1;po=r.get('pola');xx=np.clip(q[:,0],-.078,.078);kf=np.broadcast_to(BJ,(len(q),3)).copy()
    garis=lambda s,l,isi=.5:sm(-.05,.05,np.sin(s/l*np.pi)/2-(.5-isi));lp=(r.get('lebarPola') or 13)/13.
    cam=lambda m,w_:kf*(1-m[:,None])+w_*m[:,None]
    if po=='belang': s=np.where(lengan,garis(sudut+22.5,45),garis(xx+.0135*lp,.027*lp));kf=cam(s,W1)
    elif po=='jarum': kf=cam(np.where(lengan,0,sm(.93,.985,np.cos((xx)/(.016*lp)*np.pi*2/2)**2)),W1)
    elif po=='catur': a_=np.where(lengan,sudut/26,xx/.021+.5);kf=cam(sm(-.12,.12,np.sin(a_*np.pi)*np.sin(y/.021*np.pi)),W1)
    elif po=='garisDada': kf=cam(sm(.0,.003,.011-np.abs(y-.552))*~lengan,W1)
    elif po=='dada': kf=cam(sm(.0,.003,.024-np.abs(y-.545))*~lengan,W1)
    elif po=='salib': kf=cam(np.maximum(sm(0,.003,.016-np.abs(y-.55)),sm(0,.003,.013-np.abs(q[:,0]-.022)))*~lengan,W1)
    elif po=='zigzag': kf=cam(sm(0,.003,.009-np.abs(y-.55-.012*np.abs((xx/.026)%2-1)))*~lengan,W1);kf=cam(sm(0,.003,.006-np.abs(y-.532-.012*np.abs((xx/.026)%2-1)))*~lengan,W2)
    elif po in('ombak','ombakSamar','cakrawala'): kf=cam(garis(y+.006*np.sin(q[:,0]*70),.018,.42)*(.9 if po=='ombak' else .55),W1)
    elif po=='loreng': kf=cam(sm(.1,.4,np.sin(q[:,0]*95+np.sin(y*70)*1.6)*np.sin(y*85+z*40))*.75,W1)
    elif po=='anyam': kf=cam(garis(y+xx,.012,.22)*(np.abs(y-.55)<.03)*~lengan,W1)
    elif po=='samar': kf=cam(garis(xx+y*.5,.012)*.45,W1)
    if r.get('warnaLengan'): kf=np.where(lengan[:,None],hx(r['warnaLengan']),kf)
    if r.get('warnaSisi'): kf=np.where((~lengan&(np.abs(z+.005)<.017)&(x>.05)&(y<.56))[:,None],hx(r['warnaSisi']),kf)
    if u['nomor'] and str(r.get('nomor') or ''):
        m=nomor(str(r['nomor']),0,.525,.082)*(z<-.01)*~lengan
        if r.get('dasarNomor'): kf=cam(sm(.0,.003,.05-np.maximum(x,np.abs(y-.525)))*(z<-.01)*~lengan,hx(r['dasarNomor']))
        kf=cam(m,hx(r['warnaNomor']))
    lem=lambda a:np.clip(a[:,None],.4,1.12);O[kaus]=(kf*lem(bay))[kaus];O[celana]=(hx(r['celana'])*lem(bay))[celana];O[kaki]=(hx(r['kausKaki'])*lem(np.clip(bay,.72,1.05)))[kaki];O[hijau]=hx(r['warnaKerah'])*np.clip(c[hijau].mean(1)/58,.75,1.15)[:,None]
    sl=np.median(lum[sepatu]);O[sepatu]=(hx(r['sepatu'])*np.clip(lum/sl,.45,1.15)[:,None])[sepatu];kb=kulit&(y<.70)&((y>.55)|(y<.33))&((y<.655)|(z<.02));O[kb]=O[kb]*.12+KL*.95*.88 if not r.get('sama') else KL
    T=A.copy();T[ada]=np.clip(O,0,255);T=T[_i[0],_i[1]];kk=np.arange(-RR,RR+1);T[JJ[0]-RR:JJ[0]+RR+1,JJ[1]-RR:JJ[1]+RR+1]=np.clip(RB*np.interp((kk+RR)/(2*RR),[0,.45,1],[.5,.92,1.22])[:,None]+np.interp((kk+RR)/(2*RR),[0,.6,1],[0,2,14])[:,None],0,255)[None];return T

def bentuk(p,n,r,u):
    nk=np.stack([np.bincount(ke,n[:,i]) for i in range(3)],1);nk/=np.linalg.norm(nk,axis=1)[:,None]+1e-12;n=nk[ke]          # satu arah per titik, supaya sambungan tidak retak
    o=p.copy().astype(float);H=(p[:,1]>.655)&(np.abs(p[:,0])<.15);e=nrm(o-C);k=H&(p[:,1]>.905)&(e>1);w=sm(.905,.925,p[k][:,1])[:,None];o[k]=o[k]*(1-w)+(C+(o[k]-C)/e[k][:,None])*w
    x,y,z=np.abs(p[:,0]),p[:,1],p[:,2];kp=r['kepala'];wj=r['wajah'];tl=1-sm(.105,.118,x);rh=(1-sm(.735,.83,y))*tl
    rahang=-.05+.35*(kp.get('rahang') or 0)*u['kepala']**-4-.8*(kp.get('lancip') or 0)*(1-sm(.69,.74,y))-.4*(kp.get('tirus') or 0)-.10*u['pipi']*(1-sm(.68,.75,y));o[H,0]*=(1+rahang*rh)[H]
    dg=(1-sm(.69,.735,y))*sm(.03,.09,z);o[H,1]-=((.05*(kp.get('dagu') or 0)+.16*(kp['tinggi']-1)-.016*u['pipi'])*dg)[H]
    pi=np.exp(-(((x-.062)/.026)**2+((y-.757)/.024)**2))*sm(.04,.08,z);tb=.0125*u['pipi']+.05*(kp.get('pipi') or 0)*np.exp(0)-.006*(wj.get('cekung') or 0)*u['kerut'];o[H]+=((n*pi[:,None])*tb)[H]
    a,b_,d=wj['hidung'];a=1+(a-1)*u['hidung'];d=1+(d-1)*u['hidung'];hd=np.exp(-((p[:,0]/.024)**2+((y-.79)/.022)**2)**2)*sm(.112,.122,z)
    if u['hidung']<.6: o[H,2]-=(.006*hd)[H]
    o[H,2]+=(.0075*np.clip(d-1.2,-.6,1)*hd)[H];o[H,1]-=(.004*np.clip((wj.get('ujung') or 0),-1,1.2)*hd)[H];o[H,0]*=(1+np.clip(.42*(a-1.05),-.12,.32)*hd)[H]
    kup=sm(.112,.122,x)*(y>.75)*(y<.87);te=(r.get('telinga') or 1)-1.12;o[H,0]+=(np.sign(p[:,0])*(x-.112)*te*1.2*kup)[H]
    o[H,0]*=1+(kp['lebar']-1)*1.5
    B=r.get('brewok');kb=(B or {}).get('kuat',0)*u['brewok']
    if kb>.6: tb=brewok(p,B['jenis'],.006,True)*H*(1-sm(.77,.81,y));mu=np.sqrt((p[:,0]/.05)**2+((y-.738)/.028)**2);tb*=np.where(z>.05,.25+.75*sm(.7,1.25,mu),1);o+=n*((.0062 if r.get('janggut') else .003)*tb)[:,None]
    ks=u['kurus']*(1+.35*(r.get('gemuk') or 0));bd=sm(.40,.43,y)*(1-sm(.585,.625,y))*(1-sm(.075,.095,x));o[:,0]*=1+(ks-1)*bd;o[:,2]*=1+(ks-1)*bd        # badan saja; tangan dan kaki tetap supaya kena bola
    return o
def besar(p,u): s=u['kepala'];w=sm(.655,.70,p[:,1])*(np.abs(p[:,0])<.2);return p*(1-w[:,None])+(PV+(p-PV)*s)*w[:,None]

def lapisMuka(P3,n1,k4):                                                                      # lapisan muka baru: jala rapat tanpa lubang, mengikuti kulit wajah
    X,Y=np.meshgrid(np.linspace(110,890,79),np.linspace(180,960,79));gx=k4[0]+X/1000*(k4[1]-k4[0]);gy=k4[3]-Y/1000*(k4[3]-k4[2]);d=(P3[:,2]>.035)&(n1[:,2]>.15);dd,i=cKDTree(P3[d][:,:2]).query(np.stack([gx.ravel(),gy.ravel()],1),k=5);w=1/(dd+3e-4);z=nd.gaussian_filter(((P3[d][i][...,2]*w).sum(1)/w.sum(1)).reshape(X.shape),1.);m=(sm(.016,.024,np.abs(gx))*(1-sm(.030,.040,np.abs(gy-.8136)))) if abs(k4[3]-k4[2])>.1 else 0;z=z*(1-m)+nd.gaussian_filter(z,2.2)*m+.0016+.0003*m          # bidang mata lebih mulus supaya lingkarnya tidak bersudut
    dy,dx=np.gradient(z);sx=gx[0,1]-gx[0,0];sy=gy[1,0]-gy[0,0];n=np.stack([-dx/sx,-dy/sy,np.ones_like(z)],-1).reshape(-1,3);n/=np.linalg.norm(n,axis=1)[:,None];m=X.shape[1];a=(np.arange(m-1)[:,None]*m+np.arange(m-1)).ravel();F=np.concatenate([np.stack([a,a+m,a+1],1),np.stack([a+1,a+m,a+m+1],1)]);return np.stack([gx,gy,z],-1).reshape(-1,3),n,np.stack([X.ravel(),Y.ravel()],1)/1000,F
def halusMata(P2):                                                                          # lekuk rongga mata Ronaldo diratakan; matanya digambar di lapisan muka
    nn=ke.max()+1;X=np.zeros((nn,3));X[ke]=P2;F=ke[I];ed=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);ed=np.concatenate([ed,ed[:,::-1]]);ax_=np.abs(X[:,0]);w=(sm(.012,.020,ax_)*(1-sm(.080,.095,ax_))*sm(.762,.775,X[:,1])*(1-sm(.850,.870,X[:,1]))*(X[:,2]>.05))[:,None];d=(w[ed[:,0],0]>0);A_=coo_matrix((np.ones(d.sum()),(ed[d,0],ed[d,1])),(nn,nn)).tocsr();n=np.maximum(np.asarray(A_.sum(1)).ravel(),1);B=diags(1/n)@A_
    for _ in range(120): X=X+w*.6*((B@X)-X)*(w>0)
    for sd in(-1,1):                                                                          # bidang mata: permukaan lengkung mulus dari kulit di sekelilingnya
        r=np.hypot(X[:,0]-sd*.0428,X[:,1]-.8136);f=lambda i:np.stack([np.ones(len(i)),X[i,0],X[i,1],X[i,0]**2,X[i,1]**2,X[i,0]*X[i,1]],1);c_=np.flatnonzero((r>.027)&(r<.042)&(X[:,2]>.07)&(X[:,0]*sd>.024));k_,*_=np.linalg.lstsq(f(c_),X[c_,2],rcond=None);i=np.flatnonzero((r<.034)&(X[:,2]>.05));m=1-sm(.027,.034,r[i]);X[i,2]=X[i,2]*(1-m)+(f(i)@k_)*m
    return X[ke]
def halusPelipis(X):                                                                           # bekas garis rambut Ronaldo di dahi dan pelipis
    k=ke;n=k.max()+1;V=np.zeros((n,3));V[k]=X;V0=V.copy();e=np.sort(np.concatenate([k[I[:,[0,1]]],k[I[:,[1,2]]],k[I[:,[2,0]]]]),1);e=np.unique(e[e[:,0]!=e[:,1]],axis=0);A=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr();dg=np.maximum(np.asarray(A.sum(1)).ravel(),1)[:,None];x=np.abs(V[:,0]);y,z=V[:,1],V[:,2];w=(np.maximum(sm(.070,.088,x)*sm(.775,.800,y),sm(.872,.890,y))*(1-sm(.112,.118,x)*(y<.862)*(z<.03))*(x<.2))[:,None]
    for i in range(160): V=V+(A@V/dg-V)*w*(.62 if i%2==0 else -.58)
    nv=normal(V,k[I]);V=V0+nv*((V-V0)*nv).sum(1)[:,None];return V[k]
def halusBatok(X):                                                                             # lekukan dan benjolan di batok belakang diratakan
    k=ke;n=k.max()+1;V=np.zeros((n,3));V[k]=X;V0=V.copy();e=np.sort(np.concatenate([k[I[:,[0,1]]],k[I[:,[1,2]]],k[I[:,[2,0]]]]),1);e=np.unique(e[e[:,0]!=e[:,1]],axis=0);A=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr();dg=np.maximum(np.asarray(A.sum(1)).ravel(),1)[:,None];ax_=np.abs(V[:,0]);kp=sm(.112,.118,ax_)*sm(-.060,-.045,V[:,2])*(V[:,1]<.842);w=(sm(.012,-.02,V[:,2])*sm(.690,.715,V[:,1])*(1-kp)*(ax_<.2))[:,None]
    for i in range(140): V=V+(A@V/dg-V)*w*(.62 if i%2==0 else -.60)
    for i in range(12): V=V+(A@V/dg-V)*w*.5
    w=(sm(.010,-.02,V[:,2])*sm(.655,.685,V[:,1])*(1-sm(.765,.800,V[:,1]))*(1-kp)*(ax_<.2))[:,None]           # tengkuk: bekas tepi rambut lama
    for i in range(70): V=V+(A@V/dg-V)*w*.6
    nv=normal(V,k[I])
    for i in range(6): nv=nv*.4+(A@nv/dg)*.6
    nv/=np.linalg.norm(nv,axis=1)[:,None]+1e-12;V=V0+nv*((V-V0)*nv).sum(1)[:,None]                         # maju mundur saja, tidak bergeser, supaya kulit tidak melipat
    return V[k]
def ikutAcuan(ac,P2,n1,T,r):
    bl=ac.bl;penuh=bool(r.get('penuh') or r['gaya'] in PENUH) if bl is None or bl.botak else bl.penuh;gundul=bl is not None and ac.botak;sg=I[(P2[I][:,:,1].min(1)>.72)&(np.abs(P2[I][:,:,0]).max(1)<.1245)];bs=np.array([[i/4,j/4,(4-i-j)/4] for i in range(5) for j in range(5-i)]);sp=(bs@P2[sg]).reshape(-1,3);sn=(bs@n1[sg]).reshape(-1,3);sn/=np.linalg.norm(sn,axis=1)[:,None]+1e-12
    if ac.sp: sp,sn=tambalTelinga(sp,sn,P2,P)
    _,un=np.unique(np.round(sp/.0018),axis=0,return_index=True);sp=sp[un];sn=sn[un];tk=cKDTree(sp)
    def jarak(p): d,i=tk.query(p,k=6);w=1/(d+1e-5);j=(w*np.einsum('nkj,nkj->nk',p[:,None]-sp[i],sn[i])).sum(1)/w.sum(1);return np.where((d[:,0]>.018)&((j>-.01)|(nrm(p-C)>1.04)),np.maximum(j,d[:,0]*.95),j)
    if ac.sp: ac.pelat(64);ac.sp.siap(ac,bl,P2)
    if gundul: return selesaiAcuan(ac,P2,T,*ac.pelat(N),False,[])
    S=np.full(len(G),.03);dl_=.72-(.34*(1-sm(.90,.97,G[:,1])) if ac.sp else 0);dk=np.flatnonzero((nG>dl_)&(nG<1.75));jd=jarak(G[dk]);S[dk],_=ac.lapisan(G[dk],jd,penuh);S[nG<=dl_]=.02          # tengkuk ramping: batas dalam kotak rambut ikut masuk
    kp_=P2[(np.abs(P2[:,0])>.1165)&(P2[:,1]>.745)&(P2[:,1]<(.875 if ac.cara==1 else .842))&((ac.cara==1)|(P2[:,2]>-.055))]
    if ac.sp: kp_=P2[_telinga(P,.006)];kp_=kp_+ac.lengkung(kp_)[0]-ac.lengkung(kp_,False)[0]                               # letak telinga sesudah digeser mengikuti gambar
    S=S if ac.sp and ac.sp.gimbal and ac.sp.V[ac.sp.kuping[0],ac.sp.kuping[1]-25:ac.sp.kuping[1]+25].mean()>.4 else np.maximum(S,.0075-cKDTree(kp_).query(G,distance_upper_bound=.03)[0].clip(0,.03)-(.04*(1-sm(-.052,-.036,G[:,2])) if ac.panjang or bl is not None else 0));S=S if bl is None or ac.panjang else np.maximum(S,np.where(np.abs(G[:,0])>.108,.0060-cKDTree(kp_[:,1:]).query(G[:,1:],distance_upper_bound=.03)[0].clip(0,.03),-9))          # serpihan rambut di sisi luar kuping
    S=S if r['gaya']=='ombakPanjang' or ac.panjang or ac.sp else np.maximum(S,np.abs(G[:,0])-.114-.06*sm(.795,.82,G[:,1]));S=np.maximum(S,(.842 if ac.cara==3 else .836)+(.040*(1-sm(-.045,.0,G[:,2]))*sm(.075,.10,np.abs(G[:,0])) if bl is None else 0)-G[:,1]-(0 if bl is None else .2*(1-sm(-.05,-.02,G[:,2])))) if ac.cara>1 and not penuh and not ac.sp else S;V=nd.gaussian_filter(S.clip(-.03,.03).reshape([len(a) for a in ax]),.6)
    if ac.cara>1: V[[0,-1]]=.03;V[:,0]=.03;V[...,0]=.03                                        # rambut yang mentok batas kotak ditutup
    if ac.sp and not ac.sp.gimbal and not ac.panjang:                                          # gumpalan kecil berleher tipis di atas kepala (tampak melayang) dibuang
        d_=V<0;o_=nd.binary_erosion(d_);l_,n_=nd.label(o_)
        if n_>1:
            u_=np.bincount(l_.ravel());u_[0]=0;b_=l_==u_.argmax();yy_=(lo[1]+h*np.arange(V.shape[1]))[None,:,None];k_=o_&~b_&(u_[l_]<60)&(yy_>.94)
            if k_.any(): kt_=np.ones((3,3,3));e_,_n=nd.label(nd.binary_erosion(d_,kt_));u_=np.bincount(e_.ravel());u_[0]=0;V=np.where(nd.binary_dilation(k_,kt_,iterations=7)&~nd.binary_dilation(e_==u_.argmax(),kt_),np.maximum(V,.004),V);print('gumpalan dibuang',int(k_.sum()),flush=True)
    ac.Vh=V;ac.lo,ac.h=lo,h;hv,hf,_,_=marching_cubes(V,0);hv=hv*h+lo
    if np.sum(np.cross(hv[hf[:,1]]-hv[hf[:,0]],hv[hf[:,2]]-hv[hf[:,0]])*(hv[hf].mean(1)-C))<0: hf=hf[:,::-1]
    hf=hf[~((jarak(hv)<-.004-(.016*sm(.835,.865,hv[:,1]) if ac.sp else 0))&((nrm(hv-C)<.97) if ac.panjang else True))[hf].all(1)];from scipy.sparse.csgraph import connected_components as cc_;_,lb=cc_(coo_matrix((np.ones(len(hf)*2),(np.r_[hf[:,0],hf[:,1]],np.r_[hf[:,1],hf[:,2]])),(len(hv),)*2),directed=False);bn=np.bincount(lb[hf[:,0]],minlength=lb.max()+1);hf=hf[bn[lb[hf[:,0]]]>1500];pk,inv=np.unique(hf,return_inverse=True);hv=hv[pk];hf=inv.reshape(-1,3)
    hl=penuh and ac.cara>1 and bl is None;M_,R_=ac.pelat(N);w1,b1=ac.lengkung(hv,False);uh=ac.uv(w1,2);h0=hv;hv=ac.naik(w1,b1);hn=normal(hv,hf)
    if hl:
        ub,sa=ac.uvBelakang(h0);bl=(h0[hf][:,:,2].mean(1)<.004)&(np.ptp(sa[hf],1)<3)&(hn[hf][:,:,2].mean(1)<.22);v_,iv=np.unique(hf[bl],return_inverse=True);sb=np.intersect1d(v_,hf[~bl]);ac.helai(R_,r['gaya'],(sa[sb],(ub[sb,1]*ac.H-655)/330,uh[sb]));hf=np.r_[hf[~bl],iv.reshape(-1,3)+len(hv)];hv=np.r_[hv,hv[v_]];hn=np.r_[hn,hn[v_]];uh=np.r_[uh,ub[v_]]                  # belakang memakai helai sendiri
    if bl is not None: R_,ub,f_,v_=ac.bakar(h0,w1,hf,N);hv=hv[v_];hn=hn[v_];hf=f_;uh=np.stack([(2+ub[:,0])/3,ub[:,1]],1)
    return selesaiAcuan(ac,P2,T,M_,R_,penuh,[(hv,hf,hn,uh)])
def selesaiAcuan(ac,P2,T,M_,R_,penuh,bagian):
    bl=ac.bl
    if ac.sp and ac.adaBrewok:                                                                 # gambar depan: di bawah garis dagu sewarna brewok, bukan warna leher
        Hm,Wm=ac.muka.shape[:2];Ym,Xm=np.mgrid[0:Hm,0:Wm];L_=nd.gaussian_filter(ac.A.mean(2),2);gm=np.roll(L_,-4,0)-np.roll(L_,4,0);tm=ac.dagu-20-130*(np.abs(Xm-400)/200)**2;pt_=nd.binary_dilation((ac.A.min(2)>165)&(np.ptp(ac.A,axis=2)<45)|~ac.K,iterations=9);gm=np.where((np.abs(Ym-tm)<28+14*(np.abs(Xm-400)/200))&~pt_,gm,-99);bm=gm.argmax(0).astype(float);cm=np.arange(240,561);sh_=gm[:,cm].max(0)>-99;bm[cm]=np.interp(cm,cm[sh_],nd.median_filter(bm[cm][sh_],9)) if sh_.any() else ac.dagu          # kolom di luar rahang ikut garis dagu terdekat
        bm=np.interp(np.arange(Wm),cm,nd.gaussian_filter1d(nd.median_filter(bm[cm],41),8));bm=ac.garisDagu if ac.garisDagu is not None else bm;kd_=0 if ac.sp.lebat else 7
        if ac.sp.wBrewok is not None: m_=(Ym>bm[None]-15)&(Ym<bm[None]-4)&(np.abs(Xm-400)<80);ac.sp.wBrewok=.65*ac.sp.wBrewok+.35*np.median(ac.A[m_],0)
        lb_=np.where(ac.K[int(ac.dagu)-110])[0];lb_=min(160,.5*(lb_[-1]-lb_[0])-45) if ac.sp.lebat and len(lb_) else 160          # brewok tipis: warna rata tidak naik ke sisi rahang
        km=(sm(-10+kd_,-2+kd_,Ym-bm[None])*(1-sm(lb_,lb_+35,np.abs(Xm-400))))[...,None];ac.muka=ac.muka*(1-km)+(ac.sp.wBrewok if ac.sp.wBrewok is not None else ac.rata)*km
    if ac.sp and ac.adaBrewok:                                                                 # bekas mulut (digambar terpisah) dibersihkan dari sisa kumis yang melebur
        Hm,Wm=ac.muka.shape[:2];Ym,Xm=np.mgrid[0:Hm,0:Wm];gi=nd.binary_opening((ac.A.min(2)>165)&(np.ptp(ac.A,axis=2)<45)&(np.abs(Xm-400)<140)&(Ym>640)&(Ym<ac.dagu-90),iterations=4);l_,n_=nd.label(gi)
        if n_: u_=np.bincount(l_.ravel());u_[0]=0;gi=l_==u_.argmax();gi=nd.binary_dilation(np.roll(nd.binary_dilation(gi,iterations=13),6,0),np.ones((1,37)));km=nd.gaussian_filter(gi.astype(float),3)[...,None];ac.muka=ac.muka*(1-km)+ac.rata*km
    if ac.sp and ac.adaBrewok=='janggutKecil':                                                  # bayangan rahang di sekitar janggut bukan janggut
        L_=nd.gaussian_filter(ac.muka.mean(2),1)/ac.rata.mean();l_,n_=nd.label((L_<.60)&(Ym>ac.dagu-130));u_=np.bincount(l_.ravel());u_[0]=0;gi=nd.binary_dilation(u_[l_]>40,iterations=5);km=(sm(-105,-85,Ym-ac.dagu)*(1-nd.gaussian_filter(gi.astype(float),2)))[...,None];ac.muka=ac.muka*(1-km)+ac.rata*km
    if ac.sp and ac.adaBrewok: M_=np.asarray(Image.fromarray(ac.muka.clip(0,255).astype('u1')).resize((M_.shape[1],M_.shape[0]),Image.LANCZOS)).astype(float)
    # peta badan di sekitar kepala: samping disambung dari tepi gambar
    tk_=(lambda y:sm(.865,.88,y)) if ac.cara==1 else(lambda y:np.maximum(sm(.832,.846,y),1-sm(-.064,-.050,z)));q2=q;y2=y
    if ac.cara>1 or bl is not None:                                                       # warna fade mengikuti letak kulit sesudah dibentuk, supaya petak yang bersebelahan sama
        i_=np.flatnonzero(kepala);d_,k_=cKDTree(P).query(q[i_],k=4,workers=2);a_=1/(d_+1e-5);q2=q.copy();q2[i_]+=((P2-P)[k_]*a_[...,None]).sum(1)/a_.sum(1)[:,None]
        if bl is not None: mq=peta(P2,U,I[P[I][:,:,1].max(1)>.65],N)[0][ada];ok=~np.isnan(mq[:,0])&(np.linalg.norm(mq-q,axis=1)<.05);q2[ok]=mq[ok]                    # letak tiap titik cat yang sebenarnya, supaya tepi rambut di tengkuk tidak menetes
        y2=q2[:,1]
    pq,bb_=ac.lengkung(q2)
    if ac.sp:                                                                                 # di atas telinga jala ditarik panjang waktu telinga digeser: letak catnya diambil dari jala yang sudah digeser, supaya gradasi tidak bergerigi
        mv=peta(ac.lengkung(P2)[0],U,I[P[I][:,:,1].max(1)>.65],N)[0][ada];o_=np.isnan(mv[:,0])|(np.linalg.norm(np.nan_to_num(mv)-pq,axis=1)>.04);jw=(sm(.066,.082,np.abs(q2[:,0]))*sm(.785,.805,q2[:,1])*(np.abs(q2[:,0])<.2)*~o_)[:,None];pq=pq*(1-jw)+np.nan_to_num(mv)*jw
    ye=pq[:,1]+ac.angkat*(bb_-1);ct=np.stack([ac.ambil(ac.muka[...,i],pq,None) for i in range(3)],1);w=(sm(-.02,.035,z-.05*(1-sm(.70,.76,y))+(.11*sm(.862,.885,y)*(1-sm(.075,.10,x))*sm(-.012,.012,z) if ac.cara>1 else 0))*sm(.655,.668,y)*(x<.2)*(1-sm(.121,.127,x)*sm(.735,.75,y)*(1-tk_(y))))[:,None];t=T[ada];T=T.copy();tl=(sm(.121,.127,x)*sm(.735,.75,y)*(1-tk_(y)))[:,None];e=ac.tepi(pq);g_=(np.maximum(sm(.735,.752,y)*(1-sm(-.015,.01,z)),sm(.86,.90,y)) if penuh else (sm(.82,.90,y)*.75 if ac.cara==1 else sm(.800,.874,y2)*.96)*(1-sm(.0,.05,z)))[:,None];e=e*(1-g_)+(ac.rambut if penuh else ac.fade)*g_;a_=(sm(.735,.752,y) if penuh else sm(.765,.80,y))[:,None];sk=ac.kulit*.93;e=e*a_+sk*(1-a_)
    if bl is not None: zq=q2[:,2];wb=((1-sm(-.062,.020,zq))*sm(.668,.700,y))[:,None];tg_=(sm(.1095,.1130,x)*sm(.740,.752,y)*(1-sm(.806,.822,y))*sm(-.052,-.040,z))[:,None];e=e*(1-wb)+bl.warnaKulit(bl.sisi(ac.px(pq),zq))*wb;e=e*(1-tg_)+ac.kulit*.93*tg_
    if ac.sp:                                                                                 # samping dan belakang langsung dari gambarnya, menurut arah kulit
        nh=normal(P2,I,ke);nq=np.nan_to_num(peta(nh,U,I[P[I][:,:,1].max(1)>.65],N)[0][ada]);nz=nq[:,2];e=ac.sp.kulitSamping(pq,nq,ac.rata,ye);t=np.where((kulit&(y>.60))[:,None],ac.rata*np.clip(t.mean(1)/ac.rata.mean(),.95,1.02)[:,None],t);e=e*(1-tg_)+ac.rata*tg_
        if not ac.sp.botak: ky,kx=ac.sp.kuping;Vt=ac.sp.V if getattr(ac,'gradasi',False) else ac.sp.V|(nd.binary_dilation(ac.sp.tel,iterations=12)&(np.arange(len(ac.sp.V))[:,None]<ky-50)&ac.sp.V[int(ky-128)][None]);vt=nd.map_coordinates(nd.gaussian_filter(Vt.astype(float),6),ac.sp.letak(pq),order=1);dt=cKDTree(P[_telinga(P,.004)]).query(q,distance_upper_bound=.07)[0];tv=np.where((P[:,2]>-.020)|(P[:,1]<.800),_telinga(P,.004),_telinga(P,.011)).astype(float);tn=np.zeros(ke.max()+1);np.maximum.at(tn,ke,tv);ai=np.nan_to_num(peta(np.repeat(tn[ke][:,None],3,1),U,I[P[I][:,:,1].max(1)>.65],N)[0][ada][:,0]);rk=(sm(.4,.7,vt)*(1-sm(.036,.052,np.minimum(dt,.07)))*(1-sm(.62,.86,ai))*sm(.745,.755,y)*(1-(1-sm(.813,.819,y))*sm(-.032,-.022,z))*(1-sm(.02,.03,z))*(x>.08)*(1-sm(.010,.018,nd.map_coordinates(ac.Vh,((q2-lo)/h).T,order=1,cval=.03))))[:,None];e=np.where(rk>0,e*(1-rk)+(ac.rambut*.62 if ac.gimbal else ac.sp.warnaRambut(np.where(rk>0,pq,0),pq[:,2]))*rk,e)                 # pangkal telinga yang di gambar tertutup rambut: sewarna rambut, bukan kulit
        if ac.gimbal and not ac.sp.botak: vg=nd.map_coordinates(nd.gaussian_filter(nd.binary_erosion(ac.sp.V,iterations=9).astype(float),6),ac.sp.letak(pq),order=1);rg=(sm(.45,.75,vg)*sm(.745,.760,y)*(1-sm(.62,.86,ai))*(1-sm(.030,.052,z))*(x>.07)*(1-sm(.004,.011,nd.map_coordinates(ac.Vh,((q2-lo)/h).T,order=1,cval=.03))*sm(-.02,.0,z)))[:,None];e=e*(1-rg)+ac.rambut*.62*rg                 # sela antar-gimbal: kulit kepala di bawahnya sewarna rambut, bukan jendela kulit
        kb_=(1-sm(.765,.785,y))*(ac.sp.lebat);jk_=(1-sm(.700,.715,y))*(ac.adaBrewok=='janggutKecil');w=(np.maximum(sm(.50,.74,nz)*(1-kb_)+sm(.60,.74,nz)*kb_,sm(.25,.45,nz)*jk_)*sm(-.02,.035,z-.05*(1-sm(.70,.76,y)))*sm(.655,.668,y)*(x<.2)*(1-sm(.110,.118,x)*sm(.735,.75,y)*(1-tk_(y))))[:,None];jr=YM-(ac.dagu-520)*SK+.002+np.clip(.055-pq[:,2],0,.09)*.70;bw_=1-(1-sm(-.009,-.002,ye-jr))*(1-sm(.050,.070,pq[:,2]));w=w*bw_[:,None]          # gambar depan tidak turun ke bawah rahang
    v=((kepala&(y>.655))*sm(.655,.67,y))[:,None]*(1-tl);t=t*(1-v)+e*v;tc=t*(1-w)+ct*w
    if ac.sp: gt=((ct.mean(1)<t.mean(1))[:,None]*ct+(ct.mean(1)>=t.mean(1))[:,None]*t);mt=(4*w*(1-w))*kb_[:,None]*.85;tc=tc*(1-mt)+gt*mt                 # di sambungan brewok yang tampil helai yang lebih gelap, supaya tidak bolong
    if ac.sp and ac.sp.wBrewok is not None: ub=(sm(.040,.056,z)*sm(.646,.654,y)*(1-sm(.668,.682,y)))[:,None];tc=tc*(1-ub)+ac.sp.wBrewok*ub                 # telapak dagu
    T[ada]=tc;T=T[_i[0],_i[1]];hs=v[:,0]
    F=P2[I];nf=np.cross(F[:,1]-F[:,0],F[:,2]-F[:,0]);nf/=np.linalg.norm(nf,axis=1)[:,None]+1e-12;depan=(nf[:,2]>.30)&(F[:,:,1].min(1)>.662)&(F[:,:,2].min(1)>-.03+.09*(F[:,:,1].min(1)<.705))&(np.abs(F[:,:,0]).max(1)<.2)
    if ac.sp:                                                                                 # muka depan berhenti sebelum gambarnya melar; warnanya disamakan di garis sambung
        depan&=((nh[I][:,:,2].min(1)>(np.where((F[:,:,1].max(1)<.768)&(np.abs(F[:,:,0]).min(1)>.05),.72,.60) if ac.sp.lebat else .60))&((F[:,:,2].min(1)>.0)|(F[:,:,1].min(1)>.89))&((np.abs(F[:,:,0]).max(1)<.112)|(F[:,:,1].min(1)>.88)|(F[:,:,1].max(1)<.75)))|(F[:,:,1].max(1)<.69);Fl,bf=ac.lengkung(P2);Fl=Fl+np.stack([bf*0,ac.angkat*(bf-1),bf*0],1);Fl=Fl[I];depan&=~((Fl[:,:,2].min(1)<.066)&(Fl[:,:,1].min(1)<YM-(ac.dagu-520)*SK+.002+np.clip(.055-Fl[:,:,2].min(1),0,.09)*.70))
        from scipy.sparse.csgraph import connected_components as cc_;kk=ke[I];_,lb=cc_(coo_matrix((np.ones(2*depan.sum()),(np.r_[kk[depan,0],kk[depan,1]],np.r_[kk[depan,1],kk[depan,2]])),(ke.max()+1,)*2),directed=False);bn=np.bincount(lb[kk[depan,0]],minlength=lb.max()+1);depan&=bn[lb[kk[:,0]]]>400
        n_=ke.max()+1;a_=np.zeros(n_,bool);b_=np.zeros(n_,bool);hp=F[:,:,1].max(1)>.65;a_[kk[depan]]=1;b_[kk[~depan&hp]]=1;vb=np.flatnonzero((a_&b_)[ke]&np.isin(np.arange(len(P2)),I[~depan&hp]));vb=vb[P2[vb,1]>.705];pb,_=ac.lengkung(P2[vb]);wr=np.stack([ac.ambil(ac.muka[...,i],pb,None) for i in range(3)],1);uu=np.round(U[vb]*N-.5).astype(int).clip(0,N-1);bd=wr-T[uu[:,1],uu[:,0]];o_=np.abs(bd).max(1)<140;qb=P2[vb][o_];bd=np.median(bd[o_][cKDTree(qb).query(qb,k=9)[1]],1);t=T[ada];T=T.copy();T[ada]=t+(rataSambungan(t,q2,qb,bd)-t)*(hs*bw_)[:,None];T=T[_i[0],_i[1]]
    w0,b0=ac.lengkung(P2);uv_=ac.uv(w0,1);w0=haluskan(w0,P,ke,I,normal,ulang=3,dekat=.028) if ac.sp else w0;w0=ac.masukkan(w0,P2,lo,h,None,P,ke,I) if ac.sp and hasattr(ac,'Vh') else w0;w0=profil(w0,ac.sp,P) if ac.sp else w0;w0=ratakanLipatan(w0,P,ke,I) if ac.sp else w0;w0=ac.kubah(w0,w0[:,2]) if ac.botak else w0;return ac.naik(w0,b0),np.concatenate([T,M_,R_],1),bagian,(depan,uv_)

def anting(P2,warna,bentuk=None):                                                            # anting di cuping kedua telinga: cincin, atau 'mutiara' (bola kecil)
    B=[];a=np.linspace(0,2*np.pi,25)[:-1];b=np.linspace(0,2*np.pi,9)[:-1];A_,B_=np.meshgrid(a,b,indexing='ij');ro,ri=.0100,.0024
    for sd in(-1,1):
        t=P2[_telinga(P,.006)&(P[:,0]*sd>0)];lo_=t[t[:,1]<t[:,1].min()+.007].mean(0)
        if bentuk=='mutiara':
            i,j=np.meshgrid(np.arange(9),np.arange(16),indexing='ij');n=np.stack([np.sin(i*np.pi/8)*np.cos(j*np.pi/8),np.cos(i*np.pi/8),np.sin(i*np.pi/8)*np.sin(j*np.pi/8)],-1).reshape(-1,3);v=n*.0078+lo_+[sd*.0026,.0040,.0030];i,j=(k.ravel() for k in np.meshgrid(np.arange(8),np.arange(16),indexing='ij'));q=lambda i,j:i*16+j%16;F=np.concatenate([np.stack([q(i,j),q(i+1,j),q(i+1,j+1)],1),np.stack([q(i,j),q(i+1,j+1),q(i,j+1)],1)]);c=np.cross(v[F[:,1]]-v[F[:,0]],v[F[:,2]]-v[F[:,0]]);F=F[np.linalg.norm(c,axis=1)>1e-9];c=np.cross(v[F[:,1]]-v[F[:,0]],v[F[:,2]]-v[F[:,0]]);F=F if (c*n[F[:,0]]).sum()>0 else F[:,::-1];B.append((v,F,n,np.tile([(JJ[1]+.5)/N/3,(JJ[0]+.5)/N],(len(v),1))));continue
        x=(ro+ri*np.cos(B_))*np.cos(A_);y=(ro+ri*np.cos(B_))*np.sin(A_);z=ri*np.sin(B_);n=np.stack([np.cos(B_)*np.cos(A_),np.cos(B_)*np.sin(A_),np.sin(B_)],-1).reshape(-1,3);v=np.stack([x,y,z],-1).reshape(-1,3);g=np.radians(50)*sd;R_=np.array([[np.cos(g),0,np.sin(g)],[0,1,0],[-np.sin(g),0,np.cos(g)]]);v=v@R_.T+lo_-[0,.0055,0];n=n@R_.T
        i,j=np.meshgrid(np.arange(24),np.arange(8),indexing='ij');q=lambda i,j:((i%24)*8+j%8).ravel();F=np.concatenate([np.stack([q(i,j),q(i+1,j),q(i+1,j+1)],1),np.stack([q(i,j),q(i+1,j+1),q(i,j+1)],1)]);c=np.cross(v[F[:,1]]-v[F[:,0]],v[F[:,2]]-v[F[:,0]]);F=F if (c*n[F[:,0]]).sum()>0 else F[:,::-1];B.append((v,F,n,np.tile([(JJ[1]+.5)/N/3,(JJ[0]+.5)/N],(len(v),1))))
    return B
def racik(id_,resep,keluar):
    nama,_,um=id_.partition('@');um=um or 'kini';r={**resep[nama],**DULU.get(nama,{}).get(um,{})};u=dict(UMUR[um]);u['nomor']=True;rng=np.random.default_rng(sum(map(ord,nama)))
    if um!='kini': r['topi']=r.get('topi') if um=='muda' else None
    fa=os.path.join(AKAR,'bola/alat/acuan',nama+'.png');uj_=None
    if r.get('ujung') and os.path.exists(fa): fa,uj_=ujung.bersihkan(fa)          # ujung pirang dilepas dulu, dipasang lagi sebagai butiran 3D
    Acuan.tambal=Samping.tambal=r.get('tambal');Acuan.hidungTurun=r.get('hidungTurun',0);Acuan.sudutMulut=r.get('sudutMulut',0);Acuan.alisTitik=r.get('alisTitik');Acuan.telingaTitik=r.get('telingaTitik');Acuan.brewokPutih=bool(r.get('brewokPutih'));Acuan.gigiRapat=bool(r.get('gigiRapat'));Acuan.rahangMulai=r.get('rahangMulai',0);Samping.paletRambut=r.get('paletRambut') or False;Samping.rambutTinggi=bool(r.get('rambutTinggi'));Samping.polos=bool(r.get('polos'));Samping.gradasi=bool(r.get('gradasi'));Samping.tepiHalus=bool(r.get('tepiHalus'));Samping.sudutDepan=r.get('sudutDepan',2.7)
    ac=Acuan(fa,P,0,r.get('cara',1),r.get('panjang'),bool(r.get('alisLepas')),bool(r.get('aksen')),Belakang(fa[:-4]+'.belakang.png',r.get('panjang'),**(r.get('belakang') or {})) if os.path.exists(fa[:-4]+'.belakang.png') else None,r.get('cermin')) if um=='kini' and os.path.exists(fa) else None        # muka disamakan dengan gambar kiriman user
    if ac and ac.bl is not None: ac.bl.samakan(ac,r['gaya'] not in('gimbalPanjang','cornrow'));ac.gimbal=r['gaya']=='gimbalPanjang';ac.kepang=r['gaya']=='cornrow' and bool(r.get('panjang'));ac.rata=ac.kulit*1.;ac.adaBrewok=(r.get('brewok') or {}).get('jenis',False);r['sama']=1;ac.sp=Samping(fa[:-4],ac.dagu,np.where(ac.K.sum(1)>25)[0][0],ac.bl.penuh,r.get('panjang'),ac.bl.tonjol,botak=ac.bl.botak,gimbal=ac.gimbal,rapi=bool(r.get('tengkukRapi'))) if os.path.exists(fa[:-4]+'.samping0.png') else None
    if ac: ac.lajur=r.get('lajur',13);ac.keriput=bool(r.get('keriput'));ac.gradasi=bool(r.get('gradasi'));ac.tebal=r.get('tebal',1.);ac.depanKuping=r['gaya']=='gimbalPanjang' and not r.get('belakangKuping')
    if ac: ac.bintik=bool(r.get('bintik'));ac.kerut=float(r.get('kerut') or 0);ac.alisAtas=min([v[1] for v in r.get('alisTitik') or [[0,405]]])
    if ac and ac.sp: ac.sp.garis=bool(r.get('garis'));ac.sp.kupingLepas=bool(r.get('kupingLepas'))
    if ac: r['kulit']='#%02x%02x%02x'%tuple(int(v) for v in np.clip(ac.kulit/[1.02,.97,.90],0,255));r['rambut']='#%02x%02x%02x'%tuple(int(v) for v in ac.rambut);r['kepala']=dict(lebar=1,tinggi=1);r['telinga']=1.12;r['tahi']=None;r['kumis']=None;r['wajah']={**r['wajah'],'hidung':[1.05,1.2,1.2],'cekung':0,'ujung':0}
    T=warnai(r,u);P2=bentuk(P,Nr,{**r,'brewok':None} if ac else r,u);n1=normal(P2,I,ke);S=None if ac else rambut(r,rng);bagian=[]
    if ac: P2=halusMata(P2);P2=halusBatok(P2) if ac.cara>1 or ac.bl is not None else P2;P2=haluskan(halusPelipis(ac.sp.rapikanBatok(P2)),P,ke,I,normal) if ac.sp else P2;n1=normal(P2,I,ke);P2,T,bagian,depan=ikutAcuan(ac,P2,n1,T,r)
    if uj_: bagian=bagian+ujung.pasang(uj_,ac.sp,fa[:-4]+'.samping.npy',P2,[q[0] for q in bagian],[(JJ[1]+.5)/N/3,(JJ[0]+.5)/N],ac.angkat);k_=max(3,RR);T[JJ[0]-k_:JJ[0]+k_+1,JJ[1]-k_:JJ[1]+k_+1]=hx('#e3ab5c');shutil.rmtree(os.path.dirname(fa))
    if ac and r.get('anting'): bagian=bagian+anting(P2,r['anting'],r.get('antingBentuk'));k_=max(3,RR);T[JJ[0]-k_:JJ[0]+k_+1,JJ[1]-k_:JJ[1]+k_+1]=hx(r['anting'])
    if S:
        S,prof,halus,bebas=S;sg=I[(P2[I][:,:,1].min(1)>.80)&(np.abs(P2[I][:,:,0]).max(1)<.1245)];bs=np.array([[i/5,j/5,(5-i-j)/5] for i in range(6) for j in range(6-i)]);sp=(bs@P2[sg]).reshape(-1,3);sn=(bs@n1[sg]).reshape(-1,3);sn/=np.linalg.norm(sn,axis=1)[:,None]+1e-12;_,un=np.unique(np.round(sp/.0018),axis=0,return_index=True);sp=sp[un];sn=sn[un];tk=cKDTree(sp)
        def jarak(p): d,i=tk.query(p,k=6);w=1/(d+1e-5);return (w*np.einsum('nkj,nkj->nk',p[:,None]-sp[i],sn[i])).sum(1)/w.sum(1)
        ye=G[:,1]-.022*sm(.03,.07,G[:,2])*sm(.06,.095,np.abs(G[:,0]));
        if r.get('garisRambut')=='poni': ye=ye+.028*sm(.05,.08,G[:,2])*(1-sm(.07,.095,np.abs(G[:,0])))
        dk=np.flatnonzero((S<.02)&(nG>.72));S[nG<=.72]=.02;jd=jarak(G[dk]);lim=np.interp(ye[dk],[.862,.88,.91,.945,.96],prof);az=aG[dk]
        if r['gaya'] in PENUH: lim=np.where(az>96,np.maximum(lim,np.interp(G[dk,1],[.750,.775,.84,.90],[-.004,.005,.012,.015])*sm(96,112,az)-.01*(1-sm(96,112,az))),lim)
        if r['gaya'] in PENUH:                                                                # alur helai / gumpal di belakang kepala
            sa=np.degrees(np.arctan2(G[dk,0],-G[dk,2]));rl=.5+.5*np.cos(np.radians(sa*20)) if r['gaya'] not in('keriting','afro','acak','gimbal','ikalLebat') else DERAU[dk]
            lim=lim-(.0055 if r['gaya'] not in('keriting','afro','acak','gimbal') else .0085)*(1-rl)**1.6*sm(108,122,az)*(1-sm(.90,.93,G[dk,1]))
        if bebas=='panjang': lim=np.where(az>88,np.maximum(lim,.05*sm(88,100,az)),lim)
        if bebas=='ikat': pb=dict(cepol=[[0,.945,-.105],[0,.975,-.132]],sanggul=[[0,.90,-.150],[0,.905,-.18]],kuncir=[[0,.90,-.140],[0,.86,-.186],[0,.75,-.170]])[r['gaya']];sg_=np.concatenate([np.linspace(pb[i],pb[i+1],8) for i in range(len(pb)-1)]);db=cKDTree(sg_).query(G[dk])[0];lim=np.maximum(lim,.12*(1-sm(.036,.050,db))-.02*sm(.04,.05,db))
        if bebas=='gimbal': lim=lim+.012*sm(80,100,az)
        if r.get('_lepas'): db=cKDTree(np.concatenate([nd.zoom(l,(4,1),order=1) for l in r['_lepas']])).query(G[dk],distance_upper_bound=.03)[0];lim=np.maximum(lim,.05*(1-sm(.013,.019,np.minimum(db,.03)))-.006*sm(.013,.019,np.minimum(db,.03)))
        S[dk]=np.maximum(S[dk],(jd-lim)*.8);V=nd.gaussian_filter(S.reshape([len(a) for a in ax]),halus);hv,hf,_,_=marching_cubes(V,0);hv=hv*h+lo
        if np.sum(np.cross(hv[hf[:,1]]-hv[hf[:,0]],hv[hf[:,2]]-hv[hf[:,0]])*(hv[hf].mean(1)-C))<0: hf=hf[:,::-1]
        hf=hf[~(jarak(hv)<-.005)[hf].all(1)] if bebas not in('panjang','gel') else hf;pk,inv=np.unique(hf,return_inverse=True);hv=hv[pk];hf=inv.reshape(-1,3);hn=normal(hv,hf);ce=nd.map_coordinates(nd.gaussian_filter(V,4.5)-V,((hv-lo)/h).T,order=1);a_,b_=np.quantile(ce,[.04,.9]);cw=np.clip((ce-a_)/(b_-a_),0,1);bagian.append((hv,hf,hn,np.stack([(JJ[1]+(cw*1.8-.9)*RR)/N,np.full(len(hv),JJ[0]/N)],1)))
    P3=besar(P2,u);n1=normal(P3,I,ke);gs=np.linalg.norm(P3-P,axis=1)>1e-6;N2=Nr+(n1-n0);wn=((1-sm(-.005,.030,P[:,2]))*sm(.640,.665,P[:,1])*(np.abs(P[:,0])<.2)*(1-sm(.112,.118,np.abs(P[:,0]))*(P[:,1]>.745)*(P[:,1]<.86)))[:,None] if ac and ac.bl is not None else 0;wn=np.maximum(wn,(np.maximum(sm(.070,.088,np.abs(P[:,0]))*sm(.775,.800,P[:,1]),sm(.872,.890,P[:,1]))*(1-sm(.112,.118,np.abs(P[:,0]))*(P[:,1]<.862)*(P[:,2]<.03))*(np.abs(P[:,0])<.2))[:,None]) if ac and ac.sp else wn;N2=N2*(1-wn)+n1*wn;N2/=np.linalg.norm(N2,axis=1)[:,None]+1e-12;N2=np.where(gs[:,None],N2,Nr)
    if ac and ac.sp: h_=((P[:,1]>.655)&(np.abs(P[:,0])<.2))[:,None];N2=np.where(h_,arahHalus(n1,P,ke,I),N2)
    if ac and ac.sp: v_,t_=lipatan(P,ke,I);b_=(P[:,1]>.67)&(P[:,1]<.775)&(P[:,2]>.045)&(np.abs(P[:,0])<.10)&~v_;d_,i_=cKDTree(P3[b_]).query(P3[v_],k=14);N2[v_]=(N2[b_][i_]*np.exp(-(d_/.005)**2)[...,None]).sum(1);N2/=np.linalg.norm(N2,axis=1)[:,None]+1e-12;f_=P3[I[t_]];balik=np.zeros(len(I),bool);balik[t_[np.cross(f_[:,1]-f_[:,0],f_[:,2]-f_[:,0])[:,2]<=0]]=1
    else: balik=np.zeros(len(I),bool)
    if ac: r_=np.hypot(np.abs(P[:,0])-.0428,P[:,1]-.8136);m=((1-sm(.036,.044,r_))*(P[:,2]>.05))[:,None];N2=N2*(1-m)+n1*m;N2/=np.linalg.norm(N2,axis=1)[:,None]+1e-12
    mP2=P3[II]+N2[II]*(.0018 if ac else .0008)
    g=json.loads(json.dumps(g0));mk=g['nodes'][MK];mu=mk['extras']['muka'];wj=r['wajah'];s=u['kepala'];kl=[]
    for k in mu['alis']:
        k=np.array(k,float);td=(k[:,1]+k[:,2])/2;tb=(k[:,2]-k[:,1])/2*.80*np.clip(wj.get('alis') or 1,.6,1.45)*u['alis'];rt=td.mean();td=rt+(td-rt)*np.clip((.62 if u['mata']<1.15 else .40)+.25*(wj.get('alisLengkung') or 0)+.25*(wj.get('alisMiring') or 0),.2,1)+6-14*(wj.get('alisTinggi') or 0)-(26 if u['mata']>1.15 else 8 if u['mata']>1.05 else 0);xk=k[:,0].mean()+(k[:,0]-k[:,0].mean())*np.clip(wj.get('alisPanjang') or 1,.85,1.08)*(.84 if u['mata']>1.15 else 1);kl.append(np.stack([xk,td-tb,td+tb],1).round(1).tolist())
    mu['alis']=kl;KL=np.clip(hx(r['kulit'])*[1.02,.97,.90],0,255);mu['kulit']=[int(v) for v in KL];mu['lipat']=[int(v*.68) for v in KL];mu['warnaAlis']=int((r['wajah'].get('alisWarna') or r['rambut'])[1:],16)
    em=u['mata']*np.clip(1+((wj.get('mata') or 1)-.95)*.55,.93,1.08);mu['mata']=[[a,b_,round(R*em,1)] for a,b_,R in mu['mata']];mu['pupil']=[[a,b_,round(R*em*(1.04 if em>1.08 else 1),1)] for a,b_,R in mu['pupil']];mu['iris']=wj.get('iris') or('#3a2318' if KL.mean()>130 else '#2c1a12');mu['bibir']=dict(warna=wj['bibir'],tebal=round(float(np.clip((wj.get('bibirTebal') or 1)-.75,0,.7)*(.75 if u['mata']>1.1 else 1)),2))
    if ac: mu['alis']=ac.kolAlis((24,12,4));mu['kulit']=[int(v) for v in (ac.rata if ac.sp else ac.kulit)];mu['lipat']=[int(v*.72) for v in ac.kulit];mu['warnaAlis']=int('%02x%02x%02x'%tuple(int(v) for v in ac.warnaAlis),16);mu['iris']='#33292a';ac.data(mu);mu['kotak']=[*mu['kotak'][:2],mu['kotak'][2]+ac.angkat,mu['kotak'][3]+ac.angkat]
    mk['extras']['tokoh']=dict(id=id_,nama=r['nama'],umur=um,skala=round(float((r.get('skala') or 1)*u['skala']),4),raut=r.get('raut') or 'neutral')
    if s!=1: a,b_,d,e=mu['kotak'];mu['kotak']=[PV[0]+(a-PV[0])*s,PV[0]+(b_-PV[0])*s,PV[1]+(d-PV[1])*s,PV[1]+(e-PV[1])*s]
    mz=np.array(mu['z'],float);
    nx=mz.shape[1];lx,ly,oy=mu['langkah'];X_,Y_=np.meshgrid(np.arange(nx)*lx,np.arange(mz.shape[0])*ly+oy);k4=mu['kotak'];gx=k4[0]+X_/1000*(k4[1]-k4[0]);gy_=k4[3]-Y_/1000*(k4[3]-k4[2]);dp=P3[:,2]>.03;d_,i_=cKDTree(P3[dp][:,:2]).query(np.stack([gx.ravel(),gy_.ravel()],1),k=4);w_=1/(d_+1e-4);zb=(P3[dp][i_][...,2]*w_).sum(1)/w_.sum(1);zl=P[P[:,2]>.03];gx0=-.1+X_/1000*.2;gy0=.88-Y_/1000*.2;d_,i_=cKDTree(zl[:,:2]).query(np.stack([gx0.ravel(),gy0.ravel()],1),k=4);w_=1/(d_+1e-4);za=(zl[i_][...,2]*w_).sum(1)/w_.sum(1);mu['z']=(mz*s+nd.gaussian_filter((zb-za*s).reshape(mz.shape),1.5)).round(5).tolist()
    PA,NA,UA,JA,WA,IA=[P3],[N2],[U],[J],[W],[I];UM=LAMA['TEXCOORD_0'];NM=N2[II];FM=MI;JM=LAMA['JOINTS_0'];WM=LAMA['WEIGHTS_0'].astype(float)/(255. if LAMA['WEIGHTS_0'].dtype=='u1' else 1)
    if ac:
        depan,ud=depan;v_,iv=np.unique(I[depan&~balik],return_inverse=True);IA=[I[~depan&~balik],iv.reshape(-1,3)+len(P3)];UA=[U*[1/3,1],ud[v_]];PA.append(P3[v_]);NA.append(N2[v_]);JA.append(J[v_]);WA.append(W[v_])
        if ac.sp: N_,kb,qk,nk=kulitKuping(N2,P3,P,ke,I);NA[0]=N_;ix=np.arange(len(P3));ix[qk]=len(P3)+len(v_)+np.arange(len(qk));IA[0]=np.where(kb[:,None],ix[I],I)[~depan&~balik];PA.append(P3[qk]);NA.append(nk);UA.append(U[qk]*[1/3,1]);JA.append(J[qk]);WA.append(W[qk])
        k4=mu['kotak'];mP2,NM,UM,FM=lapisMuka(P3,n1,k4);JM=np.tile([iK,0,0,0],(len(mP2),1));WM=np.tile([1.,0,0,0],(len(mP2),1))
    for hv,hf,hn,hu in bagian: IA.append(hf+sum(map(len,PA)));PA.append(besar(hv,u) if s==1 else PV+(hv-PV)*s);NA.append(hn);UA.append(hu);JA.append(np.tile([iK,0,0,0],(len(hv),1)));WA.append(np.tile([1,0,0,0],(len(hv),1)))
    baru=bytearray();bv=[];ac=[]
    def taruh(d):
        while len(baru)%4: baru.append(0)
        bv.append(dict(buffer=0,byteOffset=len(baru),byteLength=len(d)));baru.extend(d);return len(bv)-1
    def bb(w): a=np.concatenate(w) if isinstance(w,list) else w;a=a/np.maximum(a.sum(1),1e-9)[:,None];k=np.floor(a*255).astype(int);s_=255-k.sum(1);o=np.argsort(-(a*255-k),1);r_=np.argsort(o,1);return k+(r_<s_[:,None])          # bobot 1 byte, jumlahnya tetap pas 255
    def uk(a): a=np.concatenate(a) if isinstance(a,list) else a;return ((a*65535).round(),'<u2',True) if a.min()>=0 and a.max()<=1 else (a,'<f4',False)
    def tb(a,dt,ty,mm=False,nr=False):
        a=np.ascontiguousarray(a).astype(dt);d=dict(bufferView=taruh(a.tobytes()),componentType={'<f4':5126,'<u2':5123,'<u4':5125,'u1':5121}[dt],**({'normalized':True} if nr else {}),count=a.size if ty=='SCALAR' else len(a),type=ty)
        if mm: d.update(min=a.min(0).tolist(),max=a.max(0).tolist())
        ac.append(d);return len(ac)-1
    cc=np.concatenate;g['meshes'][0]['primitives'][0].update(attributes=dict(POSITION=tb(cc(PA),'<f4','VEC3',True),NORMAL=tb(cc(NA),'<f4','VEC3'),TEXCOORD_0=tb(*uk(UA)[:2],'VEC2',nr=uk(UA)[2]),JOINTS_0=tb(cc(JA),'u1','VEC4'),WEIGHTS_0=tb(bb(WA),'u1','VEC4',nr=True)),indices=tb(cc(IA),'<u2' if sum(map(len,PA))<65535 else '<u4','SCALAR'))
    g['meshes'][mk['mesh']]['primitives'][0].update(attributes=dict(POSITION=tb(mP2,'<f4','VEC3',True),NORMAL=tb(NM,'<f4','VEC3'),TEXCOORD_0=tb(UM,'<f4','VEC2'),JOINTS_0=tb(JM,'u1','VEC4'),WEIGHTS_0=tb(bb(WM),'u1','VEC4',nr=True)),indices=tb(FM,'<u2','SCALAR'))
    g['skins'][0]['inverseBindMatrices']=tb(IB,'<f4','MAT4');e=io.BytesIO();Image.fromarray(T.clip(0,255).astype('u1')).save(e,'JPEG',quality=90,subsampling=0);g['images'][0]=dict(mimeType='image/jpeg',bufferView=taruh(e.getvalue()))
    while len(baru)%4: baru.append(0)
    g['materials'][0]['name']='badan';g['nodes'][[i for i,n in enumerate(g['nodes']) if n.get('mesh')==0][0]]['name']='badan';g.update(accessors=ac,bufferViews=bv,buffers=[dict(byteLength=len(baru))]);j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4);f=os.path.join(keluar,id_.replace('@','--')+'.glb')
    open(f,'wb').write(struct.pack('<III',0x46546C67,2,28+len(j)+len(baru))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(baru),0x004E4942)+bytes(baru));return f
def _satu(a):
    t=time.time()
    try: return a[0],None,time.time()-t if racik(*a) else 0
    except BaseException as e: return a[0],repr(e),0
if __name__=='__main__':
    from multiprocessing import Pool
    RS=json.load(open(sys.argv[1]));os.makedirs(sys.argv[2],exist_ok=True);D=[]
    for a in sys.argv[3:]: n,s,um=a.partition('@');D+=[k+s+um for k in RS] if n=='semua' else [a]
    with Pool(min(4,len(D))) as p: H=list(p.imap_unordered(_satu,[(d,RS,sys.argv[2]) for d in D],chunksize=1))
    for i,e,_ in H:
        if e: print('GAGAL',i,e)
    print(len(H),'tokoh, gagal',sum(1 for x_ in H if x_[1]),'· rata-rata %.1f dtk'%(sum(x_[2] for x_ in H)/len(H)))
