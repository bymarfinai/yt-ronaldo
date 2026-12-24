# Cek tembus penonton: tetangga kanan-kiri (.58 m), baris depan (.75 m, turun .30-.45 m), kursi sendiri, dan kursi baris depan. Semua gerak x semua bentuk x semua potret.
#   python3 npc/alat/cek-penonton.py [npc/penonton.json]
import json,base64,sys,numpy as np,itertools
D=json.load(open(sys.argv[1] if len(sys.argv)>1 else 'npc/penonton.json'));b=lambda s,t:np.frombuffer(base64.b64decode(s),t);G=[g['n'] for g in D['gerak']];FR=D['potret'];M=b(D['matriks'],'<f4').reshape(len(G),FR,D['tulang'],3,4);H=.03
def titik(P,J,W,F): v=np.einsum('nk,nkij->nij',W,F[J]);return np.einsum('nij,nj->ni',v,np.c_[P,np.ones(len(P))])
def rapat(v,dd):                                                                            # sama dengan letakkan() di penonton.js
    v[:,1]=np.where((v[:,2]<.17)&(v[:,1]<.388)&(dd>0),.388,v[:,1]);ax=np.abs(v[:,0]);at=1-np.clip((v[:,1]-1.62)/.33,0,1)**2*(3-2*np.clip((v[:,1]-1.62)/.33,0,1));v[:,0]=np.where(ax>.21,np.sign(v[:,0])*(ax*(1-at)+at*(.21+.08*(1-np.exp((.21-ax)/.08)))),v[:,0]);rz=v[:,2]-.37;tz=np.where(rz>.28,.28+.10*(1-np.exp((.28-np.maximum(rz,.28))/.10)),np.where(rz<-.27,-.27-.09*(1-np.exp((np.minimum(rz,-.27)+.27)/.09)),rz));v[:,2]=np.where(dd>0,np.where(v[:,1]<.8,np.maximum(v[:,2],-.155),v[:,2]),.37+rz+at*(tz-rz));
Gb={}                                                                                       # (gerak, bentuk) → kotak 3 cm yang pernah dilewati: lebar kanan dan kiri per (y, z)
for n,x in D['bentuk'].items():
    t=x['tingkat'][0];P=b(t['P'],'<i2').reshape(-1,3)/20000;J=b(t['J'],'u1').reshape(-1,3);W=b(t['W'],'u1').reshape(-1,3)/255.;W=W/W.sum(1)[:,None];F=b(t['F'],'<u2').reshape(-1,3);bs=np.array([[1,0,0],[0,1,0],[0,0,1],[.5,.5,0],[0,.5,.5],[.5,0,.5]])
    for g,nm in enumerate(G):
        L=[];s=x['skala']*1.0
        for f in range(0,FR,2): v=titik(P,J,W,M[g,f]);dd=D['gerak'][g]['duduk'];v=v+[0,dd*.45*(1-s)/s,(dd*.27+(1-dd)*.37)*(1-s)/s];v=v*s;rapat(v,dd);L.append(np.einsum('ak,fkj->afj',bs,v[F]).reshape(-1,3))
        Gb[nm,n]=np.concatenate(L)
SUAS=[{'dudukDiam','dudukTepuk','berdiriDiam'},{'berdiriTepuk','sorak','berdiriDiam','dudukTepuk','syal','bendera'},{'loncat','sorak','berdiriTepuk','syal','bendera','dudukTepuk'},{'kecewa','dudukKecewa','berdiriDiam'}]      # gerak yang bisa bersamaan (PORSI di penonton.js)
BR={'syal','bendera'};DDK={g['n'] for g in D['gerak'] if g['duduk']};TG=set(G)-DDK-{'berdiriDiam'};KC={'anak','anak2'}
def boleh(a,c,depan=False):
    if not any(a[0] in S and c[0] in S for S in SUAS) or any(k[0] in BR and k[1] in KC for k in(a,c)): return False
    if depan: return not((a[0] in TG or a[0]=='berdiriDiam') and c[0] in DDK)
    if 'bendera' in(a[0],c[0]) and 'loncat' in(a[0],c[0]): return False
    return not(a[1]==c[1]=='rimba' or a[0] in BR and c[0] in BR)
A_=D['alat']                                                                                # syal dan bendera ikut diperiksa bersama pemegangnya
for nm in('syal','bendera'):
    a=A_[nm];P=b(a['P'],'<f4').reshape(-1,3);J=b(a['J'],'u1').reshape(-1,3);W=b(a['W'],'u1').reshape(-1,3)/255.;g=G.index(nm);L=[]
    for f in range(0,FR,2):
        v=titik(P,J,W,M[g,f])
        if nm=='syal': rapat(v,0)
        L.append(v)
    A_[nm]=np.concatenate(L);print(nm,'jangkauan',A_[nm].min(0).round(2),A_[nm].max(0).round(2))
    for k in Gb:
        if k[0]==nm and k[1] not in('anak','anak2'): Gb[k]=np.concatenate([Gb[k],A_[nm]])
def peta(V,sb,t,dy=0):                                                                      # jangkauan terjauh ke arah sumbu `sb` per petak 3 cm
    o=np.full((95,75),-9.);q=0 if sb==2 else 2;i=(np.floor((V[:,1]-dy)/H)+20).astype(int).clip(0,94);k=(np.floor(V[:,q]/H)+25).astype(int).clip(0,74);np.maximum.at(o,(i,k),V[:,sb]*t);return o
def pasangan(A,B,jarak,depan):
    o=[]
    for a in Gb:
        for c in Gb:
            if boleh(a,c,depan): d=A[a]+B[c]-jarak;m=d.max();i=np.unravel_index(d.argmax(),d.shape);o.append((m,a,c,round((i[0]-20)*H,2)))
    return sorted(o,key=lambda x:-x[0])
def cetak(j,L):
    print(j,'| pasangan > 2 cm: %d dari %d, > 5 cm: %d'%(sum(x[0]>.02 for x in L),len(L),sum(x[0]>.05 for x in L)));lihat=set()
    for x in L:
        k=(x[1][0],x[2][0])
        if x[0]>.02 and k not in lihat and len(lihat)<9: lihat.add(k);print('   %4.1f cm  %s/%s  dengan  %s/%s  di y %.2f'%(x[0]*100,*x[1],*x[2],x[3]))
cetak('tetangga',pasangan({k:peta(v,0,1) for k,v in Gb.items()},{k:peta(v,0,-1) for k,v in Gb.items()},.58,False))
Z={k:peta(v,2,1) for k,v in Gb.items()}
for nk in(.30,.45): cetak('baris depan, undak %.2f'%nk,pasangan(Z,{k:peta(v,2,-1,nk) for k,v in Gb.items()},.75,True))
print('kursi (cm terdalam, > 1.5):')
for (g,n),v in Gb.items():
    for nm,lo,hi in(('dudukan',(-.23,.30,-.18),(.23,.38,.22)),('sandaran',(-.23,.32,-.24),(.23,.78,-.16)),('sandaran depan',(-.23,-.03,.51),(.23,.43,.59))):
        q=np.minimum(v-lo,np.array(hi)-v).min(1).max()
        if q>.015: print('  ',g,n,nm,round(q*100,1))
