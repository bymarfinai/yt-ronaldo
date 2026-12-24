# langkah 4: lepas alis, bola mata, mulut dari kepala, tambah lapisan "muka" -> jadi.glb
# pisahkan muka: ratakan & bersihkan alis + mulut, putihkan bola mata, tambah lapisan muka (mesh "muka") yang digambar saat jalan
from muka0 import *
from scipy.sparse import coo_matrix,diags,identity
from scipy.sparse.linalg import spsolve
from scipy import ndimage as nd
im=im2.astype('f4');lum=im.mean(2);yy,xx=np.mgrid[:R,:R]
px=lambda q:np.stack([(q[...,0]-x0)/(x1-x0)*R,(y1-q[...,1])/(y1-y0)*R],-1)
alis=(lum<110)&(yy<175)&(yy>25)&(xx>70)&(xx<930);lab,n=nd.label(alis);uk=nd.sum(alis,lab,range(1,n+1));alis=np.isin(lab,1+np.argsort(uk)[-2:]);alis=nd.binary_fill_holes(alis)
kol=[]
for a,b_ in ((0,500),(500,1000)):
    c=np.flatnonzero(alis[:,a:b_].any(0))+a;s=(1-np.cos(np.linspace(0,np.pi,26)))/2;c=c[0]+(c[-1]-c[0])*s;L_=[]
    for x in c:
        r=np.flatnonzero(alis[:,int(round(x))]);L_.append([round(float(x),1),int(r[0]),int(r[-1])])
    t=np.array(L_,float);
    for k in (1,2): t[2:-2,k]=nd.gaussian_filter1d(t[:,k],1.0)[2:-2]
    kol.append(t.round(1).tolist())
hue=im[...,1]/(im[...,0]+1);mul=(yy>630)&(yy<780)&(xx>295)&(xx<705)&((lum>200)|(lum<120)|(hue>.75));mul=nd.binary_fill_holes(nd.binary_closing(mul,iterations=6))
rusak=nd.binary_dilation(alis,iterations=20)|nd.binary_dilation(mul,iterations=22)|((np.abs((xx-500)/285.)**3+np.abs((yy-738)/140.)**3<1)&(yy>606))
mata=[(287,332,121),(715,332,119)];pup=[(315,338,82),(690,338,82)]
# isi warna kulit: Laplace pada kisi 250
def tambal(src,mask):
    s=src[::4,::4].reshape(-1,3);k=mask.reshape(250,4,250,4).any((1,3));n=62500;id_=np.arange(n).reshape(250,250);r=[];c=[]
    for a,b_ in ((id_[1:],id_[:-1]),(id_[:,1:],id_[:,:-1])): r+=[a.ravel(),b_.ravel()];c+=[b_.ravel(),a.ravel()]
    r=np.concatenate(r);c=np.concatenate(c);Am=coo_matrix((np.ones(len(r)),(r,c)),(n,n)).tocsr();f=np.flatnonzero(k.ravel());o=np.flatnonzero(~k.ravel());Lp=diags(np.asarray(Am.sum(1)).ravel())-Am
    x=s.copy();x[f]=np.stack([spsolve(Lp[f][:,f].tocsc(),-(Lp[f][:,o]@s[o,i])) for i in range(3)],1);return nd.zoom(x.reshape(250,250,3),(4,4,1),order=1)
k1=tambal(im,rusak);pm=np.zeros((R,R),bool)
for a,b_,c in pup: pm|=(xx-a)**2+(yy-b_)**2<c*c
k2=tambal(im,pm)
pos=np.load('M.npy');ada=~np.isnan(pos[...,0]);sel=ada&(pos[...,1]>y0)&(pos[...,1]<y1)&(pos[...,2]>.03)&(np.abs(pos[...,0])<.1)
q=np.clip(px(pos[sel]).round().astype(int),0,R-1);T1=A.astype('f4').copy();c=T1[sel];zf=zb[q[:,1],q[:,0]];dekat=pos[sel][:,2]>zf-.1
m=rusak[q[:,1],q[:,0]]&dekat;c[m]=k1[q[m,1],q[m,0]];m=pm[q[:,1],q[:,0]]&dekat;c[m]=k2[q[m,1],q[m,0]];T1[sel]=c
i_=nd.distance_transform_edt(~ada,return_distances=False,return_indices=True);T1=T1[i_[0],i_[1]];Image.fromarray(T1.clip(0,255).astype('u1')).save('tex2.png')
# geometri
_,ke=np.unique(np.round(P,5),axis=0,return_inverse=True);ke=ke.ravel();n=ke.max()+1;cnt=np.bincount(ke,minlength=n);X=np.stack([np.bincount(ke,P[:,i],n)/cnt for i in range(3)],1);F=ke[I];F0=F
e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);e=np.concatenate([e,e[:,::-1]]);Am=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(n,n)).tocsr();Am.data[:]=1
pq=px(X);ip=np.clip(pq.round().astype(int),0,R-1);dl=(pq>0).all(1)&(pq<R).all(1);geo=(nd.binary_dilation(alis,iterations=24)&(yy<205)|(((xx-500)/300.)**2+((yy-700)/125.)**2<1));reg=dl&geo[ip[:,1],ip[:,0]]&(X[:,2]>zb[ip[:,1],ip[:,0]]-.05)
dg=np.asarray(Am.sum(1)).ravel();Lp=identity(n)-diags(1/dg)@Am;f=np.flatnonzero(reg);o=np.flatnonzero(~reg);B=(Lp.T@Lp).tocsr()
Xn=X.copy()
for i in range(3): Xn[f,i]=spsolve((B[f][:,f]+1e-9*identity(len(f))).tocsc(),-(B[f][:,o]@X[o,i]))
print('titik diratakan',len(f),'z maks geser',np.abs(Xn-X)[:,2].max())
from scipy.interpolate import RBFInterpolator
ml=lambda q,f:((q[:,0]-500)/(300.*f))**2+((q[:,1]-700)/(125.*f))**2<1
dep=dl&(X[:,2]>zb[ip[:,1],ip[:,0]]-.004)&(pq[:,1]>610);cc=dep&ml(pq,1.5)&~ml(pq,1.02);S=RBFInterpolator(pq[cc]/1000,X[cc,2],smoothing=1e-6);pn=px(Xn);mm=reg&ml(pq,1);Xn[mm,2]=S(pn[mm]/1000)
def nor(X,F):
    v=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]]);N_=np.zeros_like(X)
    for i in range(3): np.add.at(N_,F[:,i],v)
    return N_/(np.linalg.norm(N_,axis=1)[:,None]+1e-12)
Nn=nor(Xn,F);No=acc(p['NORMAL']);dekat=nd.binary_dilation(geo,iterations=70)&~(((xx-287)**2+(yy-332)**2<135**2)|((xx-715)**2+(yy-332)**2<135**2)|(((xx-500)/110.)**2+((yy-500)/100.)**2<1));u2=dl&dekat[ip[:,1],ip[:,0]]&(X[:,2]>.03)
Wk=diags(1/dg)@Am
for _ in range(16): Nn[u2]=(Nn*.4+.6*(Wk@Nn))[u2];Nn/=np.linalg.norm(Nn,axis=1)[:,None]+1e-12
mz=dep&ml(pn,1.35)|mm;h=.004;qn=pn[mz]/1000;gx_=(S(qn+[h,0])-S(qn-[h,0]))/(2*h)/(x1-x0);gy_=-(S(qn+[0,h])-S(qn-[0,h]))/(2*h)/(y1-y0);Na=np.stack([-gx_,-gy_,np.ones(len(qn))],1);Na/=np.linalg.norm(Na,axis=1)[:,None]
rr=np.sqrt(((pn[mz,0]-500)/300)**2+((pn[mz,1]-700)/125)**2);bw=np.clip((1.35-rr)/.3,0,1)[:,None];Nn[mz]=Na*bw+Nn[mz]*(1-bw);Nn/=np.linalg.norm(Nn,axis=1)[:,None]+1e-12;u2|=mz
P2=P.copy();N2=No.copy();ub=reg[ke];P2[ub]=Xn[ke][ub];ub=u2[ke];N2[ub]=Nn[ke][ub]
# lapisan muka: segitiga depan
nzz=np.cross(P2[I[:,1]]-P2[I[:,0]],P2[I[:,2]]-P2[I[:,0]])[:,2];C=P2[I].mean(1);cp=px(C);tr=(cp[:,0]>30)&(cp[:,0]<970)&(cp[:,1]>150)&(cp[:,1]<900)&(C[:,2]>.05)&(nzz>0);hd=((cp[:,0]-500)**2+(cp[:,1]-500)**2<100**2)|((np.abs(cp[:,0]-500)<60)&(cp[:,1]<580));tr&=~hd
Fm=I[tr];v,inv=np.unique(Fm.ravel(),return_inverse=True);Vm=P2[v]+N2[v]*.0007;uvm=px(P2[v])/R
print('muka',tr.sum(),'segitiga')
# kedalaman permukaan rata untuk alis
import itertools
from scipy.interpolate import LinearNDInterpolator
s=(pq[:,0]>-20)&(pq[:,0]<1020)&(pq[:,1]>-90)&(X[:,2]>.04)&(pq[:,1]<260)&(Nn[:,2]>.05);D=LinearNDInterpolator(pq[s],Xn[s,2]);gx=np.arange(0,1001,10);gy=np.arange(-60,241,10);G=D(*np.meshgrid(gx,gy));_i=nd.distance_transform_edt(np.isnan(G),return_distances=False,return_indices=True);G=G[_i[0],_i[1]]
def tambah(g,bi,arr,ct,ty,tg=None,mm=False):
    while len(bi)%4: bi.append(0)
    a=arr.tobytes();g['bufferViews'].append(dict(buffer=0,byteOffset=len(bi),byteLength=len(a),**({'target':tg} if tg else {})));bi+=a;d=dict(bufferView=len(g['bufferViews'])-1,componentType=ct,count=len(arr) if arr.ndim>1 else arr.size,type=ty)
    if mm: d.update(min=arr.min(0).tolist(),max=arr.max(0).tolist())
    g['accessors'].append(d);return len(g['accessors'])-1
g2=json.loads(json.dumps(g));bb=bytearray(bi);tulisv=lambda i,V:None
at=g2['meshes'][0]['primitives'][0]['attributes'];at['POSITION']=tambah(g2,bb,P2.astype('<f4'),5126,'VEC3',34962,True);at['NORMAL']=tambah(g2,bb,N2.astype('<f4'),5126,'VEC3',34962)
g2['materials'].append(dict(name='muka',alphaMode='BLEND',pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=.8)))
Jt=J[v].astype('<u2');Wt=W[v].astype('<f4')
g2['meshes'].append(dict(name='muka',primitives=[dict(attributes=dict(POSITION=tambah(g2,bb,Vm.astype('<f4'),5126,'VEC3',34962,True),NORMAL=tambah(g2,bb,N2[v].astype('<f4'),5126,'VEC3',34962),TEXCOORD_0=tambah(g2,bb,uvm.astype('<f4'),5126,'VEC2',34962),JOINTS_0=tambah(g2,bb,Jt,5123,'VEC4',34962),WEIGHTS_0=tambah(g2,bb,Wt,5126,'VEC4',34962)),indices=tambah(g2,bb,inv.astype('<u4'),5125,'SCALAR',34963),material=len(g2['materials'])-1)]))
inode=[i for i,x in enumerate(g2['nodes']) if 'mesh' in x][0];g2['nodes'].append(dict(name='muka',mesh=len(g2['meshes'])-1,skin=g2['nodes'][inode]['skin']))
nb=len(g2['nodes'])-1;pr=[x for x in g2['nodes'] if inode in x.get('children',[])];(pr[0]['children'] if pr else g2['scenes'][g2.get('scene',0)]['nodes']).append(nb)
k=[int(x) for x in np.median(k1[230:430,430:470].reshape(-1,3),0)]
g2['nodes'][nb]['extras']=dict(muka=dict(kotak=[x0,x1,y0,y1],alis=kol,z=np.round(G,4).tolist(),langkah=[10,10,-60],mata=mata,pupil=[(315,338,72),(690,338,72)],kulit=k,mulut=[500,645,191]))
# buang data yang tak terpakai & tulis
e=io.BytesIO();Image.open('tex2.png').save(e,'JPEG',quality=92,subsampling=0);iv=g2['images'][0]['bufferView'];pakai=set();
for a in g2['meshes']:
    for q_ in a['primitives']: pakai|=set(q_['attributes'].values())|{q_['indices']}
for s_ in g2['skins']: pakai.add(s_['inverseBindMatrices'])
baru=bytearray();bv=[];ac=[];map_={}
def taruh(d,extra):
    while len(baru)%4: baru.append(0)
    bv.append(dict(buffer=0,byteOffset=len(baru),byteLength=len(d),**extra));baru.extend(d);return len(bv)-1
for a_ in sorted(pakai):
    a=g2['accessors'][a_];v_=g2['bufferViews'][a['bufferView']];nn={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']];sz={5121:1,5123:2,5125:4,5126:4}[a['componentType']]*nn;st=v_.get('byteStride',sz);o=v_.get('byteOffset',0)+a.get('byteOffset',0);d=np.lib.stride_tricks.as_strided(np.frombuffer(bytes(bb),'u1')[o:],(a['count'],sz),(st,1)).copy().tobytes()
    a=dict(a);a.pop('byteOffset',None);a['bufferView']=taruh(d,{});map_[a_]=len(ac);ac.append(a)
g2['images'][0]=dict(mimeType='image/jpeg',bufferView=taruh(e.getvalue(),{}))
for a in g2['meshes']:
    for q_ in a['primitives']: q_['attributes']={k_:map_[x] for k_,x in q_['attributes'].items()};q_['indices']=map_[q_['indices']]
for s_ in g2['skins']: s_['inverseBindMatrices']=map_[s_['inverseBindMatrices']]
while len(baru)%4: baru.append(0)
g2['accessors']=ac;g2['bufferViews']=bv;g2['buffers']=[dict(byteLength=len(baru))];j=json.dumps(g2,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
open('jadi.glb','wb').write(struct.pack('<III',0x46546C67,2,28+len(j)+len(baru))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(baru),0x004E4942)+bytes(baru));print('ukuran',28+len(j)+len(baru),'kulit',k,'kol',kol[0][0],kol[0][12],kol[0][-1])
