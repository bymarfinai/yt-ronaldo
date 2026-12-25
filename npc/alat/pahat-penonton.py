# Penonton ringan: tiap bentuk di npc/penonton-resep.json diracik seperti NPC biasa, lalu disederhanakan jadi tiga tingkat (dekat ±2.200 segitiga, sedang ±360, jauh ±170).
#   python3 npc/alat/pahat-penonton.py dist/npc/penonton            → dist/npc/penonton/<nama>.glb (untuk bahan muka) dan bentuk.json (dibaca panggang-penonton.cjs)
# Warna tidak disimpan, hanya bagiannya (kulit, rambut, baju, celana, sepatu, aksesori, lis) dan gelap-terangnya, supaya bisa diganti per orang.
import os,sys,json,io,struct,base64,importlib.util
SINI=os.path.dirname(os.path.abspath(__file__));A=sys.argv;sys.argv=A[:1];sp=importlib.util.spec_from_file_location('racik_npc',os.path.join(SINI,'racik-npc.py'));RN=importlib.util.module_from_spec(sp);sp.loader.exec_module(RN);sys.argv=A
np=RN.np;from PIL import Image
KUNCI=dict(kulit='#c89064',rambut='#000000',baju='#0000ff',celana='#00ff00',sepatu='#ff00ff',topi='#ffff00',lis='#00ffff')
BAGIAN=['kulit','rambut','baju','celana','sepatu','topi','lis'];TULANG=['Hips','Spine','Spine1','Spine2','Neck','Head']+[s+n for s in('Left','Right') for n in('Shoulder','Arm','ForeArm','Hand','UpLeg','Leg','Foot','ToeBase')]
PETA=[TULANG.index(n) if n in TULANG else TULANG.index(n[:5].rstrip('H')+'Hand' if False else ('Left' if n.startswith('Left') else 'Right')+'Hand') if 'Hand' in n else TULANG.index('LeftToeBase') if n.startswith('LeftToe') else TULANG.index('RightToeBase') if n.startswith('RightToe') else TULANG.index('Head') for n in RN.nmj]
def resep(n,d):
    b=json.loads(json.dumps(d['busana']));K=KUNCI
    if 'celana' in b: b['celana']['warna']=K['celana']
    if 'atasan' in b: b['atasan'].update(warna=K['baju'],lis=K['lis'])
    if 'topi' in b: b['topi'].update(warna=K['topi'],lis=K['lis'])
    if 'kerudung' in b: b['kerudung'].update(warna=K['topi'],ciput=K['topi'])
    if 'rambut' in b: b['rambut']['ikat']=K['lis']
    if 'atasan' not in b: b['kerahBulat']=K['lis']
    b['alas']='sepatu';b['sol']=K['sepatu'];return RN.resep(n,dict(gaya=d.get('gaya','botak'),**{k:v for k,v in d.items() if k not in('busana','gaya','muka')},kulit=K['kulit'],rambut=K['rambut'],baju=K['baju'],warnaKerah=K['baju'],warnaSisi=None,celana=K['celana'],kausKaki=K['celana'],sepatu=K['sepatu'],busana=b))
def buka(f):
    d=open(f,'rb').read();L=struct.unpack('<I',d[12:16])[0];g=json.loads(d[20:20+L]);B=d[28+L:]
    def acc(i): a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']];dt={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']];return np.frombuffer(B,dt,a['count']*n,v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,n).copy()
    m={n['name']:g['meshes'][n['mesh']]['primitives'][0] for n in g['nodes'] if 'mesh' in n};v=g['bufferViews'][g['images'][0]['bufferView']];im=np.asarray(Image.open(io.BytesIO(B[v.get('byteOffset',0):][:v['byteLength']])).convert('RGB')).astype(float);return g,acc,m,im
def golong(c,kepala):                                                                  # warna kunci → bobot bagian + terang
    c=c/255.;mx=c.max(1);k=np.array([[int(KUNCI[b][i:i+2],16)/255. for i in(1,3,5)] for b in BAGIAN]);w=np.zeros((len(c),7));n=c/(mx[:,None]+1e-6);kn=k/(k.max(1)[:,None]+1e-6);d=((n[:,None]-kn[None])**2).sum(2);d[:,1]=9;i=d.argmin(1);t=mx/np.maximum(k.max(1)[i],1e-6)
    w[np.arange(len(c)),i]=1;kl=(i==0);t2=np.clip(mx/k[0].max(),0,1)
    r=kl&(t2<.80)&kepala;h=np.clip((.86-t2)/.62,0,1);w[r,0]=(1-h)[r];w[r,1]=h[r];g=mx<.16;w[g]=0;w[g,1]=1;t=np.where(w[:,1]>0,1,t);return w,np.clip(t,.55,1.1)
def lapis(V,N,W,K,T,F,uv=None):                                                        # titik kembar disatukan supaya bisa disederhanakan
    _,a,iv=np.unique(np.round(V,5),axis=0,return_index=True,return_inverse=True);iv=iv.ravel();F=iv[F];F=F[(F[:,0]!=F[:,1])&(F[:,1]!=F[:,2])&(F[:,2]!=F[:,0])];n=np.stack([np.bincount(iv,N[:,i]) for i in range(3)],1);n/=np.linalg.norm(n,axis=1)[:,None]+1e-9;return V[a],n,W[a],K[a],T[a],F
def ringkas(V,N,W,K,T,F,jumlah,galat,wk=.9):
    v=V.astype('<f4').copy();i=F.ravel().astype(np.uint32).copy();a=np.ascontiguousarray(np.concatenate([N*.5,K*1.0],1).astype('<f4'));w=np.array([.35]*3+[wk]*K.shape[1],'<f4');d=np.zeros(len(i),np.uint32)
    n=RN._mo.meshopt_simplifyWithAttributes(d.ctypes.data,i.ctypes.data,len(i),v.ctypes.data,len(v),12,a.ctypes.data,a.shape[1]*4,w.ctypes.data,a.shape[1],None,jumlah*3,galat,0,None);f=d[:n].reshape(-1,3).astype(int)
    p,iv=np.unique(f,return_inverse=True);return V[p],N[p],W[p],K[p],T[p],iv.reshape(-1,3)
def ringkasTopi(L,F,jm,gl,wk,jenis):                                                     # topi sedikit dilonggarkan di tingkat sedang dan jauh, dan punya jatah segitiga sendiri, kalau tidak ia yang pertama habis
    V,N,W,K,T=L;tp=(K[:,5]+K[:,6]>.5)&(V[:,1]>.83)&(W[:,TULANG.index('Head')]>.9);t=tp[F].all(1);ft=F[t&~((K[F,6]>.5).all(1)&(jenis=='bucket')&(jm<400))];n=dict(pet=(260,60,30),bucket=(420,64,34))[jenis][(jm<400)+(jm<200)]
    a=ringkas(V,N,W,K,T,F[~t],jm-n,gl,wk);b=ringkas(V,N,W,K,T,ft,n,1.,.4);b=(b[0]+b[1]*(0 if jm>400 else .007)*[1,.3,1],*b[1:]);return *[np.concatenate([x,y]) for x,y in zip(a[:5],b[:5])],np.concatenate([a[5],b[5]+len(a[0])])
b64=lambda a,dt:base64.b64encode(np.ascontiguousarray(a).astype(dt).tobytes()).decode()
def tulang3(J,W):
    w=np.zeros((len(J),len(TULANG)));P_=np.array(PETA)[J];np.add.at(w,(np.arange(len(J))[:,None],P_),W);i=np.argsort(-w,1)[:,:3];x=np.take_along_axis(w,i,1);x/=x.sum(1)[:,None];return w,i,x
def satu(a):
    n,d,out=a;r=resep(n,d);id_=n+('@'+d['umur'] if d.get('umur') else '');f=RN.R.racik(id_,{n:r},out);g_=os.path.join(out,n+'.glb');os.replace(f,g_);RN.tulis(g_,r)
    g,acc,m,im=buka(g_);o=[]
    pr=m['badan'];at=pr['attributes'];V,N,U=[acc(at[k]).astype(float) for k in('POSITION','NORMAL','TEXCOORD_0')];J=acc(at['JOINTS_0']);W=acc(at['WEIGHTS_0']).astype(float);W/=W.sum(1)[:,None];F=acc(pr['indices']).reshape(-1,3).astype(int);H=im.shape[0];c=im[np.clip((U[:,1]*H).astype(int),0,H-1),np.clip((U[:,0]*im.shape[1]).astype(int),0,im.shape[1]-1)];K,T=golong(c,V[:,1]>.62)
    K[len(RN.P):]=np.eye(7)[1];T[len(RN.P):]=1;y=V[:,1];K[(y<.62)&(K[:,1]>0)]=np.eye(7)[0]
    w,_,_=tulang3(J,W);S=[(V,N,w,K,T,F)];pr=m['busana'];at=pr['attributes'];V,N=[acc(at[k]).astype(float) for k in('POSITION','NORMAL')];C=acc(at['COLOR_0'])[:,:3]/255.;C=np.where(C<=.0031308,C*12.92,1.055*C**(1/2.4)-.055)*255;w,_,_=tulang3(acc(at['JOINTS_0']),acc(at['WEIGHTS_0']).astype(float));K,T=golong(C,V[:,1]>.62);S.append((V,N,w,K,T,acc(pr['indices']).reshape(-1,3).astype(int)))
    L=[];k=0
    for i in range(5): L.append(np.concatenate([s[i] for s in S]))
    F=np.concatenate([S[0][5],S[1][5]+len(S[0][0])]);V,N,w,K,T,F=lapis(*L,F);hs=dict(muka=d['muka'],skala=g['nodes'][[i for i,x in enumerate(g['nodes']) if x.get('name')=='muka'][0]]['extras']['tokoh']['skala'],tingkat=[])
    pr=m['muka'];at=pr['attributes'];mV,mN,mU=[acc(at[k]).astype(float) for k in('POSITION','NORMAL','TEXCOORD_0')];mF=acc(pr['indices']).reshape(-1,3).astype(int)
    for jm,gl,mj in((2200,.02,90),(360,.12,24),(170,1.,10)):
        v,n_,w_,k_,t_,f_=ringkas(V,N,w,K,T,F,jm,gl,.9 if jm>200 else 3.) if not d['busana'].get('topi') else ringkasTopi((V,N,w,K,T),F,jm,gl,.9 if jm>200 else 3.,d['busana']['topi']['jenis']);i=np.argsort(-w_,1)[:,:3];x=np.take_along_axis(w_,i,1);x/=x.sum(1)[:,None]
        q=ringkas(mV+mN*.0022,mN,mU,mU*2,np.ones(len(mV)),mF,mj,.05);hs['tingkat'].append(dict(n=len(v),f=len(f_),P=b64(v*20000,'<i2'),N=b64(n_*127,'i1'),J=b64(i,'u1'),W=b64(np.round(x*255),'u1'),K=b64(np.round(k_[:,1:]*255),'u1'),T=b64(np.round(t_*200),'u1'),F=b64(f_,'<u2'),mn=len(q[0]),mP=b64(q[0]*20000,'<i2'),mN=b64(q[1]*127,'i1'),mU=b64(np.clip(q[2],0,1)*65535,'<u2'),mF=b64(q[5],'<u2')))
    print(n,[(t['n'],t['f'],t['mn']) for t in hs['tingkat']],flush=True);return n,hs
if __name__=='__main__':
    from multiprocessing import Pool
    D={k:v for k,v in json.load(open(os.path.join(SINI,'../penonton-resep.json'))).items() if k!='_'};out=sys.argv[1];os.makedirs(out,exist_ok=True)
    with Pool(4) as p: H=dict(p.imap_unordered(satu,[(n,d,out) for n,d in D.items()]))
    json.dump(dict(tulang=TULANG,bagian=BAGIAN,bentuk={n:H[n] for n in D}),open(os.path.join(out,'bentuk.json'),'w'));print(os.path.getsize(os.path.join(out,'bentuk.json'))//1024,'KB')
