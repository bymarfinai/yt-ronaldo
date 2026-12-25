# Racik tokoh baru dari badan ronaldo.glb, TANPA Tripo: rangka, bobot, dan ukuran badan tetap (24 gerak tetap cocok),
# yang diubah hanya kepala (bentuk, rambut, brewok, alis), warna kulit, dan baju.
#   python3 bola/alat/pahat/racik-messi.py bola/tokoh/ronaldo.glb bola/tokoh/messi.glb        (numpy, scipy, Pillow, scikit-image)
import sys,os,re;sys.dont_write_bytecode=True;sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ambil import *
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from skimage.measure import marching_cubes
MASUK,KELUAR=sys.argv[1:3];N=2048
KULIT=np.array([238,178,138.]);RAMBUT=np.array([96,62,42.]);BREWOK=np.array([134,80,50.]);BIRU=np.array([122,184,226.]);PUTIH=np.array([240,240,238.]);HITAM=np.array([38,40,48.])
g,P,U,I,im=baca(MASUK);b=open(MASUK,'rb').read();L=struct.unpack('<I',b[12:16])[0];bi=bytearray(b[28+L:])
def acc(i):
    a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']];dt={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']];o=v.get('byteOffset',0)+a.get('byteOffset',0);assert 'byteStride' not in v
    return np.frombuffer(bytes(bi),dt,a['count']*n,o).reshape(-1,n).copy()
pr=g['meshes'][0]['primitives'][0];at=pr['attributes'];Nr=acc(at['NORMAL']);J=acc(at['JOINTS_0']);W=acc(at['WEIGHTS_0']);mk=[n for n in g['nodes'] if n.get('name')=='muka'][0];mp=g['meshes'][mk['mesh']]['primitives'][0]
iK=[g['nodes'][j]['name'] for j in g['skins'][0]['joints']].index('mixamorig:Head')
sm=lambda a,b_,x:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(x,float)-a)/(b_-a),0,1))
A=np.asarray(Image.open(io.BytesIO(im)).convert('RGB')).astype('f4')
M,_=peta(P,U,I,N)
ada=~np.isnan(M[...,0]);q=M[ada].astype(float);c=A[ada].astype(float);lum=c.mean(1)
der=lambda s:np.sin(s[:,0]*410+np.sin(s[:,1]*330)*1.7)*np.sin(s[:,1]*370+s[:,2]*290)     # derau halus untuk tepi rambut

# ---------- topeng brewok: diukur dari arah muka (0° depan, 90° samping) dan tinggi
def brewok(p,lembut=.0025,isi=False):
    x,y,z=np.abs(p[:,0]),p[:,1],p[:,2];f=np.degrees(np.arctan2(x,z))
    atas=np.interp(f,[0,8,20,27,45,58,68,76,90],[.7675,.7695,.764,.752,.748,.757,.780,.835,.835])
    m=sm(-lembut,lembut,atas-y)*(1-sm(86-lembut*900,86+lembut*900,f))*(1-sm(.108,.113,x))
    m*=1-sm(-4,4,f-np.interp(y,[.70,.755],[66,84]))                    # tepi belakang ikut garis rahang
    m*=np.where(y<.72,sm(.03,.05,z),1)*sm(.655,.665,y)               # sampai ke bawah dagu, tidak ke leher
    if not isi:
        r=np.sqrt((x/.031)**2+((y-.7385)/.0085)**2);m*=np.where(z>.05,sm(1-lembut*60,1+lembut*60,r),1)       # kulit di sekitar bibir
    return m

# ---------- warna
O=c.copy();kepala=(q[:,1]>.655)&(np.abs(q[:,0])<.15);y=q[:,1];x=np.abs(q[:,0])
hijau=(c[:,1]>c[:,0]*.98)&(c[:,0]<110)&(y<.66)&(y>.4);merah=(c[:,1]<c[:,0]*.42)&~kepala
sepatu=(y<.13)&(np.abs(c[:,0]-c[:,1])<45)&~merah
kulit=~hijau&~merah&~sepatu
K0=np.array([229,152,102.])
O[kulit]=np.clip((c[kulit]/K0)**np.array([1.,.92,.86])*KULIT,0,255)
gelap=1-lum/K0.mean();rb=kepala&(y>.735)&((y>.80)|(q[:,2]<.03))
mata=(q[:,2]>.06)&(y>.79)&(y<.875);rb&=~mata
rb&=~((x>.1255)&(y<.832));t=np.where((y>.832)|((y>.795)&(x>.1)),sm(.07,.2,gelap),sm(.2,.42,gelap))*rb;ter=np.clip(.84+(lum-60)/500,.74,1.0)
O=O*(1-t[:,None])+(RAMBUT*ter[:,None])*t[:,None]
bw=brewok(q+der(q)[:,None]*np.array([0,.0011,0]))*kepala
f_=np.degrees(np.arctan2(q[:,0],q[:,2]));garis=1+.03*np.sin(f_*1.7+np.sin(y*190+f_*.13)*1.9)+.03*np.sin(f_*.83+y*140)+.025*der(q)
O=O*(1-bw[:,None])+((BREWOK*(1-sm(.775,.825,y))[:,None]+RAMBUT*sm(.775,.825,y)[:,None])*garis[:,None]*np.clip(lum/K0.mean(),.6,1.06)[:,None])*bw[:,None]
# baju: kaus garis tegak biru muda dan putih, celana hitam, kaus kaki putih
R0=np.median(c[merah&(y>.42)][:,0]);bay=np.clip((c[:,0]/R0),.35,1.12)**.75
hem=np.where(q[:,2]>.0,.4105,.417)
kaus=merah&(y>hem);celana=merah&(y<=hem)&(y>.262);kaki=merah&(y<=.262)
teg=lambda s,l:(lambda f:sm(-.045,.045,f))(np.sin(s/l*np.pi)/2)                     # 1 = biru
s1=teg(np.clip(q[:,0],-.078,.078)+.0135,.027)
arah=np.array([.62,-.78]);r0=np.array([.095,.60]);d=np.stack([x-r0[0],y-r0[1]],1);tegak=d@np.array([.78,.62]);sudut=np.degrees(np.arctan2(q[:,2]+.012,tegak));s2=teg(sudut+22.5,45)
lengan=(d@arah>-.022)&(x>.0705)&(tegak>-.043)
s=np.where(lengan,s2,s1)[:,None]
O[kaus]=((BIRU*s+PUTIH*(1-s))*bay[:,None])[kaus];O[celana]=(HITAM*np.clip(bay*1.05,.5,1.2)[:,None])[celana];O[kaki]=(PUTIH*.98*np.clip(bay,.72,1.05)[:,None])[kaki]
O[hijau]=HITAM*np.clip(c[hijau].mean(1)/58,.7,1.2)[:,None]
kb=kulit&(y<.66)&((y>.55)|(y<.33));O[kb]=O[kb]*.12+KULIT*.95*.88
T=A.copy();T[ada]=O
i_=nd.distance_transform_edt(~ada,return_distances=False,return_indices=True)
d_=nd.distance_transform_edt(~ada);T=T[i_[0],i_[1]]
# kotak kosong terbesar di tekstur jadi palet rambut (gelap di sela helai → terang di punggung helai)
d_[[0,-1]]=0;tp=np.minimum.outer(np.minimum(np.arange(N),N-1-np.arange(N)),np.full(N,N))
d_=np.minimum(d_,np.minimum(tp,tp.T))
jj=np.unravel_index(d_.argmax(),d_.shape);rr=int(d_.max()/1.45);print('palet',jj,rr);kk=np.arange(-rr,rr+1);v_=(kk+rr)/(2*rr)
T[jj[0]-rr:jj[0]+rr+1,jj[1]-rr:jj[1]+rr+1]=(RAMBUT*np.interp(v_,[0,.45,1],[.5,.92,1.22])[:,None])[None]

# ---------- bentuk kepala
C=np.array([0,.845,-.015]);E=np.array([.127,.122,.127]);PK=3.
nrm=lambda v:(np.abs(v/E)**PK).sum(-1)**(1/PK)                          # batok agak kotak, supaya nyambung dengan sisi kepala
def bentuk(p,n,tekan=True):
    r=p.copy().astype(float);h=(p[:,1]>.655)&(np.abs(p[:,0])<.15)
    if tekan:                                                          # jambul lama ditekan ke batok, nanti tertutup rambut baru
        e=nrm(r-C);k=h&(p[:,1]>.905)&(e>1);w=sm(.905,.925,p[k][:,1])[:,None];r[k]=r[k]*(1-w)+(C+(r[k]-C)/e[k][:,None])*w
    y=p[:,1];x=np.abs(p[:,0])
    rahang=(1-sm(.735,.83,y));r[h,0]*=1-(.105*rahang*(1-sm(.105,.118,x)))[h]                 # rahang lebih ramping
    dg=(1-sm(.69,.735,y))*sm(.03,.09,p[:,2]);r[h,1]-=(.006*dg)[h]
    hd=np.exp(-((p[:,0]/.024)**2+((y-.79)/.022)**2)**2)*sm(.112,.122,p[:,2]);r[h,2]+=(.0065*hd)[h];r[h,1]-=(.003*hd)[h];r[h,0]*=1+(.10*hd)[h]
    kup=sm(.112,.122,x)*(y>.75)*(y<.87);r[h,0]-=(np.sign(p[:,0])*(x-.112)*.22*kup)[h]                            # kuping sedikit lebih rapat
    tb=brewok(p,.006,True)*h*(1-sm(.77,.81,y));mu=np.sqrt((p[:,0]/.05)**2+((y-.738)/.028)**2);tb*=np.where(p[:,2]>.05,.25+.75*sm(.7,1.25,mu),1)
    return r+n*(.0048*tb)[:,None]
P2=bentuk(P,Nr)
_,ke=np.unique(np.round(P,5),axis=0,return_inverse=True);ke=ke.ravel();nn=ke.max()+1
def normal(X,F,ke=None):
    v=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]]);G=ke[F] if ke is not None else F;m=(ke.max()+1) if ke is not None else len(X);Z=np.zeros((m,3))
    for i in range(3): np.add.at(Z,G[:,i],v)
    Z/=np.linalg.norm(Z,axis=1)[:,None]+1e-12;return Z[ke] if ke is not None else Z
n0=normal(P,I,ke);n1=normal(P2,I,ke);geser=np.linalg.norm(P2-P,axis=1)>1e-6
N2=Nr+(n1-n0);N2/=np.linalg.norm(N2,axis=1)[:,None]+1e-12;N2=np.where(geser[:,None],N2,Nr)
# goresan bayangan di lutut, kaus kaki, dan tengkuk: ratakan arah permukaannya
from scipy.sparse import coo_matrix,diags
Fk=ke[I];ed=np.concatenate([Fk[:,[0,1]],Fk[:,[1,2]],Fk[:,[2,0]]]);ed=np.concatenate([ed,ed[:,::-1]]);X=np.zeros((nn,3));X[ke]=P;Nk=np.zeros((nn,3));Nk[ke]=N2
wl=np.where((X[:,1]>.243)&(X[:,1]<.292),1,np.where((X[:,1]>.085)&(X[:,1]<.198),1,np.where((X[:,1]>.648)&(X[:,1]<.70)&(X[:,2]<.01),1,0)))*(np.abs(X[:,0])<.15)
dl_=(wl[ed[:,0]]>0)&(wl[ed[:,1]]>0);Am=coo_matrix((np.ones(dl_.sum()),(ed[dl_,0],ed[dl_,1])),(nn,nn)).tocsr();Wk=diags(1/np.maximum(np.asarray(Am.sum(1)).ravel(),1))@Am;ada_=np.asarray(Am.sum(1)).ravel()>0
for _ in range(40): Nk[ada_]=Nk[ada_]*.3+.7*(Wk@Nk)[ada_];Nk/=np.linalg.norm(Nk,axis=1)[:,None]+1e-12
sl=(wl>0)[ke];N2[sl]=Nk[ke][sl]
# tarikan lengan di dada dilepas (dialihkan ke punggung) supaya garis kaus tidak bengkok saat lengan naik
nmj=[g['nodes'][j]['name'][10:] for j in g['skins'][0]['joints']];wf=W.astype(float)/(255. if W.dtype=='u1' else 1);J=J.astype('<u2')
lgn=np.isin(J,[i for i,n in enumerate(nmj) if re.search('Arm|Hand',n)]);bw_=(1-sm(.056,.088,np.abs(P[:,0])))*(P[:,1]>.4)*(1-sm(.60,.63,P[:,1]))
wf=np.where(lgn,wf*(1-bw_[:,None]),wf);sisa=1-wf.sum(1);kecil=wf.argmin(1);br=np.arange(len(P));tb_=(sisa>.3)            # hampir seluruhnya milik lengan → pindah ke Spine2
J[br[tb_],kecil[tb_]]=nmj.index('Spine2');wf[br[tb_],kecil[tb_]]=sisa[tb_];W=(wf/wf.sum(1,keepdims=True)).astype('<f4')
# lapisan muka ikut bentuk yang sama
mP=acc(mp['attributes']['POSITION']);mN=acc(mp['attributes']['NORMAL']);t_=cKDTree(P);_,ii=t_.query(mP);mP2=P2[ii]+N2[ii]*.0008;mN2=N2[ii]

# ---------- rambut: helai tebal disisir ke samping dari belahan, dibentuk dari bidang jarak
h=.0034;lo=np.array([-.15,.84,-.155]);ax=[np.arange(lo[i],hi,h) for i,hi in enumerate((.15,1.03,.14))];G=np.stack(np.meshgrid(*ax,indexing='ij'),-1).reshape(-1,3)
def helai(ti,jr,pipih=.62):
    ti=np.asarray(ti,float);u=np.linspace(0,1,14);k=np.linspace(0,1,len(ti));from_=np.stack([np.interp(u,k,ti[:,i]) for i in range(3)],1);from_=nd.gaussian_filter1d(from_,1.1,axis=0,mode='nearest');R=np.interp(u,[0,.3,.72,1],np.array([.72,1,.85,.22])*jr);D=np.full(len(G),9.)
    dk=np.flatnonzero(((G>from_.min(0)-jr*1.8)&(G<from_.max(0)+jr*1.8)).all(1));p=G[dk];o=np.full(len(dk),9.)
    for a in range(13):
        A_,B=from_[a],from_[a+1];v=B-A_;s=np.clip((p-A_)@v/(v@v),0,1);w=p-(A_+s[:,None]*v);nz=((A_+B)/2-C)/E**2;nz/=np.linalg.norm(nz);kn=w@nz;w=w+(kn*(1/pipih-1))[:,None]*nz
        o=np.minimum(o,(np.linalg.norm(w,axis=1)-(R[a]+s*(R[a+1]-R[a])))*pipih)
    D[dk]=o;return D
umin=lambda a,b_,k:(lambda h_:b_*(1-h_)+a*h_-k*h_*(1-h_))(np.clip(.5+.5*(b_-a)/k,0,1))
def busur(z,a0,a1,naik,mundur,n=10,dasar=.002):                         # busur di atas batok; z maju/mundur, a sudut dari kiri tokoh ke kanan
    L_=[]
    for t in np.linspace(0,1,n):
        a=np.radians(a0+(a1-a0)*t);zz=(z-mundur*t-C[2]);v=np.array([np.cos(a),np.sin(a),0.]);r=max(.05,1-abs(zz/(E[2]*1.02))**PK)**(1/PK)/nrm(v)
        L_.append(C+v*(r+dasar-.0135*sm(.45,1,t)+naik*np.sin(np.pi*min(1,t*.95+.12)))+[0,0,zz])
    return L_
kap=(nrm(G-C)-1-.045*sm(.885,.93,G[:,1])+.05*(1-sm(.87,.90,G[:,1])))*.12
batas=np.interp(np.degrees(np.arctan2(np.abs(G[:,0]),G[:,2])),[0,40,60,90,180],[.930,.925,.895,.866,.860]);kap=np.maximum(kap,(batas-G[:,1]))
S=kap
rng=np.random.default_rng(10)
BEL=62                                                                 # sudut belahan (sisi kiri tokoh)
for i,z in enumerate(np.linspace(.090,-.094,8)):                       # sisi panjang: dari belahan menyeberang ke kanan
    dpn=1-i/7;S=umin(S,helai(busur(z,BEL+rng.uniform(-4,4),160+rng.uniform(-5,5)-4*dpn,.021*dpn+.006,(.040+.02*dpn)),.0225+rng.uniform(-.002,.002),.66),.003)
for i,z in enumerate(np.linspace(.078,-.092,6)):                       # sisi pendek, disisir turun
    S=umin(S,helai(busur(z,BEL-3,20+rng.uniform(-5,5),.005,.036,dasar=0),.0195),.003)
for a in (-64,-38,-13,13,38,64):                                       # belakang: turun ke tengkuk
    a_=np.radians(a);L_=[]
    for l in np.radians(np.linspace(66,16+4*np.cos(a_*3),8)): v=np.array([np.cos(l)*np.sin(a_),np.sin(l),-np.cos(l)*np.cos(a_)]);L_.append(C+v*(1/nrm(v)+.001-.0135*sm(50,18,np.degrees(l))))
    S=umin(S,helai(L_,.021,.6),.003)
# rambut tidak boleh lebih tebal dari batas ini di luar kulit kepala: tipis di samping dan tengkuk, tebal di puncak
sg=I[(P2[I][:,:,1].min(1)>.80)&(np.abs(P2[I][:,:,0]).max(1)<.1245)];bs=np.array([[i/9,j/9,(9-i-j)/9] for i in range(10) for j in range(10-i)])
sp=(bs@P2[sg]).reshape(-1,3);sn=(bs@n1[sg]).reshape(-1,3);sn/=np.linalg.norm(sn,axis=1)[:,None]+1e-12;tk=cKDTree(sp)
def jarak(p):                                                          # jarak bertanda ke kulit kepala (+ di luar)
    d,i=tk.query(p,k=6,workers=4);w=1/(d+1e-5);return (w*np.einsum('nkj,nkj->nk',p[:,None]-sp[i],sn[i])).sum(1)/w.sum(1)
ye=G[:,1]-.022*sm(.03,.07,G[:,2])*sm(.06,.095,np.abs(G[:,0]));dk=np.flatnonzero(S<.02);jd=jarak(G[dk]);S=S.copy();S[dk]=np.maximum(S[dk],(jd-np.interp(ye[dk],[.862,.88,.91,.945,.96],[-.006,.002,.011,.03,.07]))*.8)
V=S.reshape([len(a) for a in ax]);hv,hf,_,_=marching_cubes(nd.gaussian_filter(V,.55),0);hv=hv*h+lo;hf=hf[:,::-1] if np.sum(np.cross(hv[hf[:,1]]-hv[hf[:,0]],hv[hf[:,2]]-hv[hf[:,0]])*(hv[hf].mean(1)-C))<0 else hf
# buang segitiga yang terbenam di dalam batok
dl=jarak(hv)<-.005;hf=hf[~dl[hf].all(1)];pk,inv=np.unique(hf,return_inverse=True);hv=hv[pk];hf=inv.reshape(-1,3)
hn=normal(hv,hf);cek=nd.gaussian_filter(V,5);dalam=nd.map_coordinates(cek-nd.gaussian_filter(V,1),((hv-lo)/h).T,order=1);cw=np.clip((dalam-np.quantile(dalam,.04))/(np.quantile(dalam,.9)-np.quantile(dalam,.04)),0,1)
hu=np.stack([(jj[1]+(cw*1.8-.9)*rr)/N,np.full(len(hv),jj[0]/N)],1);print('rambut',len(hv),'titik',len(hf),'segitiga',hv.max(0),hv.min(0))

# ---------- tulis
PA=np.concatenate([P2,hv]).astype('<f4');NA=np.concatenate([N2,hn]).astype('<f4');UA=np.concatenate([U,hu]).astype('<f4');JA=np.concatenate([J.astype('<u2'),np.tile([iK,0,0,0],(len(hv),1)).astype('<u2')]);WA=np.concatenate([W.astype('<f4')/(255. if W.dtype=='u1' else 1),np.tile([1,0,0,0],(len(hv),1))]).astype('<f4');IA=np.concatenate([I,hf+len(P2)]).astype('<u4')
mu=mk['extras']['muka'];kl=[]
for k in mu['alis']:                                                   # alis lebih tipis dan lebih landai
    k=np.array(k);td=(k[:,1]+k[:,2])/2;tb=(k[:,2]-k[:,1])/2;rata=td.mean();td=rata+(td-rata)*.8+8;kl.append(np.stack([k[:,0],td-tb*.72,td+tb*.72],1).round(1).tolist())
mu['alis']=kl;mu['kulit']=[int(v) for v in KULIT];mu['lipat']=[150,92,62];mu['warnaAlis']=0x4a3021;mu['iris']='#7a4a2a'
baru=bytearray();bv=[];ac=[]
def taruh(d):
    while len(baru)%4: baru.append(0)
    bv.append(dict(buffer=0,byteOffset=len(baru),byteLength=len(d)));baru.extend(d);return len(bv)-1
def tb(a,ty,mm=False):
    ct={'<f4':5126,'<u2':5123,'<u4':5125}[a.dtype.str];d=dict(bufferView=taruh(a.tobytes()),componentType=ct,count=a.size if ty=='SCALAR' else len(a),type=ty)
    if mm: d.update(min=a.min(0).tolist(),max=a.max(0).tolist())
    ac.append(d);return len(ac)-1
ma=mp['attributes'];lama={k:acc(ma[k]) for k in('TEXCOORD_0','JOINTS_0','WEIGHTS_0')};mi=acc(mp['indices']);ib=acc(g['skins'][0]['inverseBindMatrices'])
pr.update(attributes=dict(POSITION=tb(PA,'VEC3',True),NORMAL=tb(NA,'VEC3'),TEXCOORD_0=tb(UA,'VEC2'),JOINTS_0=tb(JA,'VEC4'),WEIGHTS_0=tb(WA,'VEC4')),indices=tb(IA,'SCALAR'))
mp.update(attributes=dict(POSITION=tb(mP2.astype('<f4'),'VEC3',True),NORMAL=tb(mN2.astype('<f4'),'VEC3'),TEXCOORD_0=tb(lama['TEXCOORD_0'],'VEC2'),JOINTS_0=tb(lama['JOINTS_0'].astype('<u2'),'VEC4'),WEIGHTS_0=tb(lama['WEIGHTS_0'],'VEC4')),indices=tb(mi.astype('<u4'),'SCALAR'))
g['skins'][0]['inverseBindMatrices']=tb(ib,'MAT4')
e=io.BytesIO();Image.fromarray(T.clip(0,255).astype('u1')).save(e,'JPEG',quality=92,subsampling=0);g['images'][0]=dict(mimeType='image/jpeg',bufferView=taruh(e.getvalue()))
while len(baru)%4: baru.append(0)
g['materials'][0]['name']='badan';g['nodes'][[i for i,n in enumerate(g['nodes']) if n.get('mesh')==0][0]]['name']='badan'
g.update(accessors=ac,bufferViews=bv,buffers=[dict(byteLength=len(baru))]);j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
open(KELUAR,'wb').write(struct.pack('<III',0x46546C67,2,28+len(j)+len(baru))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(baru),0x004E4942)+bytes(baru));print('ukuran',28+len(j)+len(baru))
