export const wedding = {
  groom: 'Anif Fakturesa Ravael',
  bride: 'Anindita Nafisah Farras Putri',
  // Foto konsep di public/profil/. Kosongkan photo untuk memakai ilustrasi.
  // Biarkan family kosong untuk menyembunyikan keterangan keluarga.
  profiles: {
    groom: {
      photo: '/profil/anif.webp',
      alt: 'Potret konsep Anif Fakturesa Ravael mengenakan beskap marun bersulam emas di pendopo.',
      family: '',
    },
    bride: {
      photo: '/profil/anindita.webp',
      alt: 'Potret konsep Anindita Nafisah Farras Putri berkacamata, mengenakan kebaya marun dan ronce melati.',
      family: '',
    },
  },
  event: {
    date: '2031-08-17', // YYYY-MM-DD
    startTime: '10:00', // Waktu utama dan target hitung mundur, HH:mm WIB
    akad: '',           // Opsional, HH:mm WIB
    reception: '',      // Opsional, HH:mm WIB
    venue: 'SMK PGRI WLINGI\nKampus 2',
    address: 'Ngambak, Beru, Kec. Wlingi, Kabupaten Blitar, Jawa Timur.',
  },
  // Foto konsep di public/galeri/. Urutan di sini mengikuti urutan geser di HP.
  // Sesuaikan alt dan ukuran piksel saat mengganti foto. Kosongkan src untuk memakai ilustrasi.
  gallery: [
    {
      src: '/galeri/foto-03.webp',
      width: 1122, height: 1402,
      alt: 'Anindita dan Anif berjalan berdampingan di taman mengenakan busana krem gading dan jarik batik.',
    },
    {
      src: '/galeri/foto-02.webp',
      width: 1440, height: 960,
      alt: 'Anif dan Anindita saling tersenyum di bawah bunga kamboja putih.',
    },
    {
      src: '/galeri/foto-05.webp',
      width: 1122, height: 1402,
      alt: 'Anindita berkebaya hijau sage dan Anif berkemeja batik memandang ke arah jendela kayu.',
    },
    {
      src: '/galeri/foto-01.webp',
      width: 1122, height: 1402,
      alt: 'Anindita dan Anif berbusana marun di depan gebyok kayu berukir.',
    },
    {
      src: '/galeri/foto-06.webp',
      width: 1122, height: 1402,
      alt: 'Anindita menyandarkan kepala di bahu Anif dengan latar sawah dan perbukitan saat senja.',
    },
    {
      src: '/galeri/foto-04.webp',
      width: 1440, height: 960,
      alt: 'Anindita menoleh ke arah Anif saat keduanya duduk di bangku kayu ukir di pendopo.',
    },
  ],
  music: {
    title: 'Dayasmara',
    artist: 'Wisnu Jaya',
    src: '/audio/dayasmara.m4a',
  },
  // Pilihan yang berlaku untuk formulir dan daftar RSVP lokal.
  rsvp: {
    name: { label: 'Nama', placeholder: 'Nama Anda' },
    attendance: {
      label: 'Kehadiran',
      placeholder: 'Pilih jawaban',
      options: ['Hadir', 'Tidak hadir'],
    },
  },
}
