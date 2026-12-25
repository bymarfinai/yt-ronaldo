# Kulit halus satu warna seperti Ronaldo: dari gambar hanya brewok, cukuran, tahi lalat yang diambil; bayangan dan bercak kulitnya dibuang. Permukaan kepala ikut dihaluskan.
import numpy as np
from scipy import ndimage as nd
from scipy.spatial import cKDTree
sm=lambda a,b_,x:(lambda t:t*t*(3-2*t))(np.clip((np.asarray(x,float)-a)/(b_-a),0,1))
gs=nd.gaussian_filter;LENGKUNG=.017
def polos(C,kulit,rambut,rata,boleh=1.,lembut=None,putih=None,gradasi=None):           # putih = tempat brewok putih boleh ada (dikenali dari warnanya yang pucat, bukan dari gelapnya); C = gambar; kulit = warna kulit di gambar itu; rata = warna kulit tokoh; boleh = tempat bulu boleh ada; lembut = tempat cukuran (dibaurkan)
    lk=kulit.mean();dh=1-min(rambut.mean(),lk*.8)/lk;f=lambda A,s_,k=1.:sm(k*max(.09,.225*dh),(k+1)/2*max(.28,.58*dh),1-gs(A.mean(2),s_)/lk)*boleh
    b=f(C,1.)[...,None]
    if putih is not None: q=lambda a:(a[...,0]-a[...,2])/(a[...,0]+1);b=np.maximum(b,(sm(.06,.14,q(kulit)-q(np.stack([gs(C[...,i],1.5) for i in range(3)],-1)))*putih*boleh)[...,None])
    O=rata*(1-b)+C*b
    if lembut is not None and gradasi is not None:                                    # opsi `gradasi` (baris batas bawahnya, tiap kolom): cukuran tipis mengikuti gambar apa adanya dan habis di setinggi kuping, supaya leher tetap satu warna
        H=np.stack([gs(C[...,i],8) for i in range(3)],-1);b=gs(sm(.03,.15,1-gs(H.mean(2),3)/lk)*boleh*(1-sm(-40,45,np.arange(C.shape[0])[:,None]-gradasi)),9)[...,None];q=H*(rata/kulit);q[...,1]=np.minimum(q[...,1],q[...,0]*(max(rata[1]/rata[0],.74)+.02));q[...,2]=np.minimum(q[...,2],q[...,0]*(max(rata[2]/rata[0],.60)+.04));u=np.clip((rata[0]-q[...,0])/max(rata[0]-rambut[0],40),0,1);[q.__setitem__((...,i),np.minimum(q[...,i],q[...,0]*(rata[i]/rata[0]*(1-u)+min(rambut[i]/rambut[0],rata[i]/rata[0])*u+l_))) for i,l_ in((1,.05),(2,.07))];O=O*(1-lembut[...,None])+(rata*(1-b)+q*b)*lembut[...,None]          # rambut hitam (cukuran rambut cokelat/pirang juga tidak jadi merah muda: paling jauh di antara warna kulit dan rambutnya); di atas kulit oranye tidak jadi kebiruan atau kehijauan
    elif lembut is not None: H=np.stack([gs(C[...,i],7) for i in range(3)],-1);b=gs(f(H,3,.6),9)[...,None];O=O*(1-lembut[...,None])+(rata*(1-b)+H*b)*lembut[...,None]
    return O
def bintik(B,A,K):                                                        # bintik di pipi dan hidung (hanya pemain ber-`bintik` di acuan.json): dibawa apa adanya di atas kulit yang sudah halus
    H,W=K.shape;Y,X=np.mgrid[0:H,0:W];a=np.stack([gs(A[...,i],1.2) for i in range(3)],-1);r=a/(np.stack([gs(A[...,i],13) for i in range(3)],-1)+1);d=1-r.mean(2);ok=nd.binary_erosion(K,iterations=20)&(Y>545)&(Y<692)&(np.abs(X-400)<215)&~((np.abs(X-400)<88)&(Y>628))
    for cx in(293,507): ok&=np.hypot(X-cx,Y-520)>84
    l,n=nd.label((d>.016)&ok);u=np.bincount(l.ravel(),minlength=n+1);u[0]=0;m=gs(nd.binary_dilation((u[l]>14)&(u[l]<460),iterations=2).astype(float),1.2)[...,None];return B*(1-m+m*np.minimum(r,1)**1.5)
def kerut(B,A,M,kuat=1.):                                                  # opsi `kerut` (orang berumur): lipatan dahi, mata, dan pipi dibawa dari gambar A sebagai garis halus di atas kulit B yang sudah satu warna; M = kulit yang boleh berkerut (0..1)
    ada=nd.binary_erosion(M>.5,iterations=3);w=gs(ada.astype(float),11)+1e-6;a=np.stack([gs(A[...,i],1.4) for i in range(3)],-1);b=np.stack([gs(A[...,i]*ada,11)/w for i in range(3)],-1);r=np.where(ada[...,None],a/(b+1),1.)
    r=1-(1-r).clip(0,.30)*kuat*1.25;r=1-(1-r)*sm(.012,.05,1-r.mean(2))[...,None];m=gs(ada.astype(float),5)[...,None];m=(m-.5).clip(0,.5)*2;return B*(1-m+m*r)
_LP={}
def lipatan(P,k,F):                                                       # lipatan jala bawaan pahatan Ronaldo di pipi dekat mulut: titiknya (sudah digabung) dan segitiga di daerah itu
    if not _LP:
        c=P[F].mean(1);n=np.cross(P[F][:,1]-P[F][:,0],P[F][:,2]-P[F][:,0]);r=np.flatnonzero((c[:,1]>.720)&(c[:,1]<.752)&(c[:,2]>.085)&(np.abs(c[:,0])<.055));d,i=cKDTree(c[r]).query(c[r],k=50);m=(n[r][i]*(d<.02)[...,None]).sum(1);m/=np.linalg.norm(m,axis=1)[:,None];nn=n[r]/(np.linalg.norm(n[r],axis=1)[:,None]+1e-15)
        b=np.unique(k[F[r[(nn*m).sum(1)<.55]]]);_LP['v']=np.isin(k,b);_LP['t']=r
    return _LP['v'],_LP['t']
def ratakanLipatan(w0,P,k,F):                                             # titik lipatan diletakkan di permukaan mulus dari titik di sekelilingnya
    v,_=lipatan(P,k,F);dk=(P[:,1]>.67)&(P[:,1]<.775)&(P[:,2]>.045)&(np.abs(P[:,0])<.10)&~v;Q=w0[dk];o=w0.copy();i=np.flatnonzero(v);d,j=cKDTree(Q[:,:2]).query(w0[i][:,:2],k=60);q=Q[j]-w0[i][:,None];h=.009;W=np.exp(-(d/h)**2)+1e-6;x,y=q[...,0]/h,q[...,1]/h;B=np.stack([np.ones_like(x),x,y,x*x,x*y,y*y],2);M=np.einsum('nki,nkj,nk->nij',B,B,W)+np.eye(6)*1e-4;r=np.einsum('nki,nk,nk->ni',B,q[...,2],W);o[i,2]+=np.linalg.solve(M,r[...,None])[:,0,0];return o
def tanpaBrewok(C,kulit,mulai):                                             # pemain tanpa brewok: di muka bawah hanya tahi lalat/bintik kecil yang boleh ada
    Y=np.arange(C.shape[0])[:,None];l,n=nd.label((gs(C.mean(2),1)<.88*kulit.mean())&(Y>mulai));a=np.bincount(l.ravel(),minlength=n+1);a[0]=0;return 1-gs(nd.binary_dilation(a[l]>420,iterations=5).astype(float),2)*(Y>mulai)
def profil(w0,s,P,kiri=.0):                                               # muka dari samping (dahi, pangkal hidung, hidung, bibir, dagu) mengikuti siluet gambar samping; dari depan tidak berubah
    SK=.0004;YM=.8136;y=w0[:,1];ax=np.abs(w0[:,0]);dc=YM-(s.ac.dagu-520)*SK;yy=np.arange(dc+.006,.866,.003);K=s.K0;zt=np.array([(520-np.argmax(K[int(520-(v-YM)/SK)]))*SK for v in yy]);kp=(P[:,1]>.655)&(np.abs(P[:,0])<.2)&(w0[:,2]>.03);t=kp&(ax<.016)
    zc=np.array([w0[t&(np.abs(y-v)<.004),2].max() if (t&(np.abs(y-v)<.004)).any() else np.nan for v in yy]);o=~np.isnan(zc);zc=np.interp(yy,yy[o],zc[o]);d=nd.gaussian_filter1d(np.clip(zt-zc,-.016,.016),1.2);tp=sm(yy[0]-.001,yy[0]+.012,yy)*(1-sm(.848,.866,yy));d=d*tp
    lb=nd.gaussian_filter1d(d,9);hd=np.exp(-((yy-.772)/.040)**4);sp=(d-lb)*np.maximum(hd,.35);f=lambda a:np.interp(y,yy,a,left=0,right=0)
    o=w0.copy();o[:,2]+=(f(lb)*(1-sm(.045,.098,ax))+f(sp)*(1-sm(.014,.040,ax)))*kp*sm(.03,.06,w0[:,2]);k=(P[:,1]>.655)&(np.abs(P[:,0])<.2);o[:,2]-=LENGKUNG*sm(.028,.088,ax)*sm(.695,.735,y)*(1-sm(.858,.888,y))*sm(.0,.045,w0[:,2])*k;return o          # pipi dan pelipis melengkung ke belakang: mata terlihat utuh dari samping
def bukanBayangan(C,kulit,rambut=None):                                               # bayangan kulit lebih pekat warnanya daripada bulu: 0 di bayangan, 1 di bulu
    q=lambda a:(a[...,0]-a[...,2])/(a[...,0]+1)
    if rambut is not None and q(rambut)-q(kulit)>.08: return np.ones(C.shape[:2])          # bulu cokelat/merah sepekat bayangan: tidak bisa dibedakan dari warnanya
    return 1-sm(.13,.24,q(np.stack([gs(C[...,i],2) for i in range(3)],-1))-q(kulit))
def _telinga(P,lebih=.004):                                               # daun telinga = yang menonjol keluar dari batok di depan dan belakangnya
    x,y,z=np.abs(P[:,0]),P[:,1],P[:,2];v=np.arange(.73,.90,.01);b=[x[(np.abs(y-u)<.012)&(x<.16)&(((z>-.095)&(z<-.068))|((z>.030)&(z<.045)))].max(initial=.11) for u in v];return (x>np.maximum(np.interp(y,v,b)+lebih,.1165))&(x<.2)&(y>.735)&(y<.838)&(z>-.050)&(z<.010)
def tambalTelinga(sp,sn,P2,P):                                            # batok tanpa telinga: lubang bekas telinga ditutup lengkungan dari kulit di sekelilingnya
    f=lambda y,z:np.stack([np.ones_like(y),y,z,y*y,y*z,z*z,y**3,y*y*z,y*z*z,z**3],1);x=np.abs(P2[:,0]);te=cKDTree(P[_telinga(P,.002)]).query(P)[0]<.006;k=(P2[:,1]>.715)&(P2[:,1]<.90)&(P2[:,2]>-.095)&(P2[:,2]<.050)&(x>.085)&(x<.16)&~te
    q=(np.abs(sp[:,0])>.095)&(sp[:,1]>.738)&(sp[:,1]<.868)&(sp[:,2]>-.066)&(sp[:,2]<.018);A=[sp[~q]];B=[sn[~q]];Y,Z=[a.ravel() for a in np.meshgrid(np.arange(.739,.868,.0018),np.arange(-.0655,.018,.0018))];u=lambda y:(y-.80)/.08;v=lambda z:(z+.024)/.06
    for sd in(-1,1):
        i=k&(P2[:,0]*sd>0);M=f(u(P2[i,1]),v(P2[i,2]));c=np.linalg.solve(M.T@M+np.eye(10)*1e-2,M.T@x[i]);r=np.abs(M@c-x[i]);i2=r<max(.003,np.percentile(r,85));M=M[i2];c=np.linalg.solve(M.T@M+np.eye(10)*1e-3,M.T@x[i][i2]);X=f(u(Y),v(Z))@c;e=1e-3;dy=(f(u(Y+e),v(Z))@c-X)/e;dz=(f(u(Y),v(Z+e))@c-X)/e;n=np.stack([np.ones_like(X)*sd,-dy,-dz],1);A.append(np.stack([sd*X,Y,Z],1));B.append(n/np.linalg.norm(n,axis=1)[:,None])
    return np.concatenate(A),np.concatenate(B)
def haluskan(X,P,k,F,normal,h=.021,ulang=2,dekat=None):                               # tiap titik kepala ditarik ke lengkung mulus dari titik di sekitarnya; telinga, hidung, dan mulut tetap
    n=k.max()+1;V=np.zeros((n,3));V[k]=X;A=np.zeros((n,3));A[k]=P;kp=(A[:,1]>.640)&(np.abs(A[:,0])<.2);te=_telinga(A)&kp;ax=np.abs(A[:,0]);hd=(ax<.036)&(A[:,1]>.762)&(A[:,1]<.822)&(A[:,2]>.09);mu=(ax<.066)&(A[:,1]>.700)&(A[:,1]<.768)&(A[:,2]>.05)
    d1=cKDTree(A[te]).query(A,distance_upper_bound=.03)[0].clip(0,.03);d2=cKDTree(A[hd|mu]).query(A,distance_upper_bound=.03)[0].clip(0,.03);w=(sm(.0,.012,d1) if dekat is None else sm(.0,.003,d1)*(1-sm(dekat*.6,dekat,d1)))*sm(.0,.016,d2)*sm(.645,.668,A[:,1])*kp;i=np.flatnonzero(w>0)
    for _ in range(ulang):
        nv=normal(V,k[F]);s_=np.flatnonzero((V[:,1]>.61)&(np.abs(V[:,0])<.2)&~te&~hd&(np.linalg.norm(nv,axis=1)>.5));_,u=np.unique(np.round(V[s_]/.0035),axis=0,return_index=True);s_=s_[u];t=cKDTree(V[s_])
        for g in np.array_split(i,max(1,len(i)//3000)):
            d,j=t.query(V[g],k=110,distance_upper_bound=h*2.4);o=np.isfinite(d);j=np.where(o,j,0);q=V[s_[j]]-V[g][:,None];nj=nv[s_[j]];W=np.where(o,np.exp(-(d/h)**2),0);m=(nj*W[...,None]).sum(1);m/=np.linalg.norm(m,axis=1)[:,None]+1e-12;W=W*sm(.0,.5,(nj*m[:,None]).sum(2))
            a=np.where(np.abs(m[:,:1])<.8,[[1.,0,0]],[[0,1.,0]]);e1=np.cross(m,a);e1/=np.linalg.norm(e1,axis=1)[:,None];e2=np.cross(m,e1);x=(q*e1[:,None]).sum(2)/h;y=(q*e2[:,None]).sum(2)/h;z=(q*m[:,None]).sum(2);B=np.stack([np.ones_like(x),x,y,x*x,x*y,y*y],2);M=np.einsum('nki,nkj,nk->nij',B,B,W)+np.eye(6)*1e-3;r=np.einsum('nki,nk,nk->ni',B,z,W);c=np.linalg.solve(M,r[...,None])[...,0]
            if '_baru' not in locals() or _baru is None: _baru=V.copy()
            _baru[g]=V[g]+m*(c[:,0]*w[g])[:,None]
        V=_baru;_baru=None
    return V[k]
def kulitKuping(N2,P3,P,k,F,ulang=24):                                    # kulit kepala di atas telinga: arah cahayanya dihitung tanpa daun telinga. Mengembalikan arah baru, segitiga yang berubah, titik telinga yang digandakan, dan arahnya
    from scipy.sparse import coo_matrix
    t=_telinga(P);v=np.cross(P3[F[:,1]]-P3[F[:,0]],P3[F[:,2]]-P3[F[:,0]]);c=P[F].mean(1);ax=np.abs(c[:,0]);kb=~t[F].all(1)&(ax>.06)&(ax<.2)&(c[:,1]>.79)&(c[:,1]<.95)&(c[:,2]>-.075)&(c[:,2]<.035)&(np.abs(v[:,0])>.45*np.linalg.norm(v,axis=1));f=F[(~t[F].any(1)|kb)&(c[:,1]>.655)&(ax<.2)];v=np.cross(P3[f[:,1]]-P3[f[:,0]],P3[f[:,2]]-P3[f[:,0]]);n=k.max()+1
    N=np.stack([sum(np.bincount(k[f[:,i]],v[:,a],n) for i in range(3)) for a in range(3)],1);N/=np.linalg.norm(N,axis=1)[:,None]+1e-12;e=np.sort(np.concatenate([k[f[:,[0,1]]],k[f[:,[1,2]]],k[f[:,[2,0]]]]),1);e=np.unique(e[e[:,0]!=e[:,1]],axis=0);S=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr();dg=np.maximum(np.asarray(S.sum(1)).ravel(),1)[:,None]
    for _ in range(ulang): N=N+(S@N/dg-N)*.7
    N=(N/(np.linalg.norm(N,axis=1)[:,None]+1e-12))[k];x=np.abs(P[:,0]);y,z=P[:,1],P[:,2];w=(sm(.06,.075,x)*sm(.78,.80,y)*(1-sm(.93,.95,y))*sm(-.085,-.07,z)*(1-sm(.035,.05,z))*(x<.2)*~t*(np.abs(N).sum(1)>.5))[:,None];o=N2*(1-w)+N*w;o/=np.linalg.norm(o,axis=1)[:,None]+1e-12
    q=np.unique(F[kb][t[F[kb]]]);return o,kb,q,N[q]
def arahHalus(n1,P,k,F,ulang=24):                                         # arah permukaan diratakan supaya cahaya jatuh mulus; telinga, hidung, mulut sedikit saja
    from scipy.sparse import coo_matrix
    n=k.max()+1;N=np.zeros((n,3));N[k]=n1;A=np.zeros((n,3));A[k]=P;e=np.sort(np.concatenate([k[F[:,[0,1]]],k[F[:,[1,2]]],k[F[:,[2,0]]]]),1);e=np.unique(e[e[:,0]!=e[:,1]],axis=0);S=coo_matrix((np.ones(len(e)*2),(np.r_[e[:,0],e[:,1]],np.r_[e[:,1],e[:,0]])),(n,n)).tocsr();dg=np.maximum(np.asarray(S.sum(1)).ravel(),1)[:,None]
    ax=np.abs(A[:,0]);t=_telinga(A)|(ax<.07)&(A[:,1]>.70)&(A[:,1]<.822)&(A[:,2]>.05);w=(sm(.645,.665,A[:,1])*(ax<.2)*~t)[:,None]
    for _ in range(ulang): N=N+(S@N/dg-N)*w*.7
    return (N/(np.linalg.norm(N,axis=1)[:,None]+1e-12))[k]
