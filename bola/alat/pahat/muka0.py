# dipakai pisah.py: potret muka dari depan (warna + kedalaman) -> depan.png
from ambil import *
g,P,U,I,im=baca('rata.glb');A=np.asarray(Image.open('tex1.png'));N=2048
p=g['meshes'][0]['primitives'][0]['attributes']
b=open('rata.glb','rb').read();L=struct.unpack('<I',b[12:16])[0];bi=b[28+L:]
def acc(i):
    a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];n={'VEC4':4,'VEC3':3}[a['type']];dt={5121:'u1',5123:'<u2',5126:'<f4'}[a['componentType']];s=np.dtype(dt).itemsize*n;st=v.get('byteStride',s);o=v.get('byteOffset',0)+a.get('byteOffset',0);return np.lib.stride_tricks.as_strided(np.frombuffer(bi,'u1')[o:],(a['count'],s),(st,1)).copy().view(dt).reshape(-1,n)
J=acc(p['JOINTS_0']);W=acc(p['WEIGHTS_0']).astype(float);W/=W.sum(1,keepdims=True)
nm=[g['nodes'][j]['name'] for j in g['skins'][0]['joints']];h=nm.index([x for x in nm if x.endswith('Head')][0]);wh=(W*(J==h)).sum(1)
for a,b_ in ((.66,.69),(.69,.72),(.72,.76),(.76,.8),(.8,.9),(.9,1)): m=(P[:,1]>a)&(P[:,1]<b_)&(P[:,2]>.05);print(a,m.sum(),wh[m].min().round(3),wh[m].mean().round(3))
# albedo dari depan
R=1000;x0,x1,y0,y1=-.1,.1,.68,.88;im2=np.zeros((R,R,3),'u1');zb=np.full((R,R),-9.)
nz=np.cross(P[I[:,1]]-P[I[:,0]],P[I[:,2]]-P[I[:,0]])[:,2]
for a,b_,c in I[(P[I][:,:,1].max(1)>y0)&(P[I][:,:,2].min(1)>.02)&(nz>0)]:
    q=np.stack([(P[[a,b_,c],0]-x0)/(x1-x0)*R,(y1-P[[a,b_,c],1])/(y1-y0)*R],1);X0,Y0=np.maximum(np.floor(q.min(0)).astype(int),0);X1,Y1=np.minimum(np.ceil(q.max(0)).astype(int),R-1)
    if X1<X0 or Y1<Y0: continue
    d=(q[1,0]-q[0,0])*(q[2,1]-q[0,1])-(q[2,0]-q[0,0])*(q[1,1]-q[0,1])
    if abs(d)<1e-9: continue
    X,Y=np.meshgrid(np.arange(X0,X1+1),np.arange(Y0,Y1+1));w1=((X-q[0,0])*(q[2,1]-q[0,1])-(q[2,0]-q[0,0])*(Y-q[0,1]))/d;w2=((q[1,0]-q[0,0])*(Y-q[0,1])-(X-q[0,0])*(q[1,1]-q[0,1]))/d
    k=(w1>=-.02)&(w2>=-.02)&(w1+w2<=1.02);z=P[a,2]+w1*(P[b_,2]-P[a,2])+w2*(P[c,2]-P[a,2]);k&=z>zb[Y,X]
    uv=U[a]+w1[...,None]*(U[b_]-U[a])+w2[...,None]*(U[c]-U[a]);t=np.clip((uv*N).astype(int),0,N-1);zb[Y[k],X[k]]=z[k];im2[Y[k],X[k]]=A[t[k][:,1],t[k][:,0]]
Image.fromarray(im2).save('depan.png');np.save('zb.npy',zb)
zz=np.where(zb>-1,zb,np.nan);dx=np.gradient(zz,axis=1)*5000;dy=np.gradient(zz,axis=0)*5000;s=np.clip(150-dx*60-dy*60,0,255);s=np.nan_to_num(s);Image.fromarray(np.concatenate([im2,np.repeat(s[...,None],3,2).astype('u1')],1)).save('depan2.png')
m=(P[:,1]>.68)&(P[:,2]>.05);print('titik muka',m.sum())
