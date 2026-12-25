# Jas pelatih: potongan baju terpisah (jas, kemeja, dasi, celana panjang) yang ikut tulang badan. Semua tokoh bola badannya sama, jadi satu pola cocok untuk siapa pun.
#   python3 bola/alat/pahat/jas.py <masuk.glb> <keluar.glb> [warna.json]        warna: {"jas","kemeja","dasi","celana","sepatu","kancing"}
# Caranya: bentuk kain dihitung sebagai ruang padat di luar badan lalu dikuliti; bobot tulangnya disalin dari badan terdekat; bagian badan yang tertutup kain dibuang supaya tidak menyembul.
import sys,json,struct,io,re;sys.dont_write_bytecode=True
import numpy as np, racik as R
from racik import sm,hx,nd,cKDTree,marching_cubes,normal
from PIL import Image
from scipy.sparse import coo_matrix,diags
WARNA=dict(jas='#2b3244',kemeja='#f3efe6',dasi='#8a2f35',celana='#2b3244',sepatu='#2a201c',kancing='#15181f')
P,Nb,W,J,n=R.P,R.Nr,R.W,R.J,R.nmj;B=np.linalg.inv(R.IB.reshape(-1,4,4).transpose(0,2,1))[:,:3,3]
punya=lambda *k:(W*np.isin(J,[i for i,s in enumerate(n) if any(a in s for a in k)])).sum(1)
wa=punya('Arm','Hand');wt=punya('Hand');BD=(P[:,1]<.665)&(np.abs(P[:,0])<.3)
Hk=.004;LO=np.array([-.244,.03,-.128]);AX=[np.arange(LO[i],v,Hk) for i,v in enumerate((.2441,.684,.092))];G=np.stack(np.meshgrid(*AX,indexing='ij'),-1).astype('f4');X,Y,Z=G[...,0],G[...,1],G[...,2];AXx=np.abs(X)
smin=lambda a,b,k:(lambda h:b*(1-h)+a*h-k*h*(1-h))(np.clip(.5+.5*(b-a)/k,0,1))
def rantai(pt,rr,p=None):                                                                    # pipa berbelok yang jari-jarinya berubah; sekaligus letak sepanjang pipa
    p=np.stack([AXx,Y,Z],-1) if p is None else p;d=np.full(p.shape[:-1],9.,'f4');s=np.zeros(p.shape[:-1],'f4');pt=np.array(pt,float);L=np.r_[0,np.cumsum(np.linalg.norm(np.diff(pt,axis=0),axis=1))]
    for i in range(len(pt)-1):
        v=pt[i+1]-pt[i];t=((p-pt[i])@v)/(v@v);tc=np.clip(t,0 if i else -.4,1 if i<len(pt)-2 else 1.6);e=np.linalg.norm(p-pt[i]-tc[...,None]*v,axis=-1)-np.interp(L[i]+tc*(L[i+1]-L[i]),L,rr);k=e<d;d=np.where(k,e,d);s=np.where(k,L[i]+tc*(L[i+1]-L[i]),s)
    return d,s/L[-1]
def lof(t,xx=X):                                                                                # badan: irisan lonjong per tinggi  [y, lebar, belakang, depan]
    t=np.array(t,float);rx,b,f=[np.interp(Y,t[:,0],t[:,i]) for i in(1,2,3)];zc=(b+f)/2;rz=(f-b)/2;return ((np.abs(xx)/rx)**2.5+(np.abs(Z-zc)/rz)**2.5)**(1/2.5)*np.minimum(rx,rz)-np.minimum(rx,rz)
JR=cKDTree(R.q[R.kaus|R.hijau]).query(P)[0]<.0025                                          # titik kaus saja (tanpa leher)
def luar(m=P[:,1]<.70):                                                                                     # jarak ke permukaan badan asli
    d=np.full(X.shape,.05,'f4');T=cKDTree(P[m]);k=(Y>.43)&(AXx<.2);q=G[k];e,i=T.query(q,k=6,distance_upper_bound=.05);ok=np.isfinite(e[:,0]);i=np.where(np.isfinite(e),i,0);w=np.where(np.isfinite(e),1/(e+1e-4),0);s=(w*np.einsum('nkj,nkj->nk',q[:,None]-P[m][i],Nb[m][i])).sum(1)/w.sum(1).clip(1e-9);d[k]=np.where(ok,s,.05);return d
BAHU,SIKU,TANGAN=np.array([.090,.594,-.033]),np.array([.148,.521,-.029]),np.array([.206,.443,-.017]);UJ=.925
halus=lambda V,s=.8:nd.gaussian_filter(V,s)
POLA=[[.34,.129,-.104,.070],[.375,.123,-.103,.069],[.42,.108,-.100,.068],[.475,.0945,-.091,.061],[.54,.097,-.095,.061],[.585,.098,-.096,.057],[.62,.088,-.092,.045],[.65,.07,-.084,.036]]
def bentukJas():
    ln,s=rantai([BAHU,(BAHU+SIKU)/2,SIKU,(SIKU+TANGAN)/2,TANGAN],[.056,.053,.047,.043,.0405]);bd=lof(POLA)
    lp=.0016*np.sin(s*95)*np.exp(-((s-.5)/.13)**2)*(X*0+1)                                       # kerut kecil di siku
    d=smin(smin(ln+lp,bd,.022),luar(JR)-.0085,.012);d=halus(-smin(-d,-(Y-.647+.42*np.sqrt(np.maximum(AXx-.045,0)**2+.0002))*.92,.022),1.1);padat=d.copy()   # badan jas berhenti di pangkal leher; yang berdiri menutup leher cuma kerahnya
    d=d-.0022*sm(-.002,.002,X)*(Z>0)*(1-sm(.50,.515,Y))*(1-sm(.05,.09,X))                         # sisi kiri menutup sisi kanan
    tb=Y+.30*(Z-.0);d=np.maximum(d,-(np.sqrt((X/.066)**2+((Z+.022)/.058)**2)-1)*.055*np.where(Y>.60,1,0)-np.where(Y>.60,0,9))   # lubang leher
    utuh=d.copy();v=(np.abs(X)-(Y-.497)*.40);d=np.where(Z>0,np.maximum(d,-v*.93),d)                             # bukaan V
    v2=(np.abs(X)-(.432-Y)*.34);d=np.where(Z>0,np.maximum(d,-v2*.93),d)                           # belahan bawah
    d=np.maximum(d,.362+.010*np.clip(-Z/.09,-1,1)-Y);d=np.maximum(d,-(d+.0075)) if 0 else d
    dalam=np.maximum(d+.008,0);kosong=(Y<.40)&(s<.5);d=np.where(kosong,np.maximum(d,-(d+.0085)-9*0) if 0 else d,d)
    pt=(np.stack([AXx,Y,Z],-1)-TANGAN)@((TANGAN-SIKU)/np.linalg.norm(TANGAN-SIKU));d=np.where((s>.5)&(AXx>.12),np.maximum(d,pt+.0085),d);return d,utuh,padat
def bentukCelana():
    kk,s=rantai([[.056,.36,-.018],[.071,.262,-.026],[.080,.19,-.034],[.088,.11,-.043],[.092,.045,-.046]],[.0575,.0515,.0500,.0485,.0485])
    z0=np.interp(Y,[.045,.11,.19,.262,.36],[-.046,-.043,-.034,-.026,-.018]);x0=np.interp(Y,[.045,.11,.19,.262,.36],[.092,.088,.080,.071,.056]);an=np.arctan2(AXx-x0,Z-z0)
    kk=kk-.0034*(np.exp(-(an/.10)**2)+np.exp(-((np.abs(an)-np.pi)/.10)**2))*(1-sm(.30,.34,Y))      # garis setrika
    kk=kk-.0022*np.sin((Y+.35*(AXx-.09))*210)*np.exp(-((Y-.075)/.022)**2)-.0014*np.sin(Y*190)*np.exp(-((Y-.255)/.03)**2)*(Z<z0)   # tumpukan kain di atas sepatu, kerut lutut
    pg=lof([[.29,.101,-.082,.038],[.34,.101,-.084,.041],[.40,.094,-.086,.050],[.46,.084,-.080,.046]]);pg=np.maximum(pg,np.maximum(.315-Y,Y-.452));d=halus(smin(kk,pg,.012),.9);return np.maximum(np.maximum(d,.050+.10*np.clip(-(Z+.045),-.06,.05)-Y),Y-.448)
def kuliti(V):
    kc=.62;V2=nd.zoom(V,kc,order=1,grid_mode=False);sk=(np.array(V.shape)-1)/(np.array(V2.shape)-1);v,f,_,_=marching_cubes(np.pad(V2,1,constant_values=.03),0);v=(v-1)*sk*Hk+LO          # jala dijarangkan supaya ringan
    if np.sum(np.cross(v[f[:,1]]-v[f[:,0]],v[f[:,2]]-v[f[:,0]])*v[f].mean(1))<0: f=f[:,::-1]
    return v.astype('f4'),f
def rapikan(v,f,k=6):                                                                          # permukaan diratakan tanpa menyusut (bolak-balik)
    e=np.r_[f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]];A=coo_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(len(v),)*2).tocsr();A.data[:]=1;L=diags(1/np.asarray(A.sum(1)).ravel())@A
    for _ in range(k):
        for m in(.5,-.52): v=v+m*(L@v-v)
    return v,L
def bobot(v,kel,L):                                                                            # bobot tulang disalin dari badan terdekat di kelompok yang sama, lalu diratakan di sepanjang kain
    D=np.zeros((len(v),len(n)));
    for g,m in kel.items():
        q,c=m;
        if not q.any(): continue
        T=cKDTree(P[c]);e,i=T.query(v[q],k=20);w=np.exp(-((e-e[:,:1])/.012)**2);w/=w.sum(1,keepdims=True);jj=J[c][i];ww=W[c][i]*w[...,None];a=np.zeros((q.sum(),len(n)));np.add.at(a,(np.repeat(np.arange(q.sum()),20*4),jj.reshape(-1)),ww.reshape(-1));D[q]=a
    for _ in range(14): D=D*.4+.6*(L@D) if L is not None else D
    o=np.argsort(-D,1)[:,:4];w=np.take_along_axis(D,o,1);return o.astype('u1'),w/w.sum(1,keepdims=True)
def lembut(v,f,jj,ww,k):                                                                         # pengikat tulang potongan kecil diratakan di sepanjang potongannya, supaya tidak robek saat menekuk
    D=np.zeros((len(v),len(n)));np.add.at(D,(np.repeat(np.arange(len(v)),4),jj.reshape(-1).astype(int)),np.asarray(ww,float).reshape(-1));e=np.r_[f[:,[0,1]],f[:,[1,2]],f[:,[2,0]]]
    A=coo_matrix((np.ones(2*len(e)),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(len(v),)*2).tocsr();A.data[:]=1;L=diags(1/np.asarray(A.sum(1)).ravel().clip(1))@A
    for _ in range(k): D=D*.4+.6*(L@D)
    o=np.argsort(-D,1)[:,:4];w=np.take_along_axis(D,o,1);return o.astype('u1'),w/w.sum(1,keepdims=True)
class Tempel:                                                                                   # kain tipis yang ditempel di permukaan depan (kerah jas, dasi, tutup saku)
    def __init__(s,V): s.V=V
    def z(s,x,y,isi=0.):
        i=(x-LO[0])/Hk;j=(y-LO[1])/Hk;k=np.arange(s.V.shape[2]);c=nd.map_coordinates(s.V,[np.repeat(i.ravel(),len(k)),np.repeat(j.ravel(),len(k)),np.tile(k,i.size)],order=1,mode='nearest').reshape(-1,len(k))-isi
        kk=len(k)-1-np.argmax((c<0)[:,::-1],1);kk=np.clip(kk,0,len(k)-2);a=c[np.arange(len(kk)),kk];b=c[np.arange(len(kk)),kk+1];return (LO[2]+(kk+np.clip(a/(a-b+1e-9),0,1))*Hk).reshape(x.shape)
def kisi(P_,tb=.004,tepi=.0045):                                                                # kisi titik (m,n,3) jadi lembaran berbantal: tepinya turun masuk ke bawah
    m,k,_=P_.shape;du=np.gradient(P_,axis=0);dv=np.gradient(P_,axis=1);N_=np.cross(du,dv);N_/=np.linalg.norm(N_,axis=-1,keepdims=True)+1e-9
    if N_[...,2].mean()<0 and abs(N_[...,2].mean())>.2: N_=-N_
    ang=np.zeros((m,k));ang[1:-1,1:-1]=1;p=P_+N_*np.where(ang>0,tb,-tepi)[...,None]
    f=[];i=lambda a,b:a*k+b
    for a in range(m-1):
        for b in range(k-1): f+=[[i(a,b),i(a+1,b),i(a,b+1)],[i(a,b+1),i(a+1,b),i(a+1,b+1)]]
    f=np.array(f);p=p.reshape(-1,3)
    if np.sum(np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]])*N_.reshape(-1,3)[f[:,0]])<0: f=f[:,::-1]
    return p,f
def pita(kiri,kanan,m=26,k=9):                                                                  # kisi dari dua garis tepi (x,y); tepi luar dirapatkan supaya bibir kainnya tegas
    def g(a): a=np.array(a,float);t=np.r_[0,np.cumsum(np.linalg.norm(np.diff(a,axis=0),axis=1))];t/=t[-1];u=np.r_[0,.012,np.linspace(.04,.96,m-4),.988,1];return np.stack([np.interp(u,t,a[:,0]),np.interp(u,t,a[:,1])],1)
    a,b=g(kiri),g(kanan);u=np.r_[0,.05,np.linspace(.14,.86,k-4),.95,1];return a[:,None]*(1-u[None,:,None])+b[:,None]*u[None,:,None]
def buat():
    out=[];VJ,VU,bk=bentukJas();VC=bentukCelana();TJ=Tempel(VU);bd=luar()
    kaki=lambda v:{'ki':((v[:,1]<.33)&(v[:,0]>0),(P[:,1]<.42)&(P[:,0]>0)&(wa<.1)),'ka':((v[:,1]<.33)&(v[:,0]<=0),(P[:,1]<.42)&(P[:,0]<0)&(wa<.1)),'bd':(v[:,1]>=.33,(P[:,1]<.5)&(wa<.1))}
    v,f=kuliti(VC);v,L=rapikan(v,f);out.append(('celana',v,f,*bobot(v,kaki(v),L)))
    v,f=kuliti(VJ);v,L=rapikan(v,f);ln,s=rantai([BAHU,(BAHU+SIKU)/2,SIKU,(SIKU+TANGAN)/2,TANGAN],[.056,.053,.047,.043,.0405],np.stack([np.abs(v[:,0]),v[:,1],v[:,2]],-1));lb=nd.map_coordinates(lof(POLA),((v-LO)/Hk).T,order=1,mode='nearest');lg=(s>.12)&(ln<lb-.002)&(v[:,1]>.40)&(np.abs(v[:,0])>.085)
    atas=lambda q:(q,(P[:,1]>.40)&(P[:,1]<.665)&(wa<.75));kj={'ki':(lg&(v[:,0]>0),(wa>.55)&(P[:,0]>0)),'ka':(lg&(v[:,0]<=0),(wa>.55)&(P[:,0]<0)),'bd':(~lg,(P[:,1]>.36)&(P[:,1]<.665)&(wa<.75))}
    out.append(('jas',v,f,*bobot(v,kj,L)));jv,jb=v,out[-1][3:]
    TK=cKDTree(jv)
    def ikut(p): return tuple(a[TK.query(p)[1]] for a in jb)
    def tambah(nm,xy,T,tb,isi=0.,tepi=.0045,maju=0.):
        for s in(1,-1) if xy is not None and nm[-1]=='2' else (1,):
            q=np.stack([xy[...,0]*s,xy[...,1],T.z(xy[...,0]*s,xy[...,1],isi)+maju],-1);p,f=kisi(q,tb,tepi);out.append((nm.rstrip('2'),p.astype('f4'),f,*ikut(p)))
    e=lambda y:(y-.497)*.40
    tambah('kerah2',pita([[e(.500)-.001,.500],[e(.53)-.001,.53],[e(.56)-.001,.56],[e(.597)-.001,.597]],[[e(.500)+.003,.4995],[.030,.523],[.0465,.552],[.0635,.5815]]),TJ,.0042)
    # kerah belakang: melingkari leher, naik di belakang
    ph=np.linspace(-2.45,2.45,61);r0=np.array([.0625,.0545]);bw=[]
    for a in ph:
        ar=np.array([np.sin(a),-np.cos(a)]);lb=.027-.006*max(np.cos(a),0);rd=1-.75*float(sm(1.9,2.45,abs(a)))
        bs=[]
        for t,nk in((.0,-.004),(.03,.014),(.16,.020),(.36,.0185),(.66,.0115),(.92,.0045),(1.,.000)):
            c=np.array([0,-.022])+ar*(r0-.0015+t*lb);ys=np.arange(LO[1],.684,Hk);i=np.full(len(ys),(c[0]-LO[0])/Hk);kz=np.full(len(ys),(c[1]-LO[2])/Hk);cc=nd.map_coordinates(bk,[i,(ys-LO[1])/Hk,kz],order=1,mode='nearest');k=np.flatnonzero(cc<0);yy=min(ys[k[-1]],.645) if len(k) else np.nan;bs.append([c[0],yy+nk*rd,c[1]])
        bw.append(bs)
    bw=np.array(bw);bw=bw[np.isfinite(bw[...,1]).all(1)];bw[...,1]=nd.gaussian_filter1d(nd.gaussian_filter1d(bw[...,1],2.5,axis=0),.8,axis=1);p,f=kisi(bw,.003,.004);
    if (np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]])[:,1]).sum()<0: f=f[:,::-1]
    out.append(('kerah',p.astype('f4'),f,*ikut(p)))
    TB=Tempel(bd);badanIkut=cKDTree(P[(P[:,1]>.45)&(P[:,1]<.665)&(wa<.6)]);bi=np.flatnonzero((P[:,1]>.45)&(P[:,1]<.665)&(wa<.6))
    def ikut(p): i=bi[badanIkut.query(p)[1]];return J[i].astype('u1'),W[i]
    tambah('dasi',pita([[-.0095,.607],[-.0125,.56],[-.0155,.505],[-.0155,.484]],[[.0095,.607],[.0125,.56],[.0155,.505],[.0155,.484]]),TB,.0030,.001)
    tambah('dasi',pita([[-.0145,.628],[-.0095,.603]],[[.0145,.628],[.0095,.603]],10,9),TB,.0075,.002)
    tambah('kemeja2',pita([[.004,.6335],[.010,.619],[.0265,.5965]],[[.052,.647],[.052,.630],[.0275,.5965]],18,9),TB,.0050,.003)
    tk=cKDTree(jv)
    def ikut(p): return tuple(a[TK.query(p)[1]] for a in jb)
    tambah('saku2',pita([[.040,.4285],[.040,.4145]],[[.079,.4305],[.079,.4165]],8,12),TJ,.0032)
    tambah('saku',pita([[.040,.5605],[.040,.5525]],[[.067,.5635],[.067,.5555]],8,12),TJ,.0026)
    for yy in(.489,.459):
        t=np.linspace(0,2*np.pi,19)[:-1];z0=TJ.z(np.array([[.0085]]),np.array([[yy]]))[0,0];r=[(0,.0046),(.0036,.0046),(.0052,.0034),(.0058,-.002)];p=[[.0085,yy,z0+r[0][1]]]+[[.0085+a*np.cos(q),yy+a*np.sin(q),z0+b] for a,b in r[1:] for q in t];f=[[0,1+i,1+(i+1)%18] for i in range(18)]
        for k in range(2): f+=[x for i in range(18) for x in([1+k*18+i,1+(k+1)*18+i,1+k*18+(i+1)%18],[1+k*18+(i+1)%18,1+(k+1)*18+i,1+(k+1)*18+(i+1)%18])]
        p=np.array(p,'f4');out.append(('kancing',p,np.array(f),*ikut(np.repeat(p[:1],len(p),0))))
    # manset kemeja
    d=(TANGAN-SIKU)/np.linalg.norm(TANGAN-SIKU);a_=np.cross(d,[0,0,1]);a_/=np.linalg.norm(a_);b_=np.cross(d,a_);t=np.linspace(0,2*np.pi,33)[:-1]
    for s in(1,-1):
        pr=[(-.03,.0362),(-.002,.0366),(.0005,.0350),(-.002,.0325),(-.02,.0320)];p=np.array([(TANGAN+d*u+(a_*np.cos(q)+b_*np.sin(q))*r)*[s,1,1] for u,r in pr for q in t],'f4');f=np.array([x for k in range(4) for i in range(32) for x in([k*32+i,(k+1)*32+i,k*32+(i+1)%32],[k*32+(i+1)%32,(k+1)*32+i,(k+1)*32+(i+1)%32])])
        c=np.array([TANGAN*[s,1,1]]);nn=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);k=f[:,0]<32
        if (nn[k]*(p[f[k,0]]-c)).sum()<0: f=f[:,::-1]
        out.append(('kemeja',p,f,*ikut(p)))
    from scipy.spatial import ConvexHull
    for s in(1,-1):                                                                              # sol rata: jejak telapak sepatu, menutup pul sepatu bola
        m=(P[:,1]<.034)&(P[:,0]*s>0);xz=P[m][:,[0,2]];ch=xz[ConvexHull(xz).vertices];c0=ch.mean(0);an=np.arctan2(ch[:,1]-c0[1],ch[:,0]-c0[0]);o_=np.argsort(an);t=np.linspace(-np.pi,np.pi,49)[:-1];rd=np.hypot(*(ch-c0).T)[o_];rr=nd.gaussian_filter1d(np.interp(t,an[o_],rd,period=2*np.pi),1.2,mode='wrap')
        pr=[(.0,.0),(.93,.0),(.985,.0022),(1.,.007),(1.,.0135),(.985,.017),(.965,.024),(.93,.034),(.6,.036)];p=[[c0[0],0,c0[1]]]+[[c0[0]+r*k*np.cos(q),yy,c0[1]+r*k*np.sin(q)] for k,yy in pr[1:] for r,q in zip(rr,t)];M_=len(t);f=[[0,1+i,1+(i+1)%M_] for i in range(M_)]
        for k in range(len(pr)-2): f+=[x for i in range(M_) for x in([1+k*M_+i,1+(k+1)*M_+i,1+k*M_+(i+1)%M_],[1+k*M_+(i+1)%M_,1+(k+1)*M_+i,1+(k+1)*M_+(i+1)%M_])]
        p=np.array(p,'f4');f=np.array(f);nn=np.cross(p[f[:,1]]-p[f[:,0]],p[f[:,2]]-p[f[:,0]]);f=f if nn[:M_,1].sum()<0 else f[:,::-1];ii=np.flatnonzero(m);i=ii[cKDTree(P[m]).query(p)[1]];out.append(('sol',p,f,J[i].astype('u1'),W[i]))
    out=[(a,v,f,*(lembut(v,f,jj,ww,{'kerah':40,'dasi':30,'kemeja':30,'saku':10}[a]) if a in('kerah','dasi','kemeja','saku') else (jj,ww))) for a,v,f,jj,ww in out]
    return out,VJ,VC
def baca(f):
    b=open(f,'rb').read();L=struct.unpack('<I',b[12:16])[0];g=json.loads(b[20:20+L]);return g,b[28+L:]
def ambil(g,B_,i):
    a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];k={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']];dt={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']];return np.frombuffer(B_,dt,a['count']*k,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,k).copy()
def pakaikan(masuk,keluar,warna):
    wr={**WARNA,**(warna or {})};g,B_=baca(masuk);pr=g['meshes'][0]['primitives'][0];at=pr['attributes'];p0=ambil(g,B_,at['POSITION']);n0=ambil(g,B_,at['NORMAL']);uv=ambil(g,B_,at['TEXCOORD_0']).astype(float);jo=ambil(g,B_,at['JOINTS_0']);we=ambil(g,B_,at['WEIGHTS_0']);we=we/(255. if we.dtype=='u1' else 1);I=ambil(g,B_,pr['indices']).reshape(-1,3).astype(int)
    if g['accessors'][at['TEXCOORD_0']]['componentType']==5123: uv/=65535
    nb=len(P);assert np.abs(p0[:nb]-P)[P[:,1]<.4].max()<.01,'badan tidak dikenal';im=Image.open(io.BytesIO(B_[g['bufferViews'][g['images'][0]['bufferView']].get('byteOffset',0):][:g['bufferViews'][g['images'][0]['bufferView']]['byteLength']])).convert('RGB');T=np.asarray(im).astype(float).copy();N=R.N;pn=im.width//N
    # cat badan yang masih terlihat: kemeja di dada, kaus kaki gelap, sepatu kulit
    O=T[:,:N][R.ada];q=R.q;km=(R.kaus|R.hijau|R.celana|R.kaki);bay=np.clip(R.bay,.72,1.06)[:,None];O[km]=(hx(wr['kemeja'])*bay)[km];k=km&(q[:,1]<.485);O[k]=(hx(wr['celana'])*bay)[k];k=R.kaki;O[k]=(hx(wr['sepatu'])*bay*.9)[k];sl=np.median(R.lum[R.sepatu]);O[R.sepatu]=(hx(wr['sepatu'])*np.clip(R.lum/sl,.55,1.35)[:,None])[R.sepatu]
    F=T[:,:N].copy();F[R.ada]=O;F=F[R._i[0],R._i[1]];T[:,:N]=F
    cr,cc,RR=*R.JJ,R.RR;nm=['kancing','sol','saku','kerah','jas','celana','dasi','kemeja'];tg=np.array([6,5,6,7,14,12,6,8]);tr=np.r_[0,np.cumsum(tg)]                # petak warna: satu baris per kain, gelap ke terang
    wn=dict(jas=hx(wr['jas']),kerah=hx(wr['jas'])*1.22+5,kemeja=hx(wr['kemeja']),dasi=hx(wr['dasi']),celana=hx(wr['celana']),saku=hx(wr['jas'])*.86,kancing=hx(wr['kancing']),sol=hx(wr['sepatu'])*.55)
    for i,a in enumerate(nm): T[cr-RR+tr[i]:cr-RR+tr[i+1],cc-RR:cc+RR]=np.clip(wn[a][None,None]*np.linspace(.62,1.16,2*RR)[None,:,None],0,255)
    out,VJ,VC=buat();c3=lambda V,p:nd.map_coordinates(V,((p-LO)/Hk).T,order=1,mode='constant',cval=.05)
    dj,dc=c3(VJ,P),c3(VC,P);tutup=((np.minimum(dj,dc)<-.0035)|(P[:,1]>.075)&(P[:,1]<.455)&(wa<.12)&~((P[:,1]<.13)&(dc>-.002)))&(wt<.5);tutup|=(P[:,1]>.600)&(P[:,1]<.668)&(np.sqrt((P[:,0]/.0655)**2+((P[:,2]+.022)/.0575)**2)>1)&((P[:,2]<-.005)|(np.abs(P[:,0])>.058))&(wt<.5);I=I[~((I<nb).all(1)&tutup[np.minimum(I,nb-1)].all(1))]
    pa,na,ua,ja,wa_,ia=[p0],[n0],[uv],[jo],[we],[I];o=nb and len(p0)
    for a,v,f,jj,ww in out:
        nv=normal(v,f);
        if a in('jas','celana'): V=VJ if a=='jas' else VC;gl=nd.gaussian_filter(V,3.2)-V;lk=c3(gl,v);lk=np.clip(.5-lk*70,0,1)*0+np.clip(.62+lk*95,.05,.98);tn_=lk
        else: tn_=np.full(len(v),.68)
        dw=dict(jas=0,kemeja=0).get(a,0);u=(cc-RR+2+tn_*(2*RR-4))/N/pn;w=np.full(len(v),(cr-RR+(tr[nm.index(a)]+tr[nm.index(a)+1])/2)/N);pa.append(v);na.append(nv);ua.append(np.stack([u,w],1));ja.append(jj);wa_.append(ww);ia.append(f+o);o+=len(v)
    cat=np.concatenate;PA,NA,UA,JA,WA,IA=map(cat,(pa,na,ua,ja,wa_,ia));pk,iv=np.unique(IA,return_inverse=True);IA=iv.reshape(-1,3);PA,NA,UA,JA,WA=[a[pk] for a in(PA,NA,UA,JA,WA)]
    k=np.floor(WA*255).astype(int);s_=255-k.sum(1);od=np.argsort(np.argsort(-(WA*255-k),1),1);WB=(k+(od<s_[:,None])).astype('u1')
    baru=bytearray();bv=[];ac=[]
    def taruh(d):
        while len(baru)%4: baru.append(0)
        bv.append(dict(buffer=0,byteOffset=len(baru),byteLength=len(d)));baru.extend(d);return len(bv)-1
    def tb(a,ct,ty,nr=False,mm=False):
        a=np.ascontiguousarray(a);d=dict(bufferView=taruh(a.tobytes()),componentType=ct,count=a.size if ty=='SCALAR' else len(a),type=ty,**({'normalized':True} if nr else {}))
        if mm: d.update(min=a.min(0).tolist(),max=a.max(0).tolist())
        ac.append(d);return len(ac)-1
    def salin(i): a=g['accessors'][i];d=ambil(g,B_,i);x=dict(a);x['bufferView']=taruh(d.tobytes());x.pop('byteOffset',None);ac.append(x);return len(ac)-1
    for mi,m in enumerate(g['meshes']):
        for q_ in m['primitives']:
            if mi: q_['attributes']={k_:salin(i) for k_,i in q_['attributes'].items()};q_['indices']=salin(q_['indices'])
    pr.update(attributes=dict(POSITION=tb(PA.astype('<f4'),5126,'VEC3',mm=True),NORMAL=tb(NA.astype('<f4'),5126,'VEC3'),TEXCOORD_0=tb((UA.clip(0,1)*65535).round().astype('<u2'),5123,'VEC2',True),JOINTS_0=tb(JA.astype('u1'),5121,'VEC4'),WEIGHTS_0=tb(WB,5121,'VEC4',True)),indices=tb(IA.astype('<u4').ravel(),5125,'SCALAR'))
    for s in g['skins']: s['inverseBindMatrices']=salin(s['inverseBindMatrices'])
    im_=g['images'];e=io.BytesIO();Image.fromarray(T.clip(0,255).astype('u1')).save(e,'JPEG',quality=90,subsampling=0)
    for i,x in enumerate(im_): v=g['bufferViews'][x['bufferView']];x['bufferView']=taruh(e.getvalue() if i==0 else B_[v.get('byteOffset',0):][:v['byteLength']])
    for x in g.get('animations',[]):
        for s in x['samplers']: s['input']=salin(s['input']);s['output']=salin(s['output'])
    while len(baru)%4: baru.append(0)
    g.update(accessors=ac,bufferViews=bv,buffers=[dict(byteLength=len(baru))]);j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4);open(keluar,'wb').write(struct.pack('<III',0x46546C67,2,28+len(j)+len(baru))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(baru),0x004E4942)+bytes(baru));print(keluar,'titik',len(PA),'segitiga',len(IA),'kain',{a:len(f) for a,_,f,*_ in out})
if __name__=='__main__': pakaikan(sys.argv[1],sys.argv[2],json.loads(sys.argv[3]) if len(sys.argv)>3 and sys.argv[3] else None)
