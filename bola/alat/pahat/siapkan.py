# langkah 1: rig.glb -> tex0.png (tekstur) + M.npy (peta posisi)
from ambil import *
g,P,U,I,im=baca('rig.glb');A=Image.open(io.BytesIO(im)).convert('RGB');A.save('tex0.png');print(P.min(0),P.max(0),[n for n in g['nodes'] if 'mesh' in n][0].get('scale'),A.size)
M,T=peta(P,U,I,2048);np.save('M.npy',M);print('terisi',(T>=0).mean())
