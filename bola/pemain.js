/* Pemain bola aktif versi kartun (karikatur dari ciri khas, bukan pindaian muka). Dibaca bola/tim.js.
   Baris: Nama | nomor | kulit 1 (terang) … 8 (gelap) | rambut | warna rambut | rambut muka | ciri lain
   rambut: bz botak · ck cepak · rp belah samping · jb jambul · kr keriting · af afro · ac acak · pg botak tengah · fd fade · fk fade keriting · fa fade acak · ss sisir ke belakang
           bt belah tengah · mh mohawk · cr cornrow · gb gimbal pendek · gp gimbal panjang · cp cepol atas · gd gondrong · kc ekor kuda · bb bob · sg sanggul · kp kepang dua
   warna rambut: h hitam · c coklat tua · k coklat · m coklat muda · p pirang · q platinum · r merah · a abu
   rambut muka: - bersih · s bekas cukur · b brewok tipis · t brewok tebal · f janggut penuh · d dagu + kumis tipis · k kumis tipis · K kumis tebal
   ciri: t180 tinggi cm · b1 lebih kekar (b-1 lebih kurus) · r1 rahang lebar · d1 dagu panjang · l1 muka lancip · w1 kepala lebar · k1 kepala panjang · h1.2,1,1.3 hidung lebar,tinggi,maju · B hidung berbatang
         a1.3 tebal alis · A1 alis menukik · q1 alis tinggi · m.9 besar mata · y.9 mata sipit · j1 jarak mata · p1 kelopak berat · s1 sudut mata naik · ib/ih/iz mata biru/hijau/hazel · M1.2 lebar mulut · S1.3 senyum lebar
         T1.2 besar telinga · Gl garis rambut lurus · Gm mundur · Gt tinggi · Gp berponi · e:grin ekspresi diam · P1 pipi merah · F1 bintik · C kerut · L luka · c1 cuping hidung · u1 ujung hidung turun (u-1 naik) · v1 hidung bengkok · o1.3 bibir tebal · E1 lipatan kelopak · O1 mata cekung · U1 kantung mata · N1 garis senyum · D1 dagu belah
         H1 pipi tirus · g1 tulang pipi lebar (g-1 sempit) · f1 dahi lebar (f-1 sempit) · J1 alis melengkung (J-1 turun) · Q1.2 panjang alis · x2.3 tinggi letak mata · z.1 mulut lebih turun · Z#ffffff bando · W perempuan · V1.5 rambut lebih tebal · I rambut ikal · X kiper · n#hex warna sepatu */
(function (root) {
  root.YTPemainBola = {
    IDN: `Maarten Paes|1|2|rp|m|s|t191 b.5 k1 r.5 h1,1.1,1.3 ib X
Emil Audero|22|3|rp|c|b|t192 k1 l.5 a1.3 h1,1.2,1.4 X
Nadeo Argawinata|26|3|jb|h|-|t187 a1.2 h1.2,1,1 k.5 X
Ernando Ari|21|4|ck|h|-|t182 h1.4,1,1 r.6 a1.2 X Gl
Jay Idzes|4|2|rp|m|b|t191 b.5 r1 h1.1,1.2,1.3 ib a1.1 c.6 u.2 O.6 E.5 m.86 y.82 H.4 o1.1 Q1.1
Rizky Ridho|5|4|fd|h|-|t183 h1.4,1,1 r.5 a1.3 A.3 V1.2
Justin Hubner|3|4|fk|h|d|t187 a1.4 r.7 h1.3,1,1.2 A1
Mees Hilgers|23|4|fk|h|s|t185 b1 r1 h1.3,1,1.2 a1.2
Calvin Verdonk|17|2|fd|c|b|t174 r1 b.5 h1.1,1.1,1.2 a1.3
Kevin Diks|2|3|ss|h|b|t185 r.8 a1.4 h1.1,1.2,1.3 b.5
Dean James|20|3|fd|c|s|t175 h1,1,1.2 k.5
Shayne Pattynama|14|4|kr|h|b|t187 a1.2 k.7 h1.2,1,1.2
Sandy Walsh|6|2|rp|k|b|t185 l.4 h1,1.2,1.3 ih
Asnawi Mangkualam|28|4|fd|h|-|t174 r.7 h1.4,.95,1 a1.3 S1.2 b.5 V.7 Gl
Pratama Arhan|12|4|fa|h|-|t173 h1.3,.9,.9 a1.2 b.6 r.4 S1.2 V1.2
Dony Tri Pamungkas|16|4|ac|h|-|t173 h1.3,.9,.9 T1.1 b-.5 Gp
Yakob Sayuri|15|7|ck|h|d|t172 h1.7,1,1 a1.2 r.5
Yance Sayuri|29|7|ck|h|k|t171 h1.7,1,1 a1.1 r.5 m1.02
Thom Haye|19|2|bt|c|t|t187 k1 h1.1,1.3,1.5 a1.2 p.6 l.3
Joey Pelupessy|24|3|ck|c|b|t185 k.8 h1.1,1.3,1.4 C r.4
Nathan Tjoe-A-On|18|3|bt|h|-|t183 k.5 h1,1,1.1 y.9 a1.1
Ivar Jenner|13|3|rp|c|-|t186 k.6 l.4 h1,1.1,1.3 a1.1
Marselino Ferdinan|7|4|fa|h|k|t178 b-.6 h1.3,.9,.95 a1.2 l.3 S1.2 V1.3
Ricky Kambuaya|8|7|gb|h|b|t177 h1.7,1,1.1 r.6 a1.2
Eliano Reijnders|25|4|fk|h|b|t181 h1.2,1,1.2 a1.2 l.4
Egy Maulana Vikri|10|4|ss|h|-|t170 h1.2,.9,.9 a1 S1.3 m1.05 b-.3
Witan Sulaeman|8|4|rp|h|-|t170 h1.4,.95,1 a1.1 b-.3 T1.1
Miliano Jonathans|11|4|fk|h|-|t179 h1.2,1,1.1 a1.1 b-.3
Beckham Putra|7|4|bt|h|-|t172 h1.2,.9,.9 b-.5 S1.1
Ragnar Oratmangoen|11|4|fd|h|b|t182 h1.2,1.2,1.4 a1.4 l.4 B.5
Ole Romeny|10|2|rp|m|s|t185 h1,1.1,1.3 ib r.6 S1.2 b.4
Mauro Zijlstra|9|1|rp|p|-|t188 k.8 h1,1.1,1.3 ib P.4 T1.1
Rafael Struick|9|4|kr|h|k|t187 k.8 b-.5 h1.2,1,1.2 a1.1
Hokky Caraka|20|4|fd|h|-|t177 h1.3,.95,1 a1.2 S1.2 V1.5 l.3
Ramadhan Sananta|9|4|ck|h|-|t182 h1.4,1,1 r.7 b.6 a1.3 Gl
Dimas Drajad|9|4|fd|h|k|t178 h1.4,1,1 r.5 a1.2 b.4 V.8
Jens Raven|19|1|bt|p|-|t191 k1 b-.4 h1,1.1,1.3 ib
Arkhan Fikri|8|4|ac|h|-|t168 b-.6 h1.3,.9,.9 T1.1 Gp b-.8
Stefano Lilipaly|21|4|fd|c|b|t181 C r.6 h1.2,1.1,1.3 a1.3`,
    ARG: `Lionel Messi|10|2|rp|k|t|t170 h1.1,1.15,1.6 r.5 a1.1 B.5 C.4 e:smirk c.7 u.6 E.6 O.4 N.5 Q1.1 m.86 y.86 g.4 H.3 o1.05
Emiliano Martínez|23|2|fd|c|b|t195 b1 r1 k.6 h1.2,1.2,1.4 a1.3 S1.3 e:smirk X
Cristian Romero|13|3|fd|h|b|t185 b.6 r.8 a1.5 A1 h1.2,1.1,1.3 e:stern
Lisandro Martínez|6|2|fd|c|b|t175 r1 b.6 a1.4 A.8 h1.1,1.1,1.3 e:stern
Nicolás Otamendi|19|3|mh|h|f|t183 b.7 r.8 a1.5 h1.2,1.2,1.4 C e:stern
Nahuel Molina|26|2|fa|k|s|t175 h1,1.1,1.3 k.4
Nicolás Tagliafico|3|2|rp|k|b|t172 h1.1,1.2,1.4 a1.2 k.5
Enzo Fernández|24|2|fd|q|s|t178 r.7 h1.1,1,1.2 a1.2 aw:k
Alexis Mac Allister|20|1|rp|r|b|t176 h1,1.1,1.4 ib F.6 P.4
Rodrigo De Paul|7|3|fd|h|b|t180 r.6 a1.5 A.6 h1.1,1.2,1.4 k.6 b.5
Leandro Paredes|5|3|ss|h|b|t180 r.7 a1.5 h1.1,1.2,1.4 b.5
Giovani Lo Celso|11|2|rp|k|s|t177 k.5 h1,1.2,1.4
Lautaro Martínez|22|3|fd|h|b|t174 b1 r1 a1.5 A.8 h1.2,1,1.2 w.5
Julián Álvarez|9|2|fa|k|s|t170 h1.1,1,1.3 r.4 a1.1 T1.1
Nico Paz|18|2|bt|c|-|t186 k.6 h1,1.1,1.3 a1.2 l.3
Thiago Almada|16|3|fd|h|k|t171 h1.2,1,1.2 a1.3 r.3
Franco Mastantuono|30|1|rp|k|-|t177 h1,1,1.2 r.4 P.4
Alejandro Garnacho|17|3|fa|q|-|t180 h1,1,1.2 a1.3 l.4 b-.5 aw:h`,
    BRA: `Alisson Becker|1|2|ss|c|t|t193 b.8 k.6 r.6 h1.1,1.2,1.4 a1.2 ih X
Ederson|23|2|fd|c|b|t188 b.5 r.5 h1.2,1.1,1.4 a1.2 X
Marquinhos|4|3|fd|h|b|t183 k.5 h1.2,1,1.3 a1.2 T1.1
Gabriel Magalhães|3|6|fk|h|b|t190 b.7 r.7 h1.5,1,1.1 a1.3 e:stern
Éder Militão|14|5|fd|h|b|t186 b.5 r.4 h1.4,1,1.1 a1.2 V.6
Danilo|2|5|ck|h|b|t184 C.6 h1.4,1,1.2 a1.2 k.5
Casemiro|5|4|fd|h|b|t185 b1 r1 a1.4 h1.3,1.1,1.3 k.5 S1.1
Bruno Guimarães|8|4|fd|h|b|t182 r.7 h1.3,1,1.2 a1.3 b.4
Lucas Paquetá|11|4|fk|h|b|t180 h1.2,1.1,1.3 a1.3 l.4 V1.1
Neymar|10|4|fa|m|b|t175 b-.6 l.6 a1.2 h1.1,1,1.2 ih S1.2 e:smirk
Vinícius Júnior|7|7|gb|h|-|t176 h1.6,1,1.1 a1 S1.4 M1.2 b-.2 e:grin
Rodrygo|21|6|fk|h|-|t174 h1.4,.95,1 b-.6 m1.05 S1.2
Raphinha|19|4|kr|h|b|t176 l.7 a1.3 h1.1,1.2,1.4 k.6 A.5
Endrick|9|7|ck|h|-|t173 b1 r.7 h1.6,1,1 a1.1 w.5
Estêvão|18|6|fk|h|-|t176 b-.6 h1.4,.95,1 m1.05 T1.1
Matheus Cunha|20|3|kr|c|f|t183 h1.2,1.1,1.3 a1.3 r.5
Gabriel Martinelli|22|2|fd|c|-|t178 h1.1,1.1,1.3 a1.2 r.3 k.4
João Pedro|26|5|fk|h|b|t182 h1.3,1,1.1 a1.2 l.3
Richarlison|25|4|fd|q|k|t184 h1.4,1,1.2 a1.2 T1.2 k.6 S1.2 aw:h
Savinho|17|5|fk|h|k|t176 b-.5 h1.4,1,1 a1.1`,
    FRA: `Mike Maignan|16|8|ck|h|b|t191 b.8 r.5 h1.6,1,1.1 a1.2 e:stern X
Lucas Chevalier|1|1|rp|k|s|t189 k.6 h1,1.1,1.4 X
William Saliba|17|8|ck|h|-|t192 b.5 h1.5,1,1.1 a1.1 k.4 e:deadpan
Dayot Upamecano|4|8|gb|h|b|t186 b1 r.6 h1.7,1,1.1 a1.2 w.4
Ibrahima Konaté|15|8|fd|h|t|t194 b.8 h1.6,1,1.1 a1.2 k.5
Jules Koundé|5|7|gp|h|k|t180 h1.4,1,1.1 a1.1 l.4 Z#f4f2ea
Theo Hernández|22|3|fd|q|b|t184 r.9 b.6 h1.2,1.1,1.3 a1.3 aw:c
Lucas Digne|3|2|fd|c|b|t178 h1.1,1.1,1.3 a1.2 r.5
Aurélien Tchouaméni|8|7|fd|h|b|t187 b.4 h1.5,1,1.1 a1.2 k.5
Eduardo Camavinga|6|8|gp|h|-|t182 b-.3 h1.5,1,1 S1.3 m1.05
Adrien Rabiot|14|2|gd|k|d|t188 k1 l.6 h1,1.2,1.5 a1 G131 p.5
N'Golo Kanté|13|8|bz|h|s|t168 h1.6,1,1.1 S1.5 m1 b-.2 e:grin
Warren Zaïre-Emery|18|7|cr|h|-|t178 b.4 h1.5,1,1 a1.1 r.4
Kylian Mbappé|10|6|ck|h|-|t178 b.4 h1.5,1,1.15 a1.1 M1.2 S1.2 l.2 k.4 e:smirk c1.2 o1.35 E.7 m.88 y.84 f.6 g.5 J-.2 Q1.1
Ousmane Dembélé|7|7|fd|h|k|t178 b-.6 h1.5,1,1.2 k.8 l.5 a1.1 T1.1
Michael Olise|11|5|af|h|d|t184 b-.3 h1.3,1,1.1 a1 p.6 e:deadpan
Désiré Doué|20|7|gb|h|-|t181 h1.4,1,1 a1.1 b.2
Bradley Barcola|25|6|fk|h|k|t182 b-.6 k.8 h1.3,1,1.2 V1.4
Marcus Thuram|9|7|cr|h|b|t192 b.8 r.5 h1.6,1,1.1 S1.3 M1.1
Randal Kolo Muani|12|7|fd|h|b|t187 h1.6,1,1.2 k.6 a1.1
Rayan Cherki|24|4|fd|h|b|t177 h1.2,1.1,1.3 a1.3 r.3
Hugo Ekitike|26|7|cr|h|-|t190 b-.6 k.6 h1.4,1,1.1`,
    ENG: `Jordan Pickford|1|1|fd|m|-|t185 h1.1,1,1.3 ib r.5 P.4 e:stern X
Dean Henderson|13|2|rp|k|s|t188 r.6 h1.1,1.1,1.3 X
Harry Kane|9|2|rp|m|b|t188 k1 r.7 d1 h1,1.3,1.5 a1 p.5 b.5 C.3 c.6 u.7 O.6 E.4 m.82 y.8 N.6 U.4 Q.9 o1
Jude Bellingham|10|5|fk|h|d|t186 b.6 h1.3,1,1.1 a1.2 r.4 A.4 e:smirk c1 o1.25 E.6 m.88 y.82 H.3 g.4 Q1.15 J.3
Bukayo Saka|7|7|fk|h|d|t178 h1.5,1,1 a1 S1.4 m1.05 e:grin
Declan Rice|4|2|jb|k|s|t188 b.5 r.6 h1.1,1.1,1.3 a1.1 ib S1.2
Phil Foden|20|1|fd|k|-|t171 b-.4 h1,1,1.2 a1 T1.15 P.4
Cole Palmer|11|2|fd|k|-|t185 b-.6 p1 h1,1.1,1.4 a1 k.6 e:deadpan
John Stones|5|2|rp|c|b|t188 k.6 h1,1.1,1.4 a1.1
Marc Guéhi|6|7|ck|h|b|t182 b.6 r.4 h1.5,1,1.1 a1.1
Ezri Konsa|14|6|ck|h|t|t183 h1.4,1,1.1 b.5 a1.2
Reece James|24|5|fk|h|b|t180 b1 r.7 h1.4,1,1.1 a1.2
Trent Alexander-Arnold|8|4|fk|h|d|t180 h1.3,1,1.1 a1.1 l.3 b-.2
Kyle Walker|2|5|ck|h|b|t183 b.8 r.5 h1.4,1,1.1 C.5
Tino Livramento|3|4|gb|h|d|t182 h1.3,1,1.1 a1.1
Nico O'Reilly|26|5|af|h|-|t193 k.4 h1.3,1,1.1 V1
Kobbie Mainoo|16|7|gb|h|-|t175 h1.5,1,1 b-.2 m1.02
Elliot Anderson|15|1|bt|m|s|t179 h1,1.1,1.3 P.5 r.4
Morgan Rogers|19|5|cr|h|d|t187 b.8 r.4 h1.4,1,1.1
Anthony Gordon|18|1|bt|p|-|t183 b-.6 l.6 h1,1,1.3 ib P.4 A.5
Marcus Rashford|11|6|fd|h|b|t185 h1.4,1,1.2 k.6 a1.1 b.2
Eberechi Eze|21|7|gb|h|b|t178 h1.5,1,1.1 a1.1 S1.2 L
Jack Grealish|17|2|bt|k|b|t180 Z#f4f2ea r.5 h1.1,1.1,1.3 b.6 S1.2
Ollie Watkins|19|6|fd|h|b|t180 h1.4,1,1.2 k.5 a1.1
Ivan Toney|22|6|fd|h|b|t185 b.8 h1.5,1,1.2 r.4 e:deadpan
Jarrod Bowen|20|2|rp|c|t|t175 h1.1,1.1,1.3 a1.3 r.4
Noni Madueke|23|7|gb|h|-|t182 h1.4,1,1.1 a1.1 b-.2
Leah Williamson|6|1|kc|p|-|t170 W ib h.9,1,1.1
Lucy Bronze|2|2|sg|c|-|t172 W r.5 h.9,1,1.2 a1.1 b.4
Lauren James|7|6|sg|h|-|t175 W h1.2,.95,1 p.4 e:deadpan
Alessia Russo|23|2|kc|p|-|t175 W S1.2 h.9,1,1.1 iz
Chloe Kelly|9|2|kc|p|-|t169 W l.5 h.85,1,1.1 e:smirk`,
    ESP: `Unai Simón|23|2|rp|c|s|t190 k.5 h1.1,1.2,1.4 a1.2 X
David Raya|1|3|fd|h|b|t183 r.4 h1.1,1.1,1.3 a1.4 X
Joan García|13|2|rp|k|s|t191 k.6 h1,1.1,1.3 X
Pau Cubarsí|2|1|fd|c|-|t184 T1.15 k.5 h1,1,1.3 a1.1 P.5
Dean Huijsen|4|1|bt|p|-|t197 k.9 h1,1.1,1.3 ib b-.4 l.4
Aymeric Laporte|14|2|rp|k|b|t191 k.6 r.5 h1.1,1.2,1.4
Robin Le Normand|3|1|rp|k|b|t187 r.8 h1.1,1.2,1.4 ib b.5
Marc Cucurella|24|2|gd|c|b|t173 I V1.5 G133 h1.1,1.2,1.4 a1.1 r.4
Alejandro Grimaldo|17|3|fd|h|b|t171 r.6 h1.1,1.1,1.3 a1.4
Pedro Porro|12|2|fd|c|b|t176 h1.1,1.1,1.3 a1.2 k.4
Rodri|16|2|rp|c|s|t191 k.7 h1.1,1.2,1.5 a1.2 r.4 b.3
Martín Zubimendi|18|2|rp|c|b|t181 h1.1,1.1,1.3 a1.2 k.4
Pedri|20|2|ac|c|k|t174 Gp h1.1,1,1.2 a1.4 b-.6 m1 S1.1
Gavi|9|2|ac|c|-|t173 Gp h1,1,1.2 a1.2 m1.05 b-.2 A.4
Fermín López|15|2|fa|k|-|t174 h1,1,1.2 r.4 P.3
Mikel Merino|6|2|rp|k|b|t189 k.6 h1,1.2,1.4 r.4 a1.1
Dani Olmo|10|2|jb|k|b|t179 h1,1.1,1.4 a1.1 l.4
Lamine Yamal|19|6|fk|h|k|t180 b-.6 h1.3,1,1.1 a1 S1.3 V1.3 q.4 e:grin c1.1 o1.3 E.6 m.9 y.85 f.3 J.3
Nico Williams|11|7|gb|q|-|t181 h1.4,1,1.1 a1 l.4 b-.2 S1.2 aw:h
Mikel Oyarzabal|21|2|rp|c|s|t181 h1.1,1.2,1.4 a1.2 k.5
Ferran Torres|7|2|fd|c|b|t184 a1.4 h1,1.1,1.3 r.4
Álvaro Morata|7|3|ss|c|b|t189 l.5 a1.4 h1,1.1,1.4 k.6
Aitana Bonmatí|6|2|kc|c|-|t162 W h.95,1,1.2 a1 b-.4
Alexia Putellas|11|2|kc|m|-|t173 W r.3 h.9,1,1.1 iz a1
Salma Paralluelo|18|6|af|h|-|t175 W h1.2,.95,1 S1.2
Mariona Caldentey|8|2|kc|c|-|t164 W h.9,1,1.1`,
    POR: `Diogo Costa|1|3|rp|h|b|t186 k.5 h1.1,1.1,1.3 a1.3 X
Cristiano Ronaldo|7|3|fd|h|-|t187 b.8 r1 l.2 d.5 k.6 a1.25 A.2 J1 Q1.1 h1.05,1.1,1.25 B.8 c.9 u.2 iz E.8 m.98 y.88 O.3 H.6 g.7 N.7 D.5 o1.05 M1.3 S1.1 C.3 V.7 Gl e:smirk
Bruno Fernandes|8|2|rp|c|b|t179 k.6 l.5 h1.1,1.3,1.5 a1.1 b-.4
Bernardo Silva|10|2|ac|c|t|t173 h1.1,1.2,1.4 a1.4 b-.6 l.3 iz
Vitinha|23|3|fd|h|b|t172 h1.1,1.1,1.3 a1.3 b-.3
João Neves|15|2|ac|c|-|t174 Gp h1,1,1.2 a1.2 b-.4 m1.03
Rúben Neves|21|2|fd|c|b|t180 r.5 h1.1,1.1,1.3 a1.3
João Palhinha|6|3|rp|c|b|t190 b.5 r.6 h1.1,1.2,1.4 a1.2
Rúben Dias|3|3|fd|c|b|t187 b.7 r1 h1.1,1.1,1.3 a1.4 A.5 e:stern
Gonçalo Inácio|14|3|fd|h|s|t186 k.5 h1.1,1.1,1.2 a1.2
António Silva|4|2|fd|k|s|t187 k.5 h1,1.1,1.3
Nuno Mendes|19|7|gb|h|b|t180 b.4 h1.5,1,1.1 a1.1
João Cancelo|20|3|ss|h|b|t182 l.5 a1.4 h1.1,1.2,1.4 k.4
Diogo Dalot|5|2|jb|c|b|t183 a1.4 h1,1.1,1.3 r.4
Matheus Nunes|16|4|fk|h|b|t183 h1.2,1,1.2 a1.2
João Félix|11|2|bt|k|-|t181 b-.4 h1,1.1,1.3 a1.1 S1.1 l.3
Rafael Leão|17|7|gp|h|b|t188 b.4 h1.5,1,1.1 S1.4 a1 e:grin
Pedro Neto|18|2|fa|c|s|t174 h1,1.1,1.3 a1.3 k.4
Francisco Conceição|26|2|fa|c|-|t170 h1,1.1,1.3 a1.3 r.4 b.2
Gonçalo Ramos|9|2|rp|k|s|t185 h1,1.1,1.3 k.6 iz`,
    GER: `Marc-André ter Stegen|1|1|fd|p|b|t187 r.9 h1,1.1,1.3 ib b.5 X
Oliver Baumann|12|2|rp|k|s|t187 h1.1,1.1,1.3 C.5 X
Joshua Kimmich|6|1|rp|m|b|t177 h1,1.1,1.4 ib k.5 r.3 e:stern
Antonio Rüdiger|2|8|bz|h|t|t190 b.7 h1.6,1,1.2 k.6 e:stern
Jonathan Tah|4|7|ck|h|b|t195 b1 r.6 h1.6,1,1.1 a1.1
Nico Schlotterbeck|15|1|bt|p|s|t191 k.8 h1,1.1,1.4 ib P.3
Waldemar Anton|3|1|rp|k|b|t189 r.6 h1.1,1.1,1.3 b.4
David Raum|22|2|fd|p|b|t180 h1,1.1,1.3 r.4 aw:k
Maximilian Mittelstädt|18|1|ac|p|b|t180 h1,1.1,1.3 ib
Robert Andrich|23|1|fd|k|t|t187 r.8 b.6 h1.1,1.1,1.3 e:stern
Leon Goretzka|8|2|fd|k|b|t189 b1 r1 h1,1.1,1.3 a1.1 ib
Aleksandar Pavlović|5|2|rp|c|-|t188 k.5 h1,1.1,1.3 a1.2
Florian Wirtz|17|1|ac|k|-|t177 Gp h1,1,1.2 a1 T1.1 P.3
Jamal Musiala|10|4|ac|h|-|t184 b-.8 l.5 h1.2,.95,1.1 a1 m1.05 S1.2 k.4
Leroy Sané|19|5|fk|h|b|t183 h1.3,1,1.2 l.4 a1.1 k.5
Serge Gnabry|20|6|fk|h|b|t176 b.7 h1.4,1,1.1 a1.1 r.4 V.8
Karim Adeyemi|14|6|gb|h|d|t180 h1.4,1,1.1 b-.3
Kai Havertz|7|2|bt|c|s|t193 k1 h1,1.2,1.5 a1.2 l.4 p.4 b-.3
Nick Woltemade|11|1|bt|p|-|t198 k1 b-.4 h1,1.1,1.3 ib T1.1
Niclas Füllkrug|9|2|ss|m|t|t189 b.8 r.5 h1.1,1.1,1.4 ib S1.3 e:grin
Deniz Undav|26|4|fd|h|t|t179 b.8 r.7 a1.5 h1.3,1.1,1.3 S1.2`,
    NED: `Bart Verbruggen|1|1|rp|p|-|t193 k.8 h1,1.1,1.3 ib X
Virgil van Dijk|4|5|cp|h|t|t195 b1 r.6 k.5 h1.4,1,1.2 a1.2 V1 Gl e:stern c1 E.5 O.5 m.86 y.82 H.5 g.5 o1.2
Matthijs de Ligt|3|1|rp|p|b|t189 b.9 r1 h1,1.1,1.3 ib
Micky van de Ven|15|1|jb|m|-|t193 k.6 h1,1,1.3 ib P.3
Nathan Aké|5|5|fk|h|b|t180 h1.3,1,1.1 a1.1
Jurriën Timber|2|6|gb|h|b|t179 h1.4,1,1.1 b.5
Stefan de Vrij|6|2|rp|c|b|t189 k.6 h1.1,1.2,1.4 C.4
Denzel Dumfries|22|7|ck|h|t|t188 b1 r.5 h1.6,1,1.1 a1.1 e:stern
Jeremie Frimpong|12|7|gb|h|b|t171 h1.5,1,1 S1.4 e:grin
Frenkie de Jong|21|1|bt|p|s|t181 h1,1.1,1.3 ih b-.2 k.3
Tijjani Reijnders|14|4|fd|h|b|t185 l.4 h1.1,1.1,1.3 a1.2 k.5
Ryan Gravenberch|8|7|gp|h|-|t190 h1.4,1,1.1 a1 b.2
Xavi Simons|7|5|gp|p|k|t179 h1.3,1,1.1 a1.1 aw:h b-.2
Teun Koopmeiners|20|1|rp|p|b|t183 r.6 h1,1.1,1.3 ib
Cody Gakpo|11|5|fk|h|b|t193 k.6 h1.4,1,1.2 a1.1 b.4 V.8
Memphis Depay|10|5|fk|h|t|t178 b.9 r.7 h1.4,1,1.1 a1.2 Z#f4f2ea V.8
Donyell Malen|18|7|ck|h|b|t176 h1.4,1,1.1 b.3
Wout Weghorst|9|1|fd|p|-|t197 k1 l.4 h1.1,1.3,1.6 ib T1.1 B.6
Justin Kluivert|19|4|kr|h|b|t172 h1.2,1,1.2 a1.2`,
    BEL: `Thibaut Courtois|1|2|rp|c|b|t199 k1 l.4 h1.1,1.3,1.5 a1.1 X
Kevin De Bruyne|7|1|bt|r|-|t181 h1,1.1,1.4 ib P1.2 F.5 m.9 aw:r e:deadpan
Romelu Lukaku|10|8|ck|h|b|t191 b1.6 r.8 w.6 h1.6,1,1.1 a1.1
Jérémy Doku|11|8|gb|h|b|t173 b.7 h1.6,1,1 a1.1 r.3
Leandro Trossard|9|2|ss|c|t|t172 h1.1,1.1,1.4 a1.2
Youri Tielemans|8|5|ck|h|b|t176 h1.4,1,1.1 b.3
Amadou Onana|24|8|ck|h|b|t195 b.6 k.5 h1.5,1,1.1
Wout Faes|4|1|gd|p|t|t187 I V1.7 G134 h1.1,1.1,1.4 ib aw:m
Timothy Castagne|21|2|rp|c|b|t185 h1,1.1,1.3 k.5
Arthur Theate|3|2|fd|p|b|t186 r.6 h1,1.1,1.3 aw:k
Charles De Ketelaere|17|1|bt|p|-|t192 k.8 h1,1.1,1.3 ib b-.5
Loïs Openda|20|7|gb|h|b|t177 h1.5,1,1.1`,
    ITA: `Gianluigi Donnarumma|1|2|ss|c|b|t196 b.8 k.7 h1.1,1.2,1.5 a1.3 T1.1 X
Alessandro Bastoni|21|2|rp|c|-|t190 k.7 h1.1,1.2,1.4 a1.2 S1.1
Riccardo Calafiori|5|2|gd|c|b|t188 Z#1d1b1f h1,1.2,1.4 a1.3 l.3 G134
Gianluca Mancini|23|2|rp|c|t|t190 h1.1,1.2,1.4 a1.3 r.4
Giovanni Di Lorenzo|22|2|ss|k|b|t183 h1.1,1.2,1.4 k.5
Federico Dimarco|3|2|fd|c|b|t175 r.6 h1.1,1.1,1.3 a1.2
Nicolò Barella|18|2|fd|k|b|t172 h1.1,1.1,1.3 a1.2 b.3 ib
Sandro Tonali|8|2|ss|c|b|t181 Z#1d1b1f r.4 a1.4 h1,1.1,1.3 b.4
Manuel Locatelli|5|2|ss|c|b|t185 a1.4 h1.1,1.2,1.4 k.5
Davide Frattesi|16|2|fd|c|b|t178 r.5 a1.3 h1.1,1.1,1.3 b.4
Mateo Retegui|9|2|rp|c|b|t186 b.6 r.8 a1.3 h1.1,1.1,1.3
Moise Kean|11|8|gb|q|b|t182 b.8 h1.6,1,1.1 aw:h
Giacomo Raspadori|10|2|rp|c|-|t172 h1.1,1,1.2 a1.2 P.3
Federico Chiesa|14|2|bt|m|b|t175 h1,1.1,1.3 a1.1 iz`,
    CRO: `Dominik Livaković|1|2|rp|c|b|t188 a1.3 h1.1,1.1,1.4 r.4 X
Luka Modrić|10|1|gd|p|s|t172 Z#f4f2ea G137 m.86 h1.1,1.4,1.8 B.9 l.8 b-1 C a.9 m.9 aw:m c.6 u.9 O.8 E.5 H1 g.6 N.8 U.6 o1
Joško Gvardiol|4|2|fd|k|b|t185 b.8 r1 h1.1,1.1,1.3 a1.2
Mateo Kovačić|8|2|rp|p|b|t177 r.6 h1.1,1.2,1.4 ib aw:k
Marcelo Brozović|11|2|fd|c|d|t181 k.8 h1.1,1.3,1.6 a1.1 B.5
Ivan Perišić|14|2|rp|c|b|t186 k.8 h1.1,1.3,1.5 C.6 r.4
Andrej Kramarić|9|2|rp|k|s|t177 h1.1,1.1,1.4 ib
Luka Vušković|6|1|rp|m|-|t193 k.6 h1,1.1,1.3
Petar Sučić|17|2|bt|c|-|t183 k.5 h1,1.1,1.3 a1.2`,
    URU: `Sergio Rochet|1|2|ss|c|b|t190 h1.1,1.2,1.4 a1.3 X
Ronald Araújo|4|5|gb|h|b|t191 b1 r.5 h1.5,1,1.1 a1.2
José María Giménez|2|2|rp|m|b|t185 b.7 r1 h1.1,1.1,1.3 ib
Federico Valverde|15|2|rp|m|-|t182 k.7 l.3 h1,1.2,1.5 T1.15 b.2
Rodrigo Bentancur|6|2|gd|k|b|t187 k.7 h1.1,1.2,1.5 G135 a1.1
Manuel Ugarte|5|3|fd|h|b|t182 a1.4 h1.1,1.1,1.3 r.4
Giorgian de Arrascaeta|10|3|ss|h|b|t172 a1.3 h1.1,1.1,1.3 l.3
Facundo Pellistri|11|1|ac|m|-|t175 h1,1,1.3 ib
Darwin Núñez|19|3|kc|h|b|t187 b.5 k.8 h1.1,1.2,1.4 a1.3
Luis Suárez|9|3|fd|h|b|t182 b1.2 r.6 h1.2,1.1,1.3 a1.2 M1.4 S1.4 C e:grin`,
    COL: `David Ospina|1|3|fd|h|b|t183 h1.2,1.1,1.3 a1.2 C.5 X
Camilo Vargas|12|3|fd|h|b|t185 h1.2,1.1,1.3 r.5 X
Davinson Sánchez|23|8|ck|h|b|t187 b.8 h1.6,1,1.1
Daniel Muñoz|21|4|fd|h|b|t183 h1.3,1,1.2 a1.2 r.4
Jefferson Lerma|16|7|cr|h|t|t179 b.7 h1.6,1,1.1
Richard Ríos|6|3|bt|c|b|t185 Z#1d1b1f h1.1,1.1,1.3 a1.3 ih
James Rodríguez|10|3|fd|h|b|t180 r.7 h1.2,1.1,1.2 a1.3 S1.2 iz
Luis Díaz|7|6|gb|h|b|t180 b-.7 l.7 k.7 h1.4,1.1,1.2 S1.2
Jhon Arias|11|7|fk|h|b|t175 h1.5,1,1.1 b.2
Jhon Durán|9|7|fk|h|-|t185 b.8 h1.6,1,1.1 a1.1
Luis Suárez Charris|19|6|fd|h|b|t185 h1.4,1,1.1 b.5`,
    MEX: `Luis Malagón|1|3|fd|h|b|t182 h1.2,1.1,1.2 r.6 X
Raúl Rangel|12|4|fd|h|-|t190 h1.3,1,1.2 X
Edson Álvarez|4|4|fd|h|b|t187 k.5 h1.2,1.1,1.3 a1.2 b.4
César Montes|3|4|fd|h|b|t195 k.5 h1.2,1.1,1.3 b.6
Johan Vásquez|5|3|bt|c|b|t184 Z#1d1b1f h1.1,1.1,1.3
Jesús Gallardo|23|4|fd|h|b|t176 h1.3,1,1.2 r.4
Érik Lira|6|3|kr|h|b|t172 h1.2,1,1.2 Z#f4f2ea
Gilberto Mora|10|4|fa|h|-|t168 b-.6 h1.2,.95,1 m1.05 T1.1
Orbelín Pineda|17|4|fd|h|-|t169 h1.3,1,1.1
Hirving Lozano|22|4|fd|h|k|t175 h1.2,1,1.2 a1.2 q.3 S1.1
Alexis Vega|11|4|fd|h|b|t174 h1.3,1,1.1 b.5 r.5
Raúl Jiménez|9|3|rp|h|b|t187 Z#1d1b1f h1.1,1.2,1.3 a1.3 C.4 k.4
Santiago Giménez|11|2|bt|k|b|t183 h1,1.1,1.3 a1.1 r.3`,
    USA: `Matt Turner|1|2|rp|k|b|t191 h1.1,1.1,1.3 r.5 X
Matt Freese|24|1|rp|k|s|t191 h1,1.1,1.3 k.4 X
Chris Richards|3|6|gb|h|b|t188 h1.4,1,1.1 b.4
Antonee Robinson|5|5|fk|h|b|t183 h1.3,1,1.1 l.3
Sergiño Dest|2|6|gb|p|b|t171 h1.3,1,1 aw:h
Tyler Adams|4|5|ck|h|b|t175 h1.4,1,1.1 b.3
Weston McKennie|8|5|fk|q|b|t183 b.8 r.6 h1.4,1,1.1 S1.2 aw:h
Yunus Musah|6|6|gb|h|-|t178 h1.4,1,1
Christian Pulisic|10|2|fd|c|b|t178 h1.1,1.1,1.3 a1.3 r.3
Timothy Weah|21|6|gb|h|d|t183 h1.4,1,1.1 b-.2
Giovanni Reyna|7|2|bt|k|-|t185 h1,1.1,1.3 k.5
Malik Tillman|17|5|fk|h|-|t187 h1.3,1,1.1
Folarin Balogun|20|7|fd|h|b|t178 h1.5,1,1.1
Ricardo Pepi|9|4|kr|h|k|t185 h1.2,1,1.2 a1.2
Trinity Rodman|2|6|sg|p|-|t178 W h1.1,.95,1 S1.3 aw:h Z#e88ab0
Sophia Wilson|11|3|kc|c|-|t168 W h.95,.95,1 S1.2
Lindsey Heaps|10|1|sg|p|-|t175 W ib h.9,1,1.1`,
    CAN: `Maxime Crépeau|16|2|rp|c|b|t185 h1.1,1.1,1.3 r.4 X
Alphonso Davies|19|7|gb|h|b|t183 h1.5,1,1.1 S1.3 a1.1 e:grin
Moïse Bombito|15|8|gb|h|b|t190 h1.5,1,1.1 b.4
Alistair Johnston|2|1|rp|k|b|t180 h1,1.1,1.3
Stephen Eustáquio|7|2|fd|c|b|t177 h1.1,1.1,1.3 a1.2
Ismaël Koné|8|8|gp|h|-|t188 h1.5,1,1 b-.2
Tajon Buchanan|17|7|cr|h|b|t183 h1.5,1,1.1
Jonathan David|10|7|ck|h|-|t178 h1.5,1,1.1 b-.2 e:deadpan
Cyle Larin|9|7|fd|h|t|t188 b.8 h1.6,1,1.1`,
    JPN: `Zion Suzuki|1|6|ck|h|-|t190 b.8 h1.4,1,1 r.5 a1.1 X
Takehiro Tomiyasu|22|3|fa|h|-|t188 y.85 h1.1,.95,1 k.4
Ko Itakura|4|3|rp|h|k|t188 y.85 h1.1,.95,1 k.5
Hiroki Ito|21|3|bt|h|-|t188 y.85 h1.1,.95,1
Wataru Endo|6|3|ck|h|t|t178 y.85 h1.2,.95,1.05 r.6 b.4
Hidemasa Morita|5|3|fd|h|b|t177 y.85 h1.1,.95,1
Ao Tanaka|17|3|rp|h|-|t180 y.85 h1.1,.95,1 l.3
Daichi Kamada|15|3|bt|h|k|t184 y.8 h1.1,1,1.1 k.5
Takefusa Kubo|20|3|fa|h|-|t173 y.88 h1.1,.9,.95 a1.1 S1.2
Kaoru Mitoma|7|4|ac|h|-|t178 Gp y.85 h1.1,.95,1 b-.3
Ritsu Doan|10|3|fd|p|b|t172 y.85 h1.1,.95,1 a1.1 r.4 aw:h
Junya Ito|14|4|jb|h|k|t176 y.82 h1.1,1,1.1 k.4
Takumi Minamino|8|3|rp|h|-|t174 y.88 h1.1,.95,1 S1.1
Ayase Ueda|18|3|rp|h|-|t182 y.85 h1.1,.95,1 k.4 b.3`,
    KOR: `Cho Hyun-woo|21|2|jb|p|-|t189 y.8 h1.1,.95,1 k.6 X
Kim Min-jae|4|3|fd|h|-|t190 b1 r.9 y.8 h1.2,1,1 w.4
Seol Young-woo|22|2|ac|h|-|t180 Gp y.82 h1,.95,1
Hwang In-beom|6|2|fd|p|-|t177 y.82 h1.1,.95,1 aw:c
Lee Jae-sung|10|2|ac|h|-|t180 Gp y.8 h1,.95,1 k.4
Lee Kang-in|19|2|bt|h|-|t173 y.88 h1,.95,1 S1.1 r.3
Son Heung-min|7|2|ac|h|-|t183 Gp y.85 h1.1,.95,1 S1.4 r.4 T1.1 e:grin c.8 u-.2 E.4 m.88 g.6 N.7 o1.1 J-.2 U.4
Hwang Hee-chan|11|3|fd|h|b|t177 b.7 r.8 y.8 h1.2,.95,1 a1.2
Oh Hyeon-gyu|18|2|fd|h|-|t185 b.6 r.5 y.82 h1.1,.95,1
Cho Gue-sung|9|2|bt|h|-|t188 y.85 h1,1,1.1 a1.1 l.4 k.4`,
    AUS: `Mathew Ryan|1|2|ss|c|b|t184 h1,1.1,1.3 r.5 a1.2 X
Harry Souttar|19|1|fd|r|b|t198 k.8 b.6 h1,1.1,1.4 F.6
Jackson Irvine|22|1|cp|m|K|t189 k1 l.4 h1,1.3,1.5 b-.3
Nestory Irankunda|17|8|gb|h|-|t175 h1.6,1,1 b.4
Mitchell Duke|15|2|ss|c|t|t186 h1.1,1.1,1.3 r.4
Jordan Bos|5|1|rp|p|-|t184 h1,1,1.3 ib
Sam Kerr|20|2|kc|c|-|t168 W h.95,1,1.1 S1.2 r.2
Ellie Carpenter|21|1|kc|p|-|t165 W ib h.85,1,1.1
Mary Fowler|11|4|kc|c|-|t173 W h1,.95,1.1 a1 m1.03`,
    MAR: `Yassine Bounou|1|2|kr|c|b|t192 k.6 h1.1,1.2,1.4 a1.2 S1.3 V1 e:grin X
Achraf Hakimi|2|4|fd|h|b|t181 h1.2,1.1,1.3 a1.4 b.4 r.3 k.3
Noussair Mazraoui|3|3|rp|h|b|t183 h1.1,1.1,1.4 a1.3 l.3
Nayef Aguerd|5|4|fd|h|b|t190 k.6 h1.2,1.1,1.3 a1.2
Sofyan Amrabat|4|4|bz|h|t|t185 b.8 r.6 h1.2,1.1,1.3 a1.4 e:stern
Azzedine Ounahi|8|5|fk|h|b|t182 b-.6 k.6 h1.2,1.1,1.3
Bilal El Khannouss|23|3|kr|h|-|t180 h1.1,1.1,1.3 a1.3
Brahim Díaz|10|3|fd|h|b|t171 h1.1,1,1.2 a1.4 m1.02 S1.1
Eliesse Ben Seghir|17|3|kr|h|-|t178 h1.1,1.1,1.3 a1.2 b-.4
Youssef En-Nesyri|19|5|fd|h|b|t189 k.7 h1.2,1.1,1.3 a1.2
Abde Ezzalzouli|16|4|fk|h|k|t177 h1.2,1.1,1.3 b-.4`,
    SEN: `Édouard Mendy|16|8|bz|h|t|t194 b.7 h1.6,1,1.1 X
Kalidou Koulibaly|3|8|bz|h|t|t187 b1 r.6 h1.6,1,1.1 C.4
Moussa Niakhaté|19|8|ck|h|b|t190 h1.6,1,1.1 b.4
Pape Matar Sarr|17|8|gb|h|-|t185 h1.5,1,1.1 b-.3
Idrissa Gueye|5|8|ck|h|b|t174 h1.6,1,1.1 C.5
Ismaïla Sarr|18|8|gb|h|b|t185 b-.5 k.5 h1.5,1,1.1
Iliman Ndiaye|13|7|cr|h|d|t180 h1.5,1,1.1
Sadio Mané|10|8|ck|h|b|t174 h1.6,1,1.1 b.4 S1.1 C.3
Nicolas Jackson|11|8|gb|h|-|t187 b-.2 h1.6,1,1.1 k.5`,
    NGA: `Stanley Nwabali|23|8|ck|h|b|t193 b.8 h1.7,1,1.1 X
William Troost-Ekong|5|6|fd|h|t|t191 b.8 r.6 h1.5,1,1.1
Calvin Bassey|21|8|ck|h|b|t185 b1 h1.7,1,1.1
Wilfred Ndidi|4|8|fd|h|b|t183 h1.6,1,1.1
Alex Iwobi|17|8|gb|h|b|t183 h1.6,1,1.1 S1.2
Samuel Chukwueze|11|8|fk|h|b|t172 h1.6,1,1 b-.3
Ademola Lookman|7|8|gp|h|b|t174 h1.5,1,1.1
Victor Osimhen|9|7|fd|p|b|t186 h1.6,1,1.1 k.7 l.4 b-.2 aw:h L`,
    EGY: `Mohamed El Shenawy|1|4|fd|h|b|t191 b.6 h1.2,1.1,1.3 a1.3 X
Mohamed Salah|10|4|kr|h|f|t175 V1.8 h1.2,1.2,1.4 a1.3 S1.4 b.4 e:grin c1 u.5 E.6 O.5 m.88 y.86 N.6 o1.2 Q1.15
Omar Marmoush|22|4|kr|h|b|t183 h1.1,1.1,1.3 a1.3 k.4
Mostafa Mohamed|11|4|fk|h|b|t185 h1.2,1.1,1.3 a1.3 b.4
Trézéguet|7|4|fd|h|b|t179 h1.2,1.2,1.4 a1.3
Mohamed Abdelmonem|6|4|ss|h|t|t185 h1.2,1.1,1.3 a1.3`,
    GHA: `Mohammed Kudus|14|8|gp|h|b|t177 b.8 r.4 h1.6,1,1.1
Thomas Partey|5|8|ck|h|b|t185 b.7 h1.6,1,1.1 k.4
Antoine Semenyo|11|8|gb|h|b|t185 b1 h1.6,1,1.1
Jordan Ayew|9|8|fd|h|b|t182 h1.6,1,1.1 C.4
Iñaki Williams|19|8|gb|h|b|t186 h1.5,1,1.1 k.4 S1.2
Kamaldeen Sulemana|22|8|ck|h|-|t175 h1.6,1,1 b-.4`,
    CMR: `André Onana|24|8|ck|h|b|t190 b.6 h1.6,1,1.1 X
Bryan Mbeumo|20|7|gb|h|b|t171 b.6 h1.6,1,1.1 a1.1
Carlos Baleba|6|8|gb|h|-|t179 b.5 h1.6,1,1
Vincent Aboubakar|10|8|bz|h|b|t184 b1 r.5 h1.7,1,1.1 C.4
Frank Anguissa|8|8|gp|h|b|t184 b.9 h1.6,1,1.1`,
    CIV: `Yahia Fofana|1|8|ck|h|b|t194 h1.6,1,1.1 X
Franck Kessié|8|8|ck|h|b|t183 b1 r.6 h1.7,1,1.1
Ousmane Diomande|2|8|ck|h|-|t190 b.7 h1.6,1,1.1
Seko Fofana|6|8|cr|h|t|t185 b.7 h1.6,1,1.1
Amad Diallo|15|8|gb|h|-|t173 b-.5 h1.5,1,1 S1.3 m1.03
Simon Adingra|24|8|gb|h|-|t175 h1.5,1,1 b-.3
Sébastien Haller|22|7|ck|h|b|t190 b.7 h1.5,1,1.1`,
    ALG: `Riyad Mahrez|7|3|ss|h|b|t179 l.5 b-.6 k.5 h1.1,1.2,1.4 a1.2 C.3
Ramy Bensebaini|21|4|fd|h|t|t187 h1.2,1.1,1.3 a1.3 r.4
Rayan Aït-Nouri|13|4|fk|h|b|t179 h1.2,1.1,1.3 a1.2
Houssem Aouar|8|3|fd|h|b|t175 h1.1,1.1,1.3 a1.3
Mohamed Amoura|18|4|fd|h|b|t170 h1.2,1.1,1.3 b-.2 a1.2
Ismaël Bennacer|22|3|kr|h|f|t175 h1.1,1.2,1.4 a1.3`,
    NOR: `Ørjan Nyland|1|1|rp|p|b|t192 h1,1.1,1.3 ib X
Erling Haaland|9|1|cp|p|-|t195 b1.1 r1 k.4 h1.1,1.1,1.3 ib a1 P.5 A.4 M1.15 aw:p e:smirk c.7 u.2 O.8 m.8 y.78 g.5 o1.35 Q.9 J-.3
Martin Ødegaard|10|1|rp|m|-|t178 h1,1,1.3 ib P.3 b-.3 k.3
Alexander Sørloth|7|1|bt|p|b|t195 b.8 r.6 h1,1.1,1.4 ib
Antonio Nusa|20|6|fk|h|-|t180 h1.4,1,1 b-.3
Sander Berge|8|1|rp|p|s|t195 k.9 h1,1.1,1.4 ib
Oscar Bobb|22|6|gb|h|-|t174 h1.4,1,1 b-.4
Kristoffer Ajer|3|1|gd|p|b|t198 k.8 h1,1.1,1.4 ib G133
Ada Hegerberg|14|1|kc|p|-|t177 W ib h.9,1,1.1 r.2
Caroline Graham Hansen|10|1|kc|m|-|t175 W ib h.9,1.1,1.2 l.4`,
    SWE: `Victor Lindelöf|3|2|bt|k|b|t187 h1,1.1,1.4 ib k.4 r.4
Isak Hien|4|7|gb|h|b|t191 h1.5,1,1.1 b.5
Alexander Isak|11|8|fd|h|b|t192 b-.4 k.6 h1.4,1,1.2 e:deadpan
Viktor Gyökeres|17|2|fd|k|t|t187 b1.1 r1 h1.1,1.1,1.3 a1.2 Gt
Dejan Kulusevski|21|2|bt|p|b|t186 b.6 r.6 h1.1,1.1,1.4 a1.2 aw:k
Anthony Elanga|10|8|gb|h|-|t178 h1.5,1,1 b-.3
Lucas Bergvall|15|1|bt|p|-|t186 h1,1,1.3 ib P.4
Yasin Ayari|18|4|fk|h|b|t172 h1.2,1,1.2 a1.2`,
    DEN: `Andreas Christensen|6|1|rp|p|b|t187 h1,1.1,1.3 ib k.5
Joachim Andersen|2|2|rp|k|b|t192 k.5 h1,1.1,1.4 r.4
Pierre-Emile Højbjerg|23|1|ss|m|b|t185 r.6 h1,1.1,1.4 ib b.5
Morten Hjulmand|21|1|rp|p|b|t185 h1,1.1,1.3 ib r.4
Mikkel Damsgaard|14|1|bt|m|-|t180 b-.6 l.4 h1,1.1,1.3 ib
Rasmus Højlund|9|1|rp|p|-|t191 b.5 h1,1,1.3 ib P.5 r.4 k.3`,
    POL: `Łukasz Skorupski|12|2|rp|k|b|t187 h1.1,1.1,1.3 r.5 X
Jakub Kiwior|14|1|fd|p|-|t189 h1,1.1,1.3 ib k.5
Jan Bednarek|5|2|fd|k|b|t189 r.7 h1.1,1.1,1.4 b.5
Piotr Zieliński|10|1|rp|k|b|t180 h1,1.1,1.3 ib
Nicola Zalewski|21|2|bt|c|-|t175 h1.1,1.1,1.3 a1.2 b-.3
Matty Cash|4|2|rp|c|b|t185 h1,1.1,1.3 a1.3 r.5
Robert Lewandowski|9|2|fd|c|s|t185 b.7 r.8 l.3 h1.1,1.1,1.4 a1.1 ib C.5`,
    AUT: `David Alaba|8|5|ck|h|b|t180 h1.4,1,1.1 a1.1 S1.1
Kevin Danso|3|7|gb|h|b|t190 b.8 h1.6,1,1.1
Konrad Laimer|20|1|rp|m|b|t180 h1,1.1,1.4 ib Gt P.4
Marcel Sabitzer|9|2|rp|m|b|t177 r.8 h1,1.1,1.3 ib a1.1
Christoph Baumgartner|19|1|rp|k|b|t180 h1,1.1,1.3 ib
Marko Arnautović|7|2|cp|c|t|t192 b.8 h1.1,1.3,1.5 C.6 k.4`,
    SUI: `Gregor Kobel|1|1|rp|p|b|t195 b.6 r.6 h1,1.1,1.3 ib X
Manuel Akanji|5|6|fk|h|b|t187 h1.4,1,1.1 b.5 a1.1
Granit Xhaka|10|2|fd|c|b|t186 r.7 h1.1,1.1,1.4 a1.3 A.6 e:stern
Remo Freuler|8|1|rp|m|b|t181 h1,1.1,1.4 Gt
Dan Ndoye|11|7|gb|h|b|t184 h1.5,1,1.1
Breel Embolo|7|8|gb|h|b|t187 b1 r.5 h1.6,1,1.1
Ruben Vargas|17|5|fk|h|b|t179 h1.3,1,1.1
Johan Manzambi|14|7|fk|h|-|t182 h1.4,1,1`,
    SCO: `Angus Gunn|1|1|rp|r|b|t196 h1,1.1,1.3 k.5 X
Andy Robertson|3|1|rp|k|b|t178 h1,1.2,1.5 ib k.5 P.4
Kieran Tierney|6|1|fd|k|-|t180 h1,1.1,1.3 r.4 P.5
Scott McTominay|4|1|rp|m|-|t193 b.6 k.7 h1,1.1,1.4 ib P.4
John McGinn|7|1|rp|k|b|t178 b.9 r.8 h1.2,1.1,1.3 w.4 P.5
Billy Gilmour|14|1|rp|k|-|t170 h1,1,1.3 P.5 b-.3 T1.1
Che Adams|10|5|gb|h|b|t179 h1.3,1,1.1 b.4`,
    WAL: `Danny Ward|1|2|rp|c|b|t191 h1.1,1.1,1.3 X
Ben Davies|4|1|rp|k|b|t181 h1,1.1,1.4 r.4
Ethan Ampadu|15|5|gp|h|b|t183 h1.3,1,1.1
Harry Wilson|8|2|rp|k|s|t173 h1,1.1,1.3 a1.1
Brennan Johnson|9|5|fk|h|-|t186 h1.3,1,1.1 l.3
Daniel James|20|1|fd|k|-|t171 h1,1,1.3 b-.3`,
    TUR: `Uğurcan Çakır|23|2|fd|c|b|t191 h1.1,1.1,1.4 a1.3 X
Merih Demiral|3|2|fd|c|b|t190 b.9 r.8 h1.1,1.1,1.3 a1.4 e:stern
Ferdi Kadıoğlu|20|2|gd|c|b|t174 Z#1d1b1f h1.1,1.1,1.3 a1.3 G134
Hakan Çalhanoğlu|10|3|fd|h|b|t178 l.4 h1.1,1.2,1.4 a1.4
Orkun Kökçü|6|3|fd|h|b|t175 h1.1,1.1,1.3 a1.4 r.4
Arda Güler|8|2|bt|c|-|t175 b-.5 h1,1.1,1.3 a1.2 m1.02 S1.1
Kenan Yıldız|11|2|bt|c|-|t185 h1,1.1,1.3 a1.3 r.3 k.4
Kerem Aktürkoğlu|7|2|bt|c|b|t173 Z#1d1b1f h1,1.1,1.3 a1.2
Barış Alper Yılmaz|21|3|fd|h|b|t186 b.9 r.6 h1.1,1.1,1.3 a1.4`,
    SRB: `Strahinja Pavlović|2|2|fd|c|b|t194 b.7 r.8 h1.1,1.1,1.4
Nikola Milenković|4|1|rp|k|b|t195 k.6 r.5 h1.1,1.1,1.4
Sergej Milinković-Savić|20|2|rp|c|b|t191 k.6 h1.1,1.2,1.4 a1.3 b.5
Dušan Vlahović|18|2|ss|c|b|t190 b.6 a1.3 h1.1,1.1,1.4 r.4
Aleksandar Mitrović|9|2|fd|c|t|t189 b1.2 r1 h1.2,1.1,1.3 a1.3 w.4`,
    UKR: `Andriy Lunin|1|1|rp|k|s|t191 k.6 h1,1.1,1.3 ib X
Illia Zabarnyi|13|1|rp|k|-|t189 h1,1.1,1.3 ib k.4
Oleksandr Zinchenko|17|1|rp|p|b|t175 h1,1.1,1.3 ib r.4
Georgiy Sudakov|14|1|fa|k|-|t177 h1,1,1.3
Mykhailo Mudryk|10|1|cr|q|b|t175 h1,1.1,1.3 ib l.5 aw:m
Artem Dovbyk|11|2|fd|k|b|t189 b.8 r.6 h1.1,1.1,1.3`,
    HUN: `Dominik Szoboszlai|10|2|jb|c|b|t187 r.7 h1.1,1.1,1.4 a1.3 b.4 ib
Willi Orbán|6|2|rp|k|b|t186 r.6 h1.1,1.1,1.4 C.3
Milos Kerkez|11|2|fd|c|-|t180 h1,1.1,1.3 a1.2 b.3
Roland Sallai|20|2|ss|c|b|t183 h1,1.1,1.4 a1.2
Barnabás Varga|19|2|rp|k|b|t181 h1.1,1.1,1.3`,
    CZE: `Tomáš Souček|22|1|rp|p|-|t192 k1 h1.1,1.2,1.5 ib T1.15 P.3
Vladimír Coufal|5|2|rp|k|b|t179 h1.1,1.1,1.4 r.4
Patrik Schick|10|1|ss|p|b|t191 Z#f4f2ea h1,1.1,1.4 ib k.6
Adam Hložek|9|2|fd|k|b|t188 b.6 h1,1.1,1.3 a1.2
Ladislav Krejčí|7|1|rp|m|b|t191 r.5 h1,1.1,1.4`,
    SVK: `Milan Škriniar|14|2|fd|c|b|t188 b.7 r.8 h1.1,1.1,1.4 a1.3 e:stern
Stanislav Lobotka|22|2|rp|c|b|t170 h1.1,1.1,1.3 Gm
Dávid Hancko|16|2|rp|c|b|t188 k.5 h1,1.1,1.4 a1.2
Ondrej Duda|8|2|rp|k|s|t184 h1,1.1,1.4`,
    SVN: `Jan Oblak|1|1|rp|m|b|t188 k.6 h1.1,1.1,1.4 ib Gt X
Benjamin Šeško|11|2|fa|k|-|t195 b.7 r.6 h1,1.1,1.3 a1.2 k.4
Jaka Bijol|6|1|bt|p|b|t190 h1,1.1,1.4 ib
Adam Gnezda Čerin|22|1|bt|p|-|t184 h1,1.1,1.3`,
    GEO: `Giorgi Mamardashvili|1|2|fd|c|b|t197 b.7 k.5 h1.1,1.2,1.5 a1.3 X
Khvicha Kvaratskhelia|7|2|bt|c|t|t183 l.4 b-.2 h1,1.2,1.5 a1.3 B.4 k.4
Georges Mikautadze|22|2|fd|c|b|t176 h1.1,1.1,1.4 a1.3
Otar Kiteishvili|17|2|rp|c|b|t174 h1.1,1.1,1.4 a1.2`,
    GRE: `Odysseas Vlachodimos|1|2|ss|c|b|t191 h1.1,1.1,1.4 a1.3 X
Kostas Tsimikas|21|2|fd|c|b|t178 h1.1,1.1,1.4 a1.3 r.4 S1.2
Konstantinos Mavropanos|4|2|fd|c|b|t194 b.7 k.5 h1.1,1.1,1.4 a1.2
Vangelis Pavlidis|14|2|fd|c|b|t186 h1.1,1.1,1.4 a1.3 b.4
Christos Tzolis|7|2|fa|c|-|t179 h1.1,1.1,1.3 a1.2`,
    ECU: `Piero Hincapié|3|7|gb|h|-|t184 h1.5,1,1.1 b.2
Willian Pacho|6|8|ck|h|b|t188 b.7 h1.6,1,1.1
Pervis Estupiñán|7|7|fd|h|b|t175 b.5 h1.6,1,1.1
Moisés Caicedo|23|8|fk|h|-|t178 b.6 h1.6,1,1.1 a1.1 V.7
Kendry Páez|10|6|fk|h|-|t177 h1.4,1,1 b-.3
Enner Valencia|13|8|fd|h|d|t177 h1.6,1,1.1 C.4`,
    CHI: `Alexis Sánchez|7|4|ck|h|b|t169 b.8 r.7 h1.3,1,1.2 C.5 a1.2
Darío Osorio|11|4|fa|h|-|t181 h1.2,1,1.2 b-.2
Guillermo Maripán|3|2|rp|k|b|t193 k.5 h1.1,1.1,1.4`,
    PAR: `Gustavo Gómez|15|3|fd|h|b|t185 b.7 r.7 h1.2,1.1,1.3 a1.3
Miguel Almirón|10|3|fd|h|-|t174 b-.7 l.4 h1.1,1.1,1.4 T1.15 S1.3 e:grin
Julio Enciso|19|3|fd|h|k|t168 h1.2,1,1.2 b.2
Antonio Sanabria|9|3|fd|h|b|t180 h1.1,1.1,1.3 a1.2`,
    IRL: `Caoimhín Kelleher|1|2|rp|c|b|t188 h1,1.1,1.4 a1.1 X
Nathan Collins|22|1|rp|k|b|t193 k.6 h1,1.1,1.4
Evan Ferguson|9|1|rp|k|-|t188 b.7 r.6 h1,1.1,1.3 P.4
Troy Parrott|7|1|fd|k|b|t185 h1,1.1,1.3 r.4 S1.2
Katie McCabe|11|1|kc|c|-|t168 W h.9,1,1.1 a1`,
    KSA: `Salem Al-Dawsari|10|5|fk|h|b|t171 h1.3,1.1,1.2 a1.3 V1.2
Firas Al-Buraikan|9|5|fk|h|b|t181 h1.3,1.1,1.2 a1.2
Saud Abdulhamid|12|7|gb|h|b|t171 h1.4,1,1.1`,
    IRN: `Alireza Beiranvand|1|3|ss|h|b|t194 b.8 h1.1,1.2,1.4 a1.4 X
Mehdi Taremi|9|3|rp|h|t|t187 h1.1,1.2,1.5 a1.4 k.6 B.4
Sardar Azmoun|20|3|ss|h|b|t186 h1.1,1.2,1.4 a1.4 Z#1d1b1f`,
    THA: `Chanathip Songkrasin|18|4|fd|h|-|t158 y.88 h1.2,.95,1 S1.2 b.3
Supachok Sarachat|7|4|fa|h|-|t171 y.88 h1.2,.95,1`,
    VIE: `Nguyễn Xuân Son|12|3|fd|h|b|t185 b.8 r.6 h1.2,1.1,1.3 a1.2
Nguyễn Quang Hải|19|3|fd|h|-|t168 y.85 h1.2,.95,1`,
    MAS: `Arif Aiman|12|5|fd|h|-|t171 h1.3,1,1 a1.2 S1.2
Dion Cools|21|4|rp|h|b|t185 h1.1,1.1,1.2 r.4`,
    GAB: `Pierre-Emerick Aubameyang|9|6|mh|h|d|t187 l.5 k.5 b-.2 h1.4,1,1.2 S1.3 e:grin C.3
Denis Bouanga|20|7|fk|p|b|t178 h1.5,1,1.1 aw:h`,
    GUI: `Serhou Guirassy|9|8|ck|h|b|t187 b.8 h1.6,1,1.1 a1.1`,
    MLI: `Yves Bissouma|8|8|gb|q|b|t182 h1.6,1,1.1 aw:h
Amadou Haidara|4|8|gb|h|b|t175 h1.6,1,1.1`,
    COD: `Yoane Wissa|20|8|gb|h|b|t176 b.6 h1.6,1,1.1 S1.2
Aaron Wan-Bissaka|2|8|ck|h|-|t183 k.6 b-.3 h1.6,1,1.1
Chancel Mbemba|22|8|bz|h|t|t182 b.8 h1.7,1,1.1`,
    BFA: `Edmond Tapsoba|12|8|ck|h|b|t194 k.6 h1.6,1,1.1`,
    ZAM: `Barbra Banda|11|8|cr|h|-|t178 W b.6 h1.4,1,1`,
    MWI: `Temwa Chawinga|7|8|cr|h|-|t168 W h1.4,1,1`,
  };
})(typeof window !== 'undefined' ? window : globalThis);
