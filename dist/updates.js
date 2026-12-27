// Informasi editorial. Perbarui melalui prompt di proyek Site ini.
// Hanya masukkan berita, jadwal, dan foto yang telah mendapat persetujuan publikasi.
const news=[
{title:'PII Sulsel Dorong Hilirisasi dan Industrialisasi',date:'12 Desember 2026',cat:'Organisasi',photo:0,desc:'Diskusi keinsinyuran dan pelantikan pengurus periode 2026–2029 menyoroti peran insinyur dalam pertumbuhan ekonomi daerah.',url:'https://www.nusantarainsight.com/news/insinyur-sebagai-motor-hilirisasi-dan-industrialisasi-pii-sulsel-dorong-pertumbuhan-ekonomi-daerah/'},
{title:'Musyawarah Wilayah PII Sulsel 2026',date:'31 Januari 2026',cat:'Organisasi',photo:1,desc:'Seminar keinsinyuran dan Muswil membahas kontribusi profesi serta pemilihan ketua wilayah periode selanjutnya.',url:'https://harian.news/pii-sulsel-gelar-seminar-keinsinyuran-dan-muswil-prof-jj-kembali-menahkodai-pii-wilayah-sulawesi-selatan'},
{title:'Penguatan Kompetensi Insinyur di Tingkat Cabang',date:'28 Februari 2025',cat:'Cabang',photo:2,desc:'Pelantikan pengurus cabang menekankan sinergi insinyur, akademisi, dan sektor industri untuk pembangunan daerah.',url:'https://unhas.tv/lantik-pengurus-pii-cabang-sulsel-rektor-unhas-kompetensi-insinyur-relevan-kebutuhan-zaman'}
];

// Berita resmi bisa memakai image, imageAlt, imageLabel, body (array paragraf) dan url (opsional).
// Album dokumentasi resmi: { title, date, location, cover, photos: [{ src, alt, caption }] }.
// cover dan src adalah path aset relatif. Album akan tampil otomatis setelah diisi.
const galleryAlbums=[];

// Agenda dan program wilayah: diperbarui setelah penetapan/perubahan resmi Rakerwil,
// bukan kalender harian. Agenda insidentil nasional tetap dirujuk ke PII Pusat.
// Agenda: { title, date, location, description }.
const regionalAgenda=[];
// Program: { title, description, period }.
const regionalPrograms=[];
