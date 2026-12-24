# langkah 3: haluskan arah permukaan kulit lengan dan lutut (titik tidak digeser) -> rata.glb
from ambil import *
from scipy.sparse import coo_matrix,diags
f='bersih.glb';b=open(f,'rb').read();L=struct.unpack('<I',b[12:16])[0];g=json.loads(b[20:20+L]);bi=bytearray(b[28+L:]);_,P,U,I,im=baca(f);T=np.asarray(Image.open('tex1.png'),'f4');N=2048
u=np.clip((U*N).astype(int),0,N-1);c=T[u[:,1],u[:,0]];kulit=(c[:,1]>c[:,0]*.5)&(c[:,1]<c[:,0]*.9)&(c[:,0]>140)&(P[:,1]>.1)
_,ke=np.unique(np.round(P,5),axis=0,return_inverse=True);ke=ke.ravel();n=ke.max()+1;cnt=np.bincount(ke,minlength=n);X=np.stack([np.bincount(ke,P[:,i],n)/cnt for i in range(3)],1);K=np.bincount(ke,kulit,n)==cnt
F=ke[I];e=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);e=np.concatenate([e,e[:,::-1]]);A=coo_matrix((np.ones(len(e)),(e[:,0],e[:,1])),(n,n)).tocsr();A.data[:]=1
y=X[:,1];w=K*np.where(y<.32,1,np.where(y<.66,1,0))
tang=(np.abs(X[:,0])>.17)&(y<.45)&(y>.28);w=w*(~tang)          # telapak tidak disentuh
w=w*np.clip((.65-y)/.02,0,1)
D=diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1));W=D@A;X0=X.copy()
nf=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]]);Nn=np.zeros((n,3))
for i in range(3): np.add.at(Nn,F[:,i],nf)
Nn/=np.linalg.norm(Nn,axis=1)[:,None]+1e-12
k_=diags(K.astype(float));Wk=A@k_;Wk=diags(1/np.maximum(np.asarray(Wk.sum(1)).ravel(),1))@Wk
for _ in range(25):
    Nn=Nn+w[:,None]*.7*(Wk@Nn-Nn);Nn/=np.linalg.norm(Nn,axis=1)[:,None]+1e-12
p=g['meshes'][0]['primitives'][0]['attributes']
def isi(i,V,m):
    a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];st=v.get('byteStride',12);o=v.get('byteOffset',0)+a.get('byteOffset',0)
    for q in np.flatnonzero(m): bi[o+q*st:o+q*st+12]=V[q].astype('<f4').tobytes()
m=w[ke]>0;isi(p['NORMAL'],Nn[ke],m)
j=json.dumps(g,separators=(',',':')).encode();j+=b' '*(-len(j)%4);open('rata.glb','wb').write(struct.pack('<III',0x46546C67,2,28+len(j)+len(bi))+struct.pack('<II',len(j),0x4E4F534A)+j+struct.pack('<II',len(bi),0x004E4942)+bytes(bi))
