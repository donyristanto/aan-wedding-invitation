# Undangan Pernikahan Jawa

Undangan pernikahan bernuansa Jawa dengan Vite, TypeScript, HTML, dan CSS. Buka sampul untuk membaca salam, lalu gulir atau pilih **Kedua Mempelai** untuk melihat kedua profil.

## Menjalankan proyek

Gunakan Node.js 22.12 atau lebih baru dan npm. Dari direktori proyek, jalankan

```sh
npm ci
npm run dev
```

Buka alamat lokal yang ditampilkan Vite di terminal. Setelah dependensi terpasang, cukup jalankan `npm run dev` untuk sesi berikutnya.

Untuk memeriksa TypeScript dan membuat versi produksi di `dist/`, jalankan `npm run build`. Gunakan `npm run preview` untuk melihat hasilnya.

## Mengganti data mempelai

Edit [src/config.ts](src/config.ts) dan simpan perubahan.

| Properti | Isi |
| --- | --- |
| `groom` | Nama mempelai pria |
| `bride` | Nama mempelai wanita |
| `profiles.groom.photo` dan `profiles.bride.photo` | Jalur foto masing-masing mempelai |
| `profiles.groom.alt` dan `profiles.bride.alt` | Deskripsi singkat setiap potret untuk pembaca layar |
| `profiles.groom.family` dan `profiles.bride.family` | Kalimat keterangan keluarga. Biarkan kosong untuk menyembunyikan baris ini. |

Kedua potret dan enam gambar galeri adalah foto konsep yang dibuat dengan ImageGen untuk desain undangan. Untuk mengganti potret, simpan foto berasio 3:4 di `public/profil/` dengan nama `anif.webp` atau `anindita.webp`. Sesuaikan `photo` jika nama berkas berubah dan perbarui `alt`. Tiap profil memakai ilustrasi dari [public/pengantin.webp](public/pengantin.webp) jika foto kosong atau gagal dimuat.

Salam dan monogram AAN ada di [index.html](index.html). [src/main.ts](src/main.ts) mengisi profil dan menangani tombol buka. [src/style.css](src/style.css) mengatur tampilan serta animasi sesuai preferensi pengurangan gerakan.

Untuk mengganti ilustrasi, timpa [public/joglo.webp](public/joglo.webp) dengan gambar WebP berasio 3:2. Gunakan gambar dengan ruang kosong di tengah atas agar teks mudah dibaca.

## Jadwal, lokasi, dan hitung mundur

Edit bagian `wedding.event` di [src/config.ts](src/config.ts). Kosongkan nilai yang belum ditentukan dengan `''`.

| Properti | Format |
| --- | --- |
| `date` | Tanggal acara dalam format `YYYY-MM-DD` |
| `startTime` | Waktu utama dan target hitung mundur dalam format `HH:mm` WIB |
| `akad` | Jam akad terpisah jika tersedia, dalam format `HH:mm` WIB |
| `reception` | Jam resepsi terpisah jika tersedia, dalam format `HH:mm` WIB |
| `venue` dan `address` | Nama tempat dan alamat lengkap untuk tampilan dan tombol **Lihat Lokasi** |

[src/event.ts](src/event.ts) menampilkan tanggal dan waktu utama dalam zona Asia/Jakarta (WIB). Hitung mundur menunggu hingga `date` dan `startTime` valid, lalu berhenti saat waktu utama tiba. Kolom jadwal terpisah hanya muncul jika jam akad atau resepsi sudah diisi dan tidak mengubah target hitung mundur.

## Musik, RSVP, dan buku ucapan

**Dayasmara — Wisnu Jaya** mulai saat tamu menekan **Buka Undangan** dan berulang setiap kali selesai. Di HP, pemutar memiliki baris sendiri di atas halaman. Di desktop, tombol ada di kanan atas. Tekan segitiga berwarna marun pada latar gading untuk memutar atau dua garis pada latar marun untuk menjeda. Untuk mengganti lagu, ganti berkas `public/audio/dayasmara.m4a` dan sesuaikan judul, artis, serta jalur berkas di `wedding.music` pada [src/config.ts](src/config.ts).

Untuk demo, isi nama, pilih **Hadir** atau **Tidak hadir**, lalu tekan **Simpan RSVP**. Buka **Daftar RSVP · Demo pemilik** di bawah formulir. Setiap konfirmasi menambah satu baris. Daftar ini hanya simulasi dan bisa dilihat oleh siapa pun yang memakai profil browser yang sama.

[src/guests.ts](src/guests.ts) menyimpan RSVP di `localStorage` dengan kunci `undangan.aan.rsvp.v1`. [src/guestbook.ts](src/guestbook.ts) menyimpan nama, ucapan, dan kode penulis di `undangan.aan.guestbook.v1`. Kedua formulir hanya memakai penyimpanan lokal. Gunakan profil browser, perangkat, dan alamat situs yang sama, termasuk port, untuk membuka kembali data. Menghapus data situs akan menghapus kedua daftar.

Untuk mencoba buku ucapan, simpan satu ucapan lalu pilih nama bertanda **Anda**. Buka **Kode penulis** dan catat kodenya. Pilih **Ganti ke penulis baru** untuk mencoba penulis lain, termasuk dengan nama yang sama. Nama yang berbeda otomatis mendapat kode baru. Untuk kembali, masukkan kode sebelumnya di browser yang sama.

Dalam mode **Tamu**, hanya ucapan dengan kode aktif yang dapat dibuka. **Demo pemilik** mengizinkan semua nama dibuka satu per satu dan otomatis berakhir saat halaman dimuat ulang. Siapa pun dapat mengaktifkannya. Ini hanya simulasi tampilan dengan data teks biasa. Jangan gunakan untuk data pribadi.

## Cerita dan galeri

Teks **Cerita Kami** ada di bagian `#cerita` pada [index.html](index.html). Enam foto konsep tersimpan di [public/galeri/](public/galeri/), dari `foto-01.webp` sampai `foto-06.webp`. Saat mengganti foto, perbarui jalur, ukuran piksel, dan deskripsi di `wedding.gallery` dalam [src/config.ts](src/config.ts). Ukuran membantu browser menyiapkan ruang sebelum gambar dimuat.

```ts
{
  src: '/galeri/foto-01.webp',
  width: 1122, height: 1402,
  alt: 'Anindita dan Anif berbusana marun di depan gebyok kayu berukir.',
},
```

Tambah, hapus, atau pindahkan entri untuk mengatur jumlah dan urutan foto. Di desktop, urutannya dari atas ke bawah lalu ke kolom berikutnya. Di HP, geser ke samping atau gunakan tombol panah. Foto tampil utuh mengikuti proporsinya.

[src/gallery.ts](src/gallery.ts) menampilkan ilustrasi jika `src` kosong atau gambar gagal dimuat. Keterangan sementara hilang saat semua foto tersedia. Daftar kosong `[]` menyembunyikan galeri.

<details>
<summary>Prompt ImageGen bawaan untuk dua potret dan enam foto konsep</summary>

Untuk setiap potret, gunakan foto referensi wajah sebagai gambar pertama dan gabungkan acuan potret dengan tambahan untuk satu nama. Untuk setiap foto galeri, gunakan referensi wajah yang sama, disusul potret Anif dan potret Anindita. Gabungkan acuan, busana jika ada, dan adegan sesuai nama berkas. Buat satu gambar per permintaan.

**Acuan kedua potret**

Use case: identity-preserve. One photorealistic, natural light, formal solo portrait for a Javanese wedding concept. Use the provided screenshot as FACIAL IDENTITY REFERENCE ONLY. Portrait composition: vertical 3:4 ratio, one subject by themself, centered, framed from mid-torso up, full head centered with about 13% empty space above hair and sufficient margin at sides for an oval crop. Eyes level with the camera. Very slight three-quarter turn of the shoulders; face front on, looking directly into the lens with a quiet soft closed-lip smile. Face exactly recognizable with natural original skin tone, age, facial proportions, expression, brows, eyes, nose, lips, jawline and ears. Do not idealize or reshape. Scene: open shaded Javanese teak pendopo, distant carved wooden pillar and sunlit soft leafy garden bokeh in warm olive green and honey brown. Portrait lens 85mm, soft diffuse window-like daylight from camera left, crisp eyes, fine natural skin texture, rich restrained colors, luxury Indonesian wedding editorial photography, realistic proportions. No heavy makeup, whitening, smoothing, illustration or fantastical effects. Full bleed single photograph only. No other people, white shirt or school outfit, no screenshot background, white outline, decorative border, signage, print, logo, text, collage or watermark.

**Tambahan untuk anif.webp**

ONLY the young man Anif from the RIGHT side in the reference. Retain his very short close-cropped black hair and hairline, no headgear, clean shaven, his medium warm brown skin, natural full lips, his exact likeness. He wears a tailored, deep oxblood maroon Javanese beskap jacket fully buttoned with a stand collar, small antique golden buttons, discreet fine golden traditional embroidery along the collar and a small traditional gold brooch with a short chain at chest. No glasses. Leave hands out of shot.

**Tambahan untuk anindita.webp**

ONLY the young woman Anindita on the LEFT in the reference. Retain her distinctive thin dark-rimmed softly rounded rectangular eyeglasses with clear non-reflective lenses, slim oval face and natural features. Retain black hair neatly center-parted and swept back in a low Javanese bun with a small spray of jasmine tucked along one side, delicate jasmine strands draped over one shoulder, modest stud earrings. She wears a fully lined, high-neck deep oxblood maroon Javanese kebaya with long sleeves, exquisite restrained fine antique gold floral embroidery and a small gold brooch. Minimal natural makeup. Leave hands out of shot.

**Acuan foto-01 dan foto-02**

Use case: identity-preserve. Asset: one single photorealistic editorial couple photograph for a Javanese wedding concept gallery. Image 1 is the primary FACIAL IDENTITY reference only: Anindita is the young woman on its left, Anif the young man on its right. Do not reproduce anything else from screenshot. Image 2 is the individual portrait reference for Anif and his exact wardrobe. Image 3 is the individual portrait reference for Anindita and her exact wardrobe. Create a new unposed moment with precisely these same two people together and no one else. Keep both faces sharply in focus, naturally recognizable, same original youthful features, face shape, height difference (he is a little taller), nose, lips, eyes, skin tones and natural skin texture. Anindita always wears her same fine dark eyeglasses with clear lenses, middle part, low bun with white jasmine trailing over her right shoulder and the same lined long-sleeved maroon high-collar kebaya with gold floral embroidery. Anif always has very short buzzed black hair, no hat, clean shaven and the same buttoned maroon beskap with small gold chain brooch. Below the waist, matching traditional sogan brown batik jarik. Natural body proportions and anatomically correct hands. Soft warm natural daylight on faces, realistic Javanese location, subtle depth of field, fine grain, restrained earthy film tones, warm teak, muted leaf green, oxblood and antique gold. No beauty retouch, no skin lightening, no uniform, no white silhouettes, no phone interface, no graphic element of any kind, no type, frames, logos, watermarks or collage. Fill the photo edge to edge.

**foto-01.webp**

Vertical portrait 4:5. A quiet formal three-quarter length portrait in front of an exquisite pair of carved teak gebyok doors in a joglo with honey-colored side light. Strong balanced symmetry. Anindita is standing a little forward on the left, Anif slightly behind on the right. Both look straight to camera, relaxed affectionate small smiles, shoulders close, bodies angled inward. Her hands rest gracefully together at her waist, his arms hang naturally. Camera framing from a little above their heads to mid thigh; make room for the beautiful carved lintel while faces are clear. Crisp 55mm photographic detail.

**foto-02.webp**

Horizontal landscape 3:2. A close candid shoulder-up two-shot in an outdoor garden beneath a flowering white frangipani tree. Anif on the left, Anindita on the right. Turned slightly towards each other, sharing a gentle amused smile with their eyes meeting, both in flattering three-quarter view, both faces unobscured. Soft out-of-focus leaves and cream blossoms at the outer corners and golden green rim light. 85mm natural portrait lens, tight enough for intimate expressions, all hair in frame, no hands in shot.

**Acuan foto-03 sampai foto-06**

Use case: identity-preserve. One single photorealistic editorial photograph for a Javanese prewedding concept gallery. NEW clothes and new location. Image 1 (original) is the primary facial identity reference only, woman Anindita on its left, man Anif at right. Images 2 and 3 are additional facial likeness references for Anif and Anindita respectively, ignore their outfits, flowers, scene and pose. Both people together, only those two. Carefully preserve their faces including facial proportions, age, eye shape, nose, brows, lips, hairline and natural brown skin tones. The man is a little taller, clean shaven with very short cropped black hair. The woman always wears her same thin dark-rimmed softly rectangular eyeglasses with clear lenses, middle-parted black hair tied back. No retouching or whitening, realistic skin, hands and proportions. Both faces clear, both sets of eyes sharp. Warm soft natural daylight, delicate shallow depth of field, fine natural film texture, restrained warm hues, muted green foliage and teak, like a high-end Indonesian wedding photographer. Single edge-to-edge photo. No other people, no burgundy clothing, no maroon, no school uniform, no screenshot background or interface, no white silhouettes, no borders, branding, text, graphics, date, watermark or collage.

**Busana foto-03 dan foto-04**

Style: traditional ivory look. Anif wears a tailored, ivory cream high-collar beskap with gold buttons and very subtle gold trim, with a neat traditional dark brown batik blangkon on his head. Anindita wears an elegant ivory long-sleeved high-neck fully lined embroidered lace kebaya with a small antique gold brooch and tiny stud earrings, a low bun with a cluster of fresh white jasmine. Below the waist both wear long, deep-brown sogan batik jarik with cream diagonal parang pattern.

**foto-03.webp**

Vertical portrait 4:5. A candid walking portrait along an old stone path in a lush well-tended Javanese garden, a terracotta-tiled joglo roof glimpsed through trees farther behind. Anif on the right and Anindita on the left are strolling closely side by side towards the camera, his head turned a little towards her, she looks ahead smiling with lips closed. Both relaxed, arms at their sides, mid-stride. Frame from above head to below knees to show beautiful flowing brown batik. Soft dappled sun on distant foliage, softly lit faces, 50mm portrait lens.

**foto-04.webp**

Horizontal 3:2 landscape. Seated side by side on a long carved dark teak bench inside a pendopo. Anif on the left with his hands relaxed on his knees, smiling quietly at the camera. Anindita on the right, her hands gently folded in her lap, turned just a little to smile toward him. Frame from below the knees up. Wooden pillars of a Javanese pendopo receding to the left, leafy sun-dappled garden on the right. Camera at seated eye level, medium-wide, 50mm. Both people fill most of the composition.

**Busana foto-05 dan foto-06**

Style: relaxed contemporary Indonesian prewedding look. Anif wears a long-sleeved collared Javanese batik shirt, rich dark coffee-brown with muted sand and olive traditional floral batik motifs, dark brown trousers, his close cropped black hair visible. Anindita wears a soft light sage-green cotton kebaya with delicate embroidered edging, fully lined, long sleeves, paired with a long brown batik skirt, center-parted black hair pulled back in a simple low bun with a single small white frangipani blossom tucked behind her ear. No wedding jewelry, no garlands.

**foto-05.webp**

Vertical portrait 4:5. Quiet editorial close portrait together in the soft directional daylight pouring through a tall open old carved teak shutter window on the left inside a Javanese house. Dark, softly blurred warm wooden background with delicate pattern of reflected sunlight. Anindita is closer on the left, with Anif standing just behind her right shoulder on the right. Both faces and eyes clearly visible, staggered slightly. Both gaze just to the left of the camera toward window light with serene slight smiles. Chest-up crop with space above both heads. Hands outside frame. 85mm, warm chiaroscuro, natural skin texture and clear eyes.

**foto-06.webp**

Vertical portrait 4:5. Tender, joyful and relaxed waist-up editorial portrait at the edge of a Javanese rice field with distant green hills at the end of the day. The setting sun peeks through a tree off to one side casting a golden glow at the edges of hair while both faces are evenly lit by soft sky fill, never in silhouette. Anif on the left and Anindita on the right stand close side by side facing the camera. She tilts her head lightly against his shoulder, they both smile warmly at the camera. Subdued out-of-focus golden rice panicles at the bottom of the frame. Dreamy 85mm photography, balanced warm natural color, crisp eyes, hands out of frame.

</details>

<details>
<summary>Prompt ilustrasi sementara dari ImageGen bawaan untuk public/galeri-ilustrasi.webp</summary>

Make a perfectly square sheet of FOUR separate antique watercolor illustrations for an elegant Javanese wedding album. A precise 2 by 2 grid with four equal square panels meeting at the exact midpoints, edge to edge with no borders, no lines, gutters, margins or separators. No text, no numbers, no people, no faces or hands. Soft painterly detail and fine confident ink lines on warm textured ivory paper, botanical illustration quality, with a palette of deep wine red, warm cream, sage and antique gold. Keep the key subjects centered in their individual quarters. Top left panel: a cascade of white jasmine buds and ivory bridal jasmine strands with tiny dark red rosebuds draped over a rich burgundy velvet traditional Javanese gold-embroidered bridal garment seen in close-up, no human body. Top right panel: a wide distant romantic landscape of misty wooded hills and rice fields in East Java, a low terracotta roof wooden joglo nestled among tropical trees, blush sky above. Bottom left panel: two simple intertwined gold wedding bands lying together on elegant ivory and ochre hand-drawn kawung batik cloth with a few white jasmine flowers. Bottom right panel: delicate crimson and pink orchids and green leaves framing a carved teak Javanese gebyok door in warm dappled light. Fill the entire square with four distinct paintings of equal size.

</details>

<details>
<summary>Prompt ilustrasi wayang dari ImageGen bawaan untuk public/wayang.webp</summary>

A single traditional Javanese wayang kulit wedding vignette, an exquisite small antique engraved print on perfectly pure white. Landscape 3:2 composition. Two full-length, slender stylized Indonesian leather shadow puppets from Central Java, a noble male groom on the left and a female bride on the right, gracefully leaning inward and facing each other, heads slightly bowed. True flat wayang kulit anatomy, elongated delicate arms, narrow white faces in profile with long fine pointed noses, almond eyes, black hair in elaborate carved hair buns, gold headdresses, intricately perforated patterned batik sarongs, the delicate thin traditional control rods. A low sinuous line of hand-drawn stylized Javanese cloud and leaf scrollwork beneath their feet and a few small elegant curling stems either side. Limited print palette of deep burgundy and antique ochre gold with dark brown outlines and fine white negative space. Crisp intricate two-dimensional fine lines. Isolate the entire artwork on solid white with small margins, nothing cropped. No shadows, no texture on background, no gradients, no frame, no lettering or words, no paper mockup.

</details>

<details>
<summary>Prompt ilustrasi contoh dari ImageGen bawaan</summary>

Wide landscape 3:2 full bleed fine watercolor illustration for a Javanese wedding invitation background. Centered front view of a traditional timber Joglo with burgundy tiled peaked roof, warm glowing amber lanterns and a few stone steps, occupying the bottom center 37% of the width. The roof peak is 64% down the canvas. Rich maroon flowering trees and sage banana leaves frame both sides, pale blush orchids and deep red peonies in the lower corners, delicate branches reaching into the upper corners. Two small pink butterflies off-center. Pale misty trees in the distance. Keep the upper middle 55% airy and empty, warm ivory paper with faint blush clouds for future lettering. Romantic, refined botanical detail, antique hand-painted stationery with fine ink lines. No people, text, letters, borders, UI or watermark.

</details>

<details>
<summary>Prompt ilustrasi profil dari ImageGen bawaan</summary>

Make a matched pair of watercolor wedding illustrations for two separate portrait placeholders on a Javanese wedding invitation. Landscape 3:2 canvas. Two independent equal portrait areas side by side, edge to edge NO borders, lettering, text or divider. The center of the man is at exactly 25% of the full canvas width, the center of the woman is at 75%. Each subject is framed from mid torso up with headroom. On the LEFT a single young adult Javanese groom in a traditional dark fine brown and gold batik blangkon headdress and deep burgundy velvet beskap wedding jacket with delicate traditional gold embroidery, ivory jasmine garland. His shoulders and head in back three-quarter view, turned toward the right. On the RIGHT a single young adult Javanese bride in matching burgundy velvet gold-embroidered traditional kebaya, elegant black low bridal bun with cascades of white jasmine flowers and fine golden cunduk mentul hairpins seen from behind, turned slightly to the left. Both are seen from behind with only a hint of cheek in profile, no identifiable faces. Shoulders of the two do not touch. Soft pale ivory backdrop with airy misty warm beige watercolor trees and mountains of Java, a few tiny burgundy blossoms at the margins. Beautiful refined painterly antique botanical illustration with tiny ink line details on creamy watercolor paper, romantic luminous and graceful, warm muted colors. No other people, no frames, no words, no symbols, no logos.

</details>
