"""Gabung bingkai + teks kecil + suara menjadi video.
   python3 adegan/gabung.py his|fdor folder_bingkai suara.wav keluar.mp4 [fps=24]"""
import sys, glob, subprocess, shutil
from PIL import Image, ImageDraw, ImageFont, ImageFilter
# teks 1-3 kata, mengikuti ucapan narator (detik mulai, detik selesai, teks). Kosong saat narator diam.
TEKS = dict(fdor=[], his=[
    (.35, 1.05, 'He was'), (1.05, 1.75, 'seven.'), (1.85, 2.55, 'And he could not'), (2.55, 3.35, 'stop scoring.'),
    (3.55, 4.3, 'Every match,'), (4.3, 5.2, 'one man stood'), (5.2, 6.05, 'on the sideline.'), (6.13, 6.68, 'His dad.'),
    (6.8, 7.4, 'Every night,'), (7.4, 8.65, 'Dad told the family.'), (8.75, 9.3, 'One goal.'), (9.6, 10.4, 'Two goals.'), (10.46, 11.05, 'THREE!'),
    (11.25, 12.0, 'They smiled.'), (12.4, 13.15, 'They stayed home.'), (13.4, 14.3, 'Then one day...'), (14.4, 15.05, 'he looked up.'),
    (16.82, 17.95, "They weren't clapping."), (18.17, 19.1, 'They were just waving.'), (19.37, 20.1, 'At him.')])
def main():
    gaya, map_, suara, keluar = sys.argv[1:5]; fps = int(sys.argv[5]) if len(sys.argv) > 5 else 24; F = sorted(glob.glob(map_ + '/*.jpg')); W, H = Image.open(F[0]).size
    huruf = ImageFont.truetype(subprocess.run(['fc-match', '-f', '%{file}', 'Carlito:bold'], capture_output=True, text=True).stdout, round(H * .062)); L = {}
    for a, b, s in TEKS[gaya]:
        im = Image.new('RGBA', (W, H)); g = Image.new('RGBA', (W, H)); p = (W / 2, H * .885); ImageDraw.Draw(g).text((p[0], p[1] + H * .003), s, font=huruf, fill=(0, 0, 0, 235), anchor='mm', stroke_width=round(H * .005), stroke_fill=(0, 0, 0, 235)); g = g.filter(ImageFilter.GaussianBlur(H * .005)); im.alpha_composite(g); ImageDraw.Draw(im).text(p, s, font=huruf, fill=(255, 255, 255, 255), anchor='mm'); L[a, b] = im
    pr = subprocess.Popen([shutil.which('ffmpeg'), '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(fps), '-i', '-', '-i', suara, '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-af', 'loudnorm=I=-15:TP=-1.5:LRA=14', '-ar', '48000', '-movflags', '+faststart', '-shortest', keluar], stdin=subprocess.PIPE)
    for i, f in enumerate(F):
        t = i / fps; im = Image.open(f).convert('RGB')
        for (a, b), l in L.items():
            if a <= t < b: im.paste(l, (0, 0), l)
        pr.stdin.write(im.tobytes())
    pr.stdin.close(); sys.exit(pr.wait())
if __name__ == "__main__": main()
