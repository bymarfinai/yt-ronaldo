"""Bandingkan tiap tokoh dengan Ronaldo: gagal kalau lebih buruk dari Ronaldo melebihi selisih DAN melewati batas (lihat B).
     python3 npc/alat/banding-gerak.py hasil.json …        (keluaran npc/uji-semua-gerak.py; ronaldo harus ikut diuji)"""
import json,glob,os,collections,sys
Y=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..',''); H={}
for f in sys.argv[1:]: H.update(json.load(open(f)))
R=H['ronaldo']
asal={}
for d,k in (('bola/tokoh/pemain','pemain'),('dist/npc/tokoh','npc'),('dist/tempat/orang','cerita'),('dist/latar/orang','latar'),('dist/kampung/orang','keluarga')):
    for p in glob.glob(Y+d+'/*.glb'): n=os.path.basename(p)[:-4]; asal[n]='pelatih' if n.startswith('PEL-') else k
B={'tanah':(2,1.5,10),'tangan':(4,3,25),'kepala':(3,2,15),'kain':(3,3,25),'bola':(1.5,1.2,1)}   # batas cm, selisih cm terhadap Ronaldo, jumlah titik
G=collections.defaultdict(list)
for n,h in H.items():
    for g,r in h.items():
        for m,(b,s,c) in B.items():
            if m in r and r[m][0]>b and r[m][0]-R[g].get(m,[0])[0]>s and r[m][1]>=c: G[n].append((m,g,r[m]))
if __name__=='__main__':
    print('Ronaldo sendiri: tangan >5 cm & >=25 titik:',sum(r['tangan'][0]>5 and r['tangan'][1]>=25 for r in R.values()),'gerak')
    K=collections.defaultdict(list)
    for n in H: K[asal.get(n,'utama')].append(n)
    for k,L in K.items():
        tot=126*len(L); bad=sum(len({g for _,g,_ in G[n]}) for n in L); print(f'\n== {k}: {len(L)} tokoh, {tot-bad}/{tot} lulus, bersih penuh {sum(not G[n] for n in L)}')
        for m in B:
            c=collections.Counter(g for n in L for mm,g,_ in G[n] if mm==m); w=sorted(((r,n,g) for n in L for mm,g,r in G[n] if mm==m),key=lambda x:-x[0][0]); print('  ',m,sum(c.values()),c.most_common(12),'| terburuk',[(n,g,*r[:3],r[3]) for r,n,g in w[:6]])
        print('   tokoh terbanyak gagal',sorted(((len({g for _,g,_ in G[n]}),n) for n in L),reverse=True)[:10])
