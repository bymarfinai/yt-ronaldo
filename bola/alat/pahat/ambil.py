# pembaca GLB + peta "tiap piksel tekstur ada di titik 3D mana" (dipakai berkas lain)
import json,struct,io,numpy as np
from PIL import Image
def baca(f):
    b=open(f,'rb').read();L=struct.unpack('<I',b[12:16])[0];g=json.loads(b[20:20+L]);bin_=b[28+L:]
    def acc(i):
        a=g['accessors'][i];v=g['bufferViews'][a['bufferView']];n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']];dt={5121:'u1',5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']];s=np.dtype(dt).itemsize*n;st=v.get('byteStride',s);o=v.get('byteOffset',0)+a.get('byteOffset',0)
        r=np.frombuffer(bin_,'u1');r=np.lib.stride_tricks.as_strided(r[o:],(a['count'],s),(st,1)).copy().view(dt).reshape(-1,n);return r
    p=g['meshes'][0]['primitives'][0];im=g['images'][0];v=g['bufferViews'][im['bufferView']];o=v.get('byteOffset',0)
    return g,acc(p['attributes']['POSITION']),acc(p['attributes']['TEXCOORD_0']),acc(p['indices']).reshape(-1,3),bin_[o:o+v['byteLength']]
def peta(P,U,I,N):   # posisi 3D tiap piksel tekstur
    M=np.full((N,N,3),np.nan,'f4');T=np.full((N,N),-1,'i4')
    for t,(a,b,c) in enumerate(I):
        u=U[[a,b,c]]*N-.5;x0,y0=np.floor(u.min(0)-.7).astype(int);x1,y1=np.ceil(u.max(0)+.7).astype(int);x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,N-1),min(y1,N-1)
        d=(u[1,0]-u[0,0])*(u[2,1]-u[0,1])-(u[2,0]-u[0,0])*(u[1,1]-u[0,1])
        if abs(d)<1e-9 or x1<x0 or y1<y0: continue
        X,Y=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));w1=((X-u[0,0])*(u[2,1]-u[0,1])-(u[2,0]-u[0,0])*(Y-u[0,1]))/d;w2=((u[1,0]-u[0,0])*(Y-u[0,1])-(X-u[0,0])*(u[1,1]-u[0,1]))/d
        e=.08;k=(w1>=-e)&(w2>=-e)&(w1+w2<=1+e)
        if k.any(): M[Y[k],X[k]]=(P[a]+w1[k][:,None]*(P[b]-P[a])+w2[k][:,None]*(P[c]-P[a]));T[Y[k],X[k]]=t
    return M,T
