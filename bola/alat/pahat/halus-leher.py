# Haluskan pantulan cahaya yang belang di leher dan tepat di atas kuping. Yang diubah hanya NORMAL (arah permukaan): bentuk, tekstur, rangka, dan ukuran berkas tetap.
#   python3 bola/alat/pahat/halus-leher.py masuk.glb keluar.glb
# Hanya perlu untuk ronaldo.glb dan messi.glb: badannya memakai normal asli Tripo yang acak di leher. Pemain racikan sudah dihaluskan racik.py.
import sys,os,json,struct,io,numpy as np
from PIL import Image
from scipy.sparse import coo_matrix,diags
B=bytearray(open(sys.argv[1],'rb').read());L=struct.unpack('<I',B[12:16])[0];g=json.loads(bytes(B[20:20+L]));O=28+L
TP={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}
def acc(i):
    a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4}[a['type']];dt=np.dtype(TP[a['componentType']]);s=v.get('byteStride',dt.itemsize*n);assert s==dt.itemsize*n
    o=O+v.get('byteOffset',0)+a.get('byteOffset',0);return np.frombuffer(bytes(B[o:o+a['count']*s]),dt).reshape(-1,n).copy(),o
p=g['meshes'][0]['primitives'][0];P,_=acc(p['attributes']['POSITION']);N,oN=acc(p['attributes']['NORMAL']);U,_=acc(p['attributes']['TEXCOORD_0']);I=acc(p['indices'])[0].reshape(-1,3).astype(int);assert N.dtype=='<f4'
im=g['images'][0];v=g['bufferViews'][im['bufferView']];o=O+v.get('byteOffset',0);T=np.asarray(Image.open(io.BytesIO(bytes(B[o:o+v['byteLength']]))).convert('RGB')).astype(float);h=len(T)
_,ke=np.unique(np.round(P,5),axis=0,return_inverse=True);ke=ke.ravel();n=ke.max()+1;X=np.zeros((n,3));X[ke]=P
c=np.zeros((n,3));w_=np.bincount(ke,minlength=n);np.add.at(c,ke,T[(U[:,1]*h).astype(int).clip(0,h-1),(U[:,0]*h).astype(int).clip(0,h-1)]);c/=w_[:,None]
F=ke[I];fn=np.cross(X[F[:,1]]-X[F[:,0]],X[F[:,2]]-X[F[:,0]]);G=np.zeros((n,3))
for i in range(3): np.add.at(G,F[:,i],fn)
G/=np.linalg.norm(G,axis=1)[:,None]+1e-12;K=np.zeros((n,3));np.add.at(K,ke,N);K/=np.linalg.norm(K,axis=1)[:,None]+1e-12
sm=lambda a,b,x:(lambda t:t*t*(3-2*t))(np.clip((x-a)/(b-a),0,1));x,y,z=np.abs(X[:,0]),X[:,1],X[:,2]
kulit=(c[:,0]>95)&(c[:,0]>c[:,1]*1.18)&(c[:,1]>c[:,2]*1.05)&(c[:,1]>c[:,0]*.42)
leher=sm(.625,.64,y)*(1-sm(.715,.75,y))*(1-sm(.02,.06,z))*(x<.15)                    # tengkuk dan sisi leher; bawah dagu dibiarkan
sisi=sm(.838,.85,y)*(1-sm(.905,.935,y))*sm(.066,.076,x)*(1-sm(.110,.116,x))*sm(-.05,-.03,z)*(1-sm(.045,.07,z))   # garis terang tepat di atas kuping; kuping dan pipi tidak disentuh
w=np.maximum(leher,sisi);w=np.where(leher>sisi,w*(kulit|(y<.66)),w)
E=np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]);E=np.concatenate([E,E[:,::-1]]);E=np.unique(E,axis=0)
e=np.linalg.norm(X[E[:,0]]-X[E[:,1]],axis=1);D=G.copy();k=(leher>0)&(y>.645)&(y<.715)&(x<.09)                                          # leher: arah keluar dari sumbunya (tabung), sedikit menunduk seperti leher tertutup kepala
zc=(X[k,2].max()+X[k,2].min())/2;t=np.stack([X[:,0],-.06*np.hypot(X[:,0],X[:,2]-zc),X[:,2]-zc],1);t/=np.linalg.norm(t,axis=1)[:,None]+1e-12;u=(leher*sm(.0,.5,(G*t).sum(1)))[:,None];D=D*(1-u)+t*u
TBL=1.045;C=np.array([0,.845,-.015]);R=np.array([.127,.122,.127]);r=(X-C)/R;d_=(np.abs(r)**3).sum(1)**(1/3);t=np.sign(r)*np.abs(r)**2/R;t/=np.linalg.norm(t,axis=1)[:,None]+1e-12;kpg=(sisi>0)&(leher<=0)&(d_>TBL);u=(sisi*(leher<=0)*~kpg*sm(.80,.86,d_))[:,None];D=D*(1-u)+t*u     # pelipis: arah batok
s_=kpg[E[:,0]]==kpg[E[:,1]];A=coo_matrix((s_/(e+.002),(E[:,0],E[:,1])),(n,n)).tocsr();A=diags(1/np.maximum(np.asarray(A.sum(1)).ravel(),1e-9))@A     # kuping dan batok tidak saling menarik
K=np.where(w[:,None]>0,D*w[:,None]+K*(1-w[:,None]),K);K/=np.linalg.norm(K,axis=1)[:,None]+1e-12
for _ in range(25): K=K*(1-.75*w[:,None])+.75*w[:,None]*(A@K);K/=np.linalg.norm(K,axis=1)[:,None]+1e-12
q=w[ke]>0;L0=N[q].copy();N[q]=K[ke][q];B[oN:oN+N.nbytes]=N.astype('<f4').tobytes();open(sys.argv[2],'wb').write(B)
print(os.path.basename(sys.argv[1]),'titik diubah',int(q.sum()),'dari',len(P),'· putaran rata-rata %.1f°'%np.degrees(np.arccos((L0*N[q]).sum(1).clip(-1,1))).mean())
