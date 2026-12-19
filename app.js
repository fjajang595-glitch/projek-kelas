/* ============================================================
   app.js — Website Kelas XII Axioo 
   ============================================================ */

// ─── DATA SISWA ──────────────────────────────────────────────
const dataSiswa = [
  { no:1,  nama:"Ahmad Fatul",              kataKata:"Dunia tidak akan berubah hanya karena kau mengubah dirimu sendiri", gender:"L", foto:"foto/AHMAD FATHUL.jpg" },
  { no:2,  nama:"Ahmad Ramdhani",           kataKata:"", gender:"L", foto:"foto/AHMAD RAMDHANI.jpg" },
  { no:3,  nama:"Akhmad Abizar",            kataKata:"Jangan menyerah, hari yang sulit bukan berarti hidup yang buruk. Semua akan ada hasilnya pada waktunya", gender:"L", foto:"foto/AHMAD ABIZAR.jpg" },
  { no:4,  nama:"Alip Rizky",               kataKata:"Kalo mimpinya mahal sholatnya jangan di timggal", gender:"L", foto:"foto/ALIF R.jpg" },
  { no:5,  nama:"Azkal Azkia",              kataKata:"gusti allah boten sare ", gender:"L", foto:"foto/AZKAL.jpg" },
  { no:6,  nama:"Destian Ezhar",            kataKata:"mungkin kita sampai, mungkin saja tidak, tugas kita hanyalah berjalan", gender:"L", foto:"foto/Destian Ezar Fahlevy.jpg" },
  { no:7,  nama:"Fakeeh Aziela",            kataKata:"", gender:"L", foto:"foto/FAKEEH AZIELA.jpg" },
  { no:8,  nama:"Fauzi Dwifajar",           kataKata:"", gender:"L", foto:"" },
  { no:9,  nama:"Fikri Syahruly",           kataKata:"saat berada di puncak , ingatlah bahwa kakimu pernah di bawah . jangan lupa pada Meraka yang merangkul saat kamu bukan siapa siapa", gender:"L", foto:"foto/Fikrih Syahrully.jpg" },
  { no:10, nama:"Hanif Nektar",             kataKata:"Bukan tentang berapa lama kita bersama, tapi seberapa berarti kita pernah ada.", gender:"L", foto:"foto/Hanif Nektarnaza Adiva.jpg" },
  { no:11, nama:"Ibnu Shaleh",              kataKata:"", gender:"L", foto:"foto/IBNU SHOLEH.jpg" },
  { no:12, nama:"Ibnu Shirozan",            kataKata:"Jangan takut gagal, karena kegagalan adalah bagian dari proses belajar", gender:"L", foto:"foto/IBNU SHIROZAN.jpg" },
  { no:13, nama:"Lukman Hakim",             kataKata:"Sungguh dunia itu sebenarnya mudah, hanya saja pikiranmu yang membuatnya rumit", gender:"L", foto:"foto/LUKMAN H.jpg" },
  { no:14, nama:"Mohammad Nur Sulthon",     kataKata:"kegagalan bukan lah akhir dari segalanya, tapi awal dari cara bagaimana caramu berdiri lagi", gender:"L", foto:"foto/Mohammad Nur Sulthon Putra Marzan.jpg" },
  { no:15, nama:"Muhamad Cipta Cahya",      kataKata:"", gender:"L", foto:"foto/M. CIPTA.jpg" },
  { no:16, nama:"Muhamad Ibrahim",          kataKata:"", gender:"L", foto:"foto/M. IBRAHIM.jpg" },
  { no:17, nama:"Muhamad Parhan",           kataKata:"", gender:"L", foto:"foto/M. PARHAN.jpg" },
  { no:18, nama:"Muhamad Revy",             kataKata:"Setelah ini, nama kita mungkin tidak lagi ada di daftar kelas yang sama, tapi kita pernah jadi bagian dari cerita yang sama ", gender:"L", foto:"foto/M. REVY.jpg" },
  { no:19, nama:"Muhamad Sa'u Fahrizal",    kataKata:"", gender:"L", foto:"foto/Muhamad Sa'u Fahrizal.jpg" },
  { no:20, nama:"Muhammad Aria",            kataKata:"berhasil atau gagal, proses ini akan tetap berjalan, tidak ada kata menyerah sebelum impian itu tercapai#ariamodemalam", gender:"L", foto:"foto/M. ARIA.jpg" },
  { no:21, nama:"Muhammad Ilmi",            kataKata:"tidak ada habisnya jika semuanya terus dipikirin, jalani saja soal sulit atau mudahnya biar tuhan yang menentukan", gender:"L", foto:"foto/Ilmi.jpeg" },
  { no:22, nama:"Rabbani Ubaid",            kataKata:"", gender:"L", foto:"foto/Rabbani Ubaid.jpg" },
  { no:23, nama:"Rafael Akbar",             kataKata:"", gender:"L", foto:"" },
  { no:24, nama:"Satria Dwi Putra",         kataKata:"", gender:"L", foto:"foto/SATRIA DWI PUTRA.jpg" },
  { no:25, nama:"Satria Wijaya",            kataKata:"bukan saya yang mengejar uang, tapi uang yang mengejar saya", gender:"L", foto:"foto/SATRIA WIJAYA.jpg" },
  { no:26, nama:"Surya Sapriyo",            kataKata:"", gender:"L", foto:"foto/SURYA S.jpg" },
  { no:27, nama:"Wildan Ahmad Fauzan",      kataKata:"Cintai Jantungmu~~ Nonton Miawaug Setiap Hari ", gender:"L", foto:"foto/WILDAN.jpg" },
  { no:28, nama:"Yasir Mauludin",           kataKata:"", gender:"L", foto:"foto/yasir mauludin.jpeg" },
  { no:29, nama:"Yusif Syaiful Milad",      kataKata:"", gender:"L", foto:"foto/YUSIF.jpg" }
  ,
];
// ─── DATA GURU ──────────────────────────────────────────────
const dataGuru = [
  { no:1,  nama:"Oky Setiawan, S.T.",               mapel:"Keamanan Jaringan & ASJ & Kaprog TJKT",                   gender:"L", foto:"foto/Pa Okky.jpeg" },
  { no:2,  nama:"Sri Ratna Istiqomah, S.Pd.I.",     mapel:"Pemrograman Jaringan (Wali Kelas)",          gender:"P", foto:"foto/bu sri.jpeg" },
  { no:3,  nama:"Irvan Azizy, S.Kom.",              mapel:"Teknologi Jaringan Komputer & Nirkabel",     gender:"L", foto:"foto/Pa irvan.jpeg" },
  { no:5,  nama:"Ayu Rengganie, S.Pd.",             mapel:"Bahasa Indonesia",                           gender:"P", foto:"foto/guru indonesia.jpeg" },
  { no:6,  nama:"Magfiroh, M.Pd.",                  mapel:"Matematika",                                 gender:"P", foto:"foto/foto guru mtk.jpeg" },
  { no:7,  nama:"Siti Nurhayati, M.Pd.",            mapel:"Bahasa Inggris",                             gender:"P", foto:"foto/guru inggris.jpeg" },
  { no:8,  nama:"Hari Apriyanto, S.E.",             mapel:"KIK",                                        gender:"L", foto:"foto/Pak hari.jpeg" },
  { no:9,  nama:"Johanudin, S.Pd.",                 mapel:"Bimbingan Konseling (BK)",                   gender:"L", foto:"foto/pa jo.png" },
  { no:10, nama:"Selma Salsabila, S.Hum.",          mapel:"Bahasa Jepang",                              gender:"P", foto:"foto/guru jepang.jpeg" },
  { no:11, nama:"Nuruddin, S.Pd.I.",                mapel:"KPS",                                        gender:"L", foto:"" },
  { no:12, nama:"Imas Gandasari, S.E.I.",           mapel:"Pendidikan Agama & Budi Pekerti (PABP)",     gender:"P", foto:"foto/guru PABP.jpeg" },
  { no:13, nama:"Neneng Nureani, S.Sos.",           mapel:"PPKN",                                       gender:"P", foto:"foto/bu neneng.png" },
  { no:14, nama:"Satrio Wicaksono, S.Kom.",         mapel:"PIC TJKT",                                   gender:"L", foto:"foto/pa satrio.jpeg" },
  { no:15, nama:"Madiki, S.Kom",                    mapel:"Konfigurasi dan Pengelolaan jaringan",       gender:"L", foto:"foto/pa diky.png" },
];
const Guru = dataGuru;

// ─── DATA JADWAL ─────────────────────────────────────────────
const warna = {
  "Matematika":                                "#6366f1",
  "BK":                                        "#f59e0b",
  "Bahasa Jepang ":                            "#10b981",
  "KPS":                                       "#ec4899",
  "Bahasa Indonesia":                          "#3b82f6",
  "Bahasa Inggris":                            "#8b5cf6",
  "Pemrograman Jaringan":                      "#f97316",
  "Teknologi Jaringan Komputer dan Nirkabel":  "#14b8a6",
  "Keamanan Jaringan":                         "#ef4444",
  "Konfigurasi dan Pengelolaan Jaringan":      "#84cc16",
  "PKn":                                       "#06b6d4",
  "Pendidikan Agama":                          "#a855f7",
  "Administrasi Sistem Jaringan":              "#22c55e",
};

const dataJadwal = {
  senin: [
    { waktu:"07.00 – 07.40", mapel:"Upacara Bendera",        guru:"Seluruh Guru", istirahat: false },
    { waktu:"07.40 – 08.20", mapel:"BK",             guru:"Bpk. Johanudin.S.Pd." },
    { waktu:"08.20 – 09.00", mapel:"Keamanan Jaringan",             guru:"Bpk. Oky Setiawan.S.T." },
    { waktu:"09.00 – 09.40", mapel:"Keamanan Jaringan",                 guru:"Bpk. Oky Setiawan.S.T." },
    { waktu:"09.40 – 10.10", mapel:"Istirahat I",            istirahat: true },
    { waktu:"10.10 – 10.50", mapel:"Keamanan Jaringan",                 guru:"Bpk. Oky Setiawan.S.T." },
    { waktu:"10.50 – 11.30", mapel:"Keamanan Jaringan",                  guru:"Bpk. Oky Setiawan.S.T." },
    { waktu:"11.30 – 12.10", mapel:"Istirahat II Sholat", istirahat: true },                  
    { waktu:"12.10– 12.40", mapel:"Teknologi Jaringan Komputer dan Nirkabe",  guru:"Bpk. Irvan Azizy. S.Kom." },
    { waktu:"12.40 – 13.20", mapel:"Teknologi Jaringan Komputer dan Nirkabe",       guru:"Bpk;. Irvan Azizy. S.Kom." },
    { waktu:"13.20 – 14.00", mapel:"Teknologi Jaringan Komputer dan Nirkabe",       guru:"Bpk. Irvan Azizy. S.Kom." },
    { waktu:"14.00– 14.40", mapel:"Teknologi Jaringan Komputer dan Nirkabe",       guru:"Bpk. Irvan Azizy. S.Kom." },
  ],
  selasa: [
    { waktu:"07.00 – 07.40", mapel:"Bahasa Indonesia",                guru:"Ibu Ayu Rengganie. S.Pd." },
    { waktu:"07.40 – 08.20", mapel:"Bahasa Indoensia",                guru:"Ibu Ayu Rengganie. S.Pd." },
    { waktu:"08.20 – 09.00", mapel:"Bahasa Indoensia",         guru:"Ibu Ayu Rengganie. S.Pd." },
    { waktu:"09.00 – 09.40", mapel:"Matematika",         guru:"Ibu Magfiroh. M.Pd." },
    { waktu:"09.40 – 10.10", mapel:"Istirahat I",            istirahat: true },
    { waktu:"10.10 – 10.50", mapel:"Matematika",                guru:"Ibu Magfiroh. M.Pd." },
    { waktu:"10.50 – 11.30", mapel:"Matematika",                guru:"Ibu Magfiroh. M.Pd." },
    { waktu:"11.30 – 12.10", mapel:"Bahasa Jepang",             guru:"Ibu Selma Salsabila. S.Hum." },
    { waktu:"12.10– 12.40", mapel:"Istirahat II & Sholat",  istirahat: true },
    { waktu:"12.40 – 13.20", mapel:"Bahasa Jepang",                    guru:"Ibu Selma Salsabila. S.Hum." },
    { waktu:"13.20 – 14.00", mapel:"KIK",                     guru:"Bpk Hari Apriyanto. S.E." },
    { waktu:"14.00– 14.40", mapel:"KIK",       guru:"Bpk Hari Apriyanto. S.E." },
  ],
  rabu: [
    { waktu:"07.00 – 07.40", mapel:"Bahasa Inggris",                guru:"Ibu Siti Nurhayati, M.Pd." },
    { waktu:"07.40 – 08.20", mapel:"Bahasa Inggris",                guru:"Ibu Siti Nurhayati, M.Pd." },
    { waktu:"08.20 – 09.00", mapel:"KPS",         guru:"Bpk. Nuruddin, S.Pd.I," },
    { waktu:"09.00 – 09.40", mapel:"KPS",         guru:"Bpk. Nuruddin, S.Pd.I," },
    { waktu:"09.40 – 10.10", mapel:"Istirahat I",            istirahat: true },
    { waktu:"10.10 – 10.50", mapel:"Pemrograman Jaringan",          guru:"Ibu Sri Ratna Istiqomah.S.Pd,I." },
    { waktu:"10.50 – 11.30", mapel:"Pemrograman Jaringan",          guru:"Ibu Sri Ratna Istiqomah.S.Pd,I." },
    { waktu:"11.30 – 12.10", mapel:"Konfigurasi dan Pengelolaan Jaringan",             guru:"Bpk. Madiki, S.Kom" },
    { waktu:"12.10– 12.40", mapel:"Istirahat II & Sholat",  istirahat: true },
    { waktu:"12.40 – 13.20", mapel:"Konfigurasi dan Pengelolaan Jaringan",                    guru:"Bpk. Madiki, S.Kom" },
    { waktu:"13.20 – 14.00", mapel:"Konfigurasi dan Pengelolaan Jaringan",                     guru:"Bpk. Madiki, S.Kom" },
    { waktu:"14.00– 14.40", mapel:"Konfigurasi dan Pengelolaan jaringan",       guru:"Bpk. Madiki, S.Kom" },
  ],
  kamis: [
    { waktu:"07.00 – 07.40", mapel:"PABP",                guru:"Ibu Imas Gandasari, S.E.I" },
    { waktu:"07.40 – 08.20", mapel:"PABP",                guru:"Ibu Imas Gandasari, S.E.I" },
    { waktu:"08.20 – 09.00", mapel:"PABP",         guru:"Ibu Imas Gandasari, S.E.I" },
    { waktu:"09.00 – 09.40", mapel:"Administrasi Sistem Jaringan",         guru:"Bpk. Oky Setiawan, S.T." },
    { waktu:"09.40 – 10.10", mapel:"Istirahat I",            istirahat: true },
    { waktu:"10.10 – 10.50", mapel:"Administrasi Sistem Jaringan",          guru:"Bpk. Oky Setiawan, S.T." },
    { waktu:"10.50 – 11.30", mapel:"Administrasi Sistem Jaringan",          guru:"Bpk. Oky Setiawan, S.T." },
    { waktu:"11.30 – 12.10", mapel:"PPKN",             guru:"Ibu Neneng Nureani, S.Sos." },
    { waktu:"12.10– 12.40", mapel:"Istirahat II & Sholat",  istirahat: true },
    { waktu:"12.40 – 13.20", mapel:"PPKN",                    guru:"Ibu Neneng Nureani, S.Sos." },
   { waktu:"13.20 – 14.00", mapel:"Bahasa Ingrri",                     guru:"Ibu Siti Nurhayati, M.Pd." },
    { waktu:"14.00– 14.40", mapel:"Bahasa Ingrris",       guru:"Ibu Siti Nurhayati, M.Pd." },
  ],
  jumat:  [
    { waktu:"07.00 – 07.40", mapel:"Keagamaan",                guru:"Semua guru" },
    { waktu:"07.40 – 08.20", mapel:"Pemograman Jaringan",         guru:"Ibu Sri Ratna Istiqomah, S.Pd,I." },
    { waktu:"08.20 – 09.00", mapel:"Pemograman Jaringan",         guru:"Ibu Sri Ratna Istiqomah, S.Pd,I." },
    { waktu:"09.00 – 09.40", mapel:"Pemograman Jaringan",         guru:"Ibu Sri Ratna Istiqomah, S.Pd,I." },
    { waktu:"09.40 – 10.10", mapel:"Istirahat I",            istirahat: true },
    { waktu:"10.10 – 10.50", mapel:"Administrasi Sistem Jaringan",          guru:"Bpk. Oky Setiawan, S.T." },
    { waktu:"10.50 – 11.30", mapel:"Administrasi Sistem Jaringan",          guru:"Bpk. Oky Setiawan, S.T." },
    { waktu:"11.30– 12.40", mapel:"Istirahat II & Sholat Jumat",  istirahat: true },
    { waktu:"12.40 – 13.20", mapel:"KIK",                    guru:"Bpk Hari Apriyanto, S.E." },
   { waktu:"13.20 – 14.00", mapel:"KIK",                     guru:"Bpk Hari Apriyanto, S.E." },
    { waktu:"14.00– 14.40", mapel:"KIK",       guru:"Bpk Hari Apriyanto, S.E." },
  ],
  
};

// ─── DATA GALERI ─────────────────────────────────────────────
const dataGaleri = [
  { id: 1,  title: "After 17 Agustus 🇮", foto: "foto/foto kelas 1.jpeg" },
  { id: 2,  title: "After Petugas Upacara ", foto: "foto/foto kelas 2.jpeg" },
  { id: 3,  title: "Skuad Petugas Upacara ", foto: "foto/foto kelas 3.jpeg" },
  { id: 4,  title: "Santai di Villa ", foto: "foto/foto kelas 4.jpeg" },
  { id: 5,  title: "Makrab Villa Bareng ", foto: "foto/foto kelas 5.jpeg" },
  { id: 6,  title: "KAI or Axioo ", foto: "foto/foto kelas 6.jpeg" },
  { id: 7,  title: "Bareng Ibu Sri ", foto: "foto/foto kelas 7.jpeg" },
  { id: 8,  title: "XII Axioo & Ibu Sri ", foto: "foto/foto kelas 8.jpeg" },
  { id: 9,  title: "After Sidang PKL ", foto: "foto/foto kelas 9.jpeg" },
  { id: 10, title: "Lulus Sidang PKL! ", foto: "foto/foto kelas 10.jpeg" },
  { id: 11, title: "After bantai-bantai kelas lain ", foto: "foto/foto kelas 11.jpeg" },
  { id: 12, title: "Ganteng-ganteng serigala ", foto: "foto/foto kelas 12.jpeg" },
  { id: 13, title: "Pak Oky & Pak Izat ", foto: "foto/foto kelas 13.jpeg" },
  { id: 14, title: "Berenang & Refreshing ", foto: "foto/foto kelas 14.jpeg" },
  { id: 15, title: "Sidang PKL ", foto: "foto/sidang pkl.jpeg" },
  { id: 16, title: "Sidang PKL 2 ", foto: "foto/sidang pkl 2.jpeg" },
  { id: 17, title: "Sidang PKL 3 ", foto: "foto/sidang pkl 3.jpeg" },
  { id: 17, title: "TKA", foto: "" },
];

function readClassGallery(grade) {
  try {
    const savedGallery = JSON.parse(localStorage.getItem(`axioo-class-${grade}-gallery`) || '[]');
    return Array.isArray(savedGallery)
      ? savedGallery.filter(item => item && typeof item.foto === 'string' && typeof item.judul === 'string')
      : [];
  } catch {
    return [];
  }
}

const dataGuruKelas10 = [
  { no: 1, nama: "Oky Setiawan, S.T.", mapel: "Dasar-dasar kejuruan", gender: "L", foto: "foto/Pa Okky.jpeg" },
  { no: 2, nama: "Irvan Azizy, S.Kom.", mapel: "Teknologi Jaringan Komputer & Nirkabel", gender: "L", foto: "foto/Pa irvan.jpeg" },
];
const dataGuruKelas11 = [
  { no: 1, nama: "Oky Setiawan, S.T.", mapel: "Keamanan Jaringan & ASJ & Kaprog TJKT", gender: "L", foto: "foto/Pa Okky.jpeg" },
  { no: 2, nama: "Irvan Azizy, S.Kom.", mapel: "Teknologi Jaringan Komputer & Nirkabel", gender: "L", foto: "foto/Pa irvan.jpeg" },
];
const dataJadwalKelas10 = {
  semester1: { senin: [], selasa: [], rabu: [], kamis: [], jumat: [] },
  semester2: { senin: [], selasa: [], rabu: [], kamis: [], jumat: [] },
};
const dataJadwalKelas11 = {
  semester1: { senin: [], selasa: [], rabu: [], kamis: [], jumat: [] },
  semester2: { senin: [], selasa: [], rabu: [], kamis: [], jumat: [] },
};
const dataGaleriKelas10 = [];
const dataGaleriKelas11 = [];
const dataGaleriKelas = { 10: dataGaleriKelas10, 11: dataGaleriKelas11 };

function combineClassGallery(grade, uploadedGallery = readClassGallery(grade)) {
  return [
    ...(dataGaleriKelas[grade] || []).map(item => ({ ...item, uploaded: false })),
    ...uploadedGallery.map((item, storedIndex) => ({ ...item, uploaded: true, storedIndex }))
  ];
}

const dataKelas = {
  10: {
    label: "X", tahunAjaran: "2024/2025", motto: "",
    kapasitas: "", wali: "", jurusan: "",
    kampus: "", visi: "", misi: [],
    organisasi: [],
    siswa: dataSiswa.map(student => ({ ...student })), guru: dataGuruKelas10, jadwal: dataJadwalKelas10,
    pengumuman: [], galeri: dataGaleriKelas10
  },
  11: {
    label: "XI", tahunAjaran: "2026/2027", motto: "",
    kapasitas: "", wali: "", jurusan: "",
    kampus: "", visi: "", misi: [],
    organisasi: [],
    siswa: dataSiswa.map(student => ({ ...student })), guru: dataGuruKelas11, jadwal: dataJadwalKelas11,
    pengumuman: [], galeri: dataGaleriKelas11
  }
};
// ─── STATE ───────────────────────────────────────────────────
let activeGrade = 12;
let currentGender = "semua";
let currentGuruGender = "semua";
let currentLightboxIndex = 0;
let currentLightboxList = [];
let activeSiswaCount = { total: dataSiswa.length };
let activeSemester = 1;
let activeEditableDay = 'senin';

// ─── NAVIGASI ────────────────────────────────────────────────
function scrollPageToTop() {
  document.documentElement.scrollTop = 0;
  document.body.scrollTop = 0;
  window.scrollTo(0, 0);
}

function showSection(id) {
  const normalizedId = (id || '').toLowerCase();
  const sectionScope = activeGrade === 12 ? document.getElementById('xiiContent') : document.getElementById('editableClassContent');
  sectionScope?.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const target = sectionScope?.querySelector(`#${normalizedId}`);
  if (target) target.classList.add('active');

  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    a.classList.toggle('active', href.toLowerCase() === '#' + normalizedId);
  });

  document.getElementById('navLinks')?.classList.remove('open');
  scrollPageToTop();

  if (activeGrade === 12) {
    if (normalizedId === 'siswa')   renderSiswa();
    if (normalizedId === 'guru')    renderGuru();
    if (normalizedId === 'jadwal')  renderJadwal('senin');
    if (normalizedId === 'galeri')  renderGaleri();
  }
}

function selectClass(grade) {
  const selectedGrade = Number(grade);
  if (selectedGrade !== 12 && !dataKelas[selectedGrade]) return;
  activeGrade = selectedGrade;
  document.body.classList.add('portal-open');

  const picker = document.getElementById('classPicker');
  const portal = document.getElementById('classPortal');
  const navbar = document.getElementById('navbar');
  const footer = document.querySelector('.footer');

  picker.hidden = true;
  picker.style.display = 'none';
  portal.hidden = false;
  portal.style.display = 'block';
  if (navbar) navbar.style.display = '';
  if (footer) footer.style.display = '';

  document.getElementById('xiiContent').hidden = selectedGrade !== 12;
  const editableContent = document.getElementById('editableClassContent');
  editableContent.hidden = selectedGrade === 12;

  const className = selectedGrade === 12 ? 'XII' : dataKelas[selectedGrade].label;
  document.title = `Kelas ${className} Axioo — SMK Manbaul Ulum`;
  document.getElementById('classBrand').textContent = `${className} Axioo`;
  document.getElementById('footerClassBrand').textContent = `${className} Axioo`;
  document.getElementById('footerCopyright').textContent = selectedGrade === 12
    ? '© 2026 Kelas XII Axioo SMK Manbaul Ulum. Dibuat oleh salah satu 5 naga dari 12 axioo'
    : `© 2026 Kelas ${className} Axioo SMK Manbaul Ulum.`;
  document.getElementById('classSwitcher').value = String(selectedGrade);

  if (selectedGrade === 12) showSection('beranda');
  else renderEditableClass(selectedGrade);

  scrollPageToTop();
  requestAnimationFrame(() => {
    scrollPageToTop();
  });
}

function backToClassPicker() {
  document.body.classList.remove('portal-open');

  const picker = document.getElementById('classPicker');
  const portal = document.getElementById('classPortal');
  const navbar = document.getElementById('navbar');
  const footer = document.querySelector('.footer');

  portal.hidden = true;
  portal.style.display = 'none';
  picker.hidden = false;
  picker.style.display = 'flex';
  if (navbar) navbar.style.display = 'none';
  if (footer) footer.style.display = 'none';

  document.title = 'Platform Kelas Axioo — SMK Manbaul Ulum';
  scrollPageToTop();
  requestAnimationFrame(scrollPageToTop);
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function renderEditableClass(grade) {
  const data = dataKelas[grade];
  const content = document.getElementById('editableClassContent');
  data.galeri = combineClassGallery(grade);
  activeSemester = 1;
  activeEditableDay = 'senin';
  const days = ['senin', 'selasa', 'rabu', 'kamis', 'jumat'];
  const dayLabels = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];

  const emptyState = message => `<div class="class-empty-state"><i class="fa fa-pen-to-square"></i><p>${message}</p><small>Lengkapi data kelas ${escapeHTML(data.label)} pada objek dataKelas.${grade} di app.js.</small></div>`;

  const organizationCards = data.organisasi.length
    ? data.organisasi.map(role => `<div class="org-card"><div class="org-avatar"><div class="org-avatar-fallback"><i class="fa fa-user"></i></div></div><div class="org-name">Belum diisi</div><div class="org-role"><span class="org-badge">${escapeHTML(role)}</span></div></div>`).join('')
    : `<div class="org-card top"><div class="org-avatar"><div class="org-avatar-fallback" style="background:#6366f1"><i class="fa fa-user-tie"></i></div></div><div class="org-name">${escapeHTML(data.wali || 'Wali Kelas')}</div><div class="org-role"><span class="org-badge badge-wali">Wali Kelas</span></div></div><div class="org-card"><div class="org-avatar"><div class="org-avatar-fallback" style="background:#f59e0b"><i class="fa fa-crown"></i></div></div><div class="org-name">Belum diisi</div><div class="org-role"><span class="org-badge badge-ketua">Ketua Kelas</span></div></div>`;

  content.innerHTML = `
    <section class="section active" id="beranda">
      <div class="hero class-home-hero">
        <div class="hero-overlay"></div>
        <div class="hero-content">
          <div class="hero-badge">Tahun Ajaran ${escapeHTML(data.tahunAjaran || '2026/2027')}</div>
          <h1 class="hero-title">Kelas ${escapeHTML(data.label)} Axioo</h1>
          <p class="hero-school">SMK Manbaul Ulum — Kabupaten Cirebon</p>
          ${data.motto ? `<p class="hero-motto">“${escapeHTML(data.motto)}”</p>` : ''}
          <div class="hero-stats">
            <div class="stat-card"><div class="stat-num">${data.siswa.length}</div><div class="stat-label">Siswa</div></div>
            <div class="stat-card" onclick="showSection('guru')" style="cursor:pointer"><div class="stat-num">${data.guru.length}</div><div class="stat-label">Guru Mapel</div></div>
            <div class="stat-card"><div class="stat-num">1</div><div class="stat-label">Wali Kelas</div></div>
            <div class="stat-card"><div class="stat-num">${data.galeri.length}</div><div class="stat-label">Foto</div></div>
          </div>
          <div class="hero-buttons">
            <button class="btn-primary" onclick="showSection('siswa')">Lihat Daftar Siswa</button>
            <button class="btn-secondary" onclick="showSection('guru')">Lihat Guru Mapel</button>
            <button class="btn-secondary" onclick="showSection('galeri')">Lihat Galeri</button>
          </div>
        </div>
      </div>
      <div class="quick-cards">
        <button class="quick-card" onclick="showSection('jadwal')"><span class="qc-icon" style="background:#6366f1"><i class="fa fa-calendar"></i></span><span><span class="qc-title">Jadwal Pelajaran</span><span class="qc-desc">Senin – Jumat</span></span></button>
        <button class="quick-card" onclick="showSection('pengumuman')"><span class="qc-icon" style="background:#f59e0b"><i class="fa fa-bullhorn"></i></span><span><span class="qc-title">Pengumuman</span><span class="qc-desc">Informasi kelas</span></span></button>
        <button class="quick-card" onclick="showSection('struktur')"><span class="qc-icon" style="background:#10b981"><i class="fa fa-sitemap"></i></span><span><span class="qc-title">Struktur Kelas</span><span class="qc-desc">Pengurus & Seksi</span></span></button>
        <button class="quick-card" onclick="showSection('galeri')"><span class="qc-icon" style="background:#ec4899"><i class="fa fa-images"></i></span><span><span class="qc-title">Galeri Foto</span><span class="qc-desc">Kenangan bersama</span></span></button>
      </div>
    </section>

    <section class="section" id="profil">
      <div class="page-header"><h2>Profil Kelas</h2><p>Mengenal lebih jauh Kelas ${escapeHTML(data.label)} Axioo</p></div>
      <div class="container">
        <div class="profile-card wali-card">
          <div class="wali-avatar"><i class="fa fa-user-tie"></i></div>
          <div class="wali-info"><div class="wali-badge">Wali Kelas</div><h3>${escapeHTML(data.wali || 'Belum diisi')}</h3><p><i class="fa fa-book"></i> Mengajar: -</p><p><i class="fa fa-phone"></i> -</p></div>
        </div>
        <div class="info-grid">
          <div class="info-box"><i class="fa fa-school info-icon" style="color:#6366f1"></i><h4>Identitas Kelas</h4><table class="info-table"><tr><td>Nama Kelas</td><td>${escapeHTML(data.label)} Axioo</td></tr><tr><td>Jurusan</td><td>${escapeHTML(data.jurusan || 'TJKT (Teknik Jaringan Komputer dan Telekomunikasi)')}</td></tr><tr><td>Kampus</td><td>${escapeHTML(data.kampus || 'SMK Manbaul Ulum')}</td></tr><tr><td>Kapasitas</td><td>${escapeHTML(data.kapasitas || `${data.siswa.length} Siswa`)}</td></tr><tr><td>T.A.</td><td>${escapeHTML(data.tahunAjaran || '2026/2027')}</td></tr></table></div>
          <div class="info-box"><i class="fa fa-heart info-icon" style="color:#ec4899"></i><h4>Visi &amp; Misi Kelas</h4><p><strong>Visi:</strong> ${escapeHTML(data.visi || 'Menjadi kelas unggulan yang berprestasi, berkarakter, dan berdedikasi tinggi.')}</p><p style="margin-top:0.75rem"><strong>Misi:</strong></p>${data.misi.length ? `<ul style="margin-left:1rem;margin-top:0.25rem;line-height:1.8">${data.misi.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>` : `<ul style="margin-left:1rem;margin-top:0.25rem;line-height:1.8"><li>Meningkatkan semangat belajar bersama</li><li>Menjaga kerukunan dan kekompakan</li><li>Aktif dalam kegiatan sekolah</li><li>Berprestasi di bidang akademik &amp; non-akademik</li></ul>`}</div>
        </div>
      </div>
    </section>

    <section class="section" id="struktur">
      <div class="page-header"><h2>Struktur Organisasi Kelas</h2><p>Pengurus Kelas ${escapeHTML(data.label)} Axioo Periode ${escapeHTML(data.tahunAjaran || '2026/2027')}</p></div>
      <div class="container"><div class="org-chart"><div class="org-level three-col">${organizationCards}</div><div class="org-line"></div><p style="text-align:center;color:#64748b;margin:0 0 1rem;font-weight:600">Seksi-Seksi</p><div class="seksi-grid class-org-grid"><div class="class-empty-state"><i class="fa fa-sitemap"></i><p>Struktur seksi belum ditambahkan</p><small>Tambahkan data organisasi pada dataKelas.${grade}.organisasi.</small></div></div></div></div>
    </section>

    <section class="section" id="siswa">
      <div class="page-header"><h2>Daftar Siswa</h2><p>Kelas ${escapeHTML(data.label)} Axioo — ${data.siswa.length} siswa terdaftar</p></div>
      <div class="container">
        <div class="search-bar"><i class="fa fa-search"></i><input type="text" id="editableSearchSiswa" placeholder="Cari nama atau kata-kata siswa..." oninput="filterEditableSiswa()" /></div>
        <div class="gender-filter"><button class="filter-btn active" onclick="filterEditableGender('semua', this)">Semua</button><button class="filter-btn" onclick="filterEditableGender('L', this)">Laki-laki</button><button class="filter-btn" onclick="filterEditableGender('P', this)">Perempuan</button></div>
        <div class="siswa-grid" id="editableSiswaGrid">${renderEditableStudentCards(data.siswa)}</div>
      </div>
    </section>

    <section class="section" id="guru">
      <div class="page-header"><h2>Daftar Guru Mapel</h2><p>Kelas ${escapeHTML(data.label)} Axioo — ${data.guru.length} Guru Mapel</p></div>
      <div class="container">
        <div class="search-bar"><i class="fa fa-search"></i><input type="text" id="editableSearchGuru" placeholder="Cari nama atau mapel guru..." oninput="filterEditableGuru()" /></div>
        <div class="gender-filter"><button class="filter-btn active" onclick="filterEditableGuruGender('semua', this)">Semua</button><button class="filter-btn" onclick="filterEditableGuruGender('L', this)">Laki-laki</button><button class="filter-btn" onclick="filterEditableGuruGender('P', this)">Perempuan</button></div>
        <div class="guru-grid" id="editableGuruGrid">${renderEditableTeacherCards(data.guru)}</div>
      </div>
    </section>

    <section class="section" id="jadwal">
      <div class="page-header"><h2>Jadwal Pelajaran</h2><p>Semester <span id="editableSemesterLabel">1</span> ${escapeHTML(data.tahunAjaran || '2026/2027')}</p></div>
      <div class="container"><div class="semester-tabs" role="group" aria-label="Pilih semester"><button class="semester-btn active" type="button" onclick="selectEditableSemester(1, this)">Semester 1</button><button class="semester-btn" type="button" onclick="selectEditableSemester(2, this)">Semester 2</button></div><div class="day-tabs">${days.map((day, index) => `<button class="day-btn ${index === 0 ? 'active' : ''}" onclick="showEditableDay('${day}', this)">${dayLabels[index]}</button>`).join('')}</div><div class="jadwal-container" id="editableSchedule">${editableScheduleMarkup(data.jadwal.semester1.senin, emptyState)}</div></div>
    </section>

    <section class="section" id="pengumuman">
      <div class="page-header"><h2>Pengumuman</h2><p>Info terbaru untuk Kelas ${escapeHTML(data.label)} Axioo</p></div>
      <div class="container"><div class="pengumuman-list">${data.pengumuman.length ? data.pengumuman.map(item => `<article class="pengumuman-card"><div class="peng-header"><span class="peng-badge info"><i class="fa fa-info-circle"></i> ${escapeHTML(item.kategori || 'Info')}</span><span class="peng-date">${escapeHTML(item.tanggal || '')}</span></div><h3>${escapeHTML(item.judul)}</h3><p>${escapeHTML(item.isi)}</p></article>`).join('') : emptyState('Belum ada pengumuman untuk kelas ini.')}</div></div>
    </section>

    <section class="section" id="galeri">
      <div class="page-header"><h2>Galeri Foto 📸</h2><p>Momen seru dan kenangan Kelas ${escapeHTML(data.label)} Axioo</p></div>
      <div class="container"><div class="photo-gallery-tools"><label class="photo-upload-button" for="classPhotoInput"><i class="fa fa-cloud-arrow-up" aria-hidden="true"></i> Tambah foto</label><input id="classPhotoInput" class="photo-upload-input" type="file" accept="image/*" multiple onchange="handleClassPhotoUpload(event)" /><span>Foto disimpan di browser ini untuk kelas ${escapeHTML(data.label)}.</span></div><div class="galeri-grid" id="editableGaleriGrid"></div></div>
    </section>`;

  renderEditableGallery();
  showSection('beranda');
}

function renderEditableStudentCards(students) {
  if (!students.length) return '<div class="class-empty-state"><i class="fa fa-users"></i><p>Data siswa belum ditambahkan.</p></div>';
  return students.map((student, index) => {
    const gender = student.gender === 'L' ? 'L' : 'P';
    const initials = getInitials(student.nama);
    const photo = student.foto
      ? `<div class="siswa-foto-wrap"><img src="${escapeHTML(student.foto)}" alt="Foto ${escapeHTML(student.nama)}" class="siswa-foto" onload="this.style.display='block'; this.nextElementSibling.style.display='none';" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div class="siswa-avatar avatar-${gender}" style="display:flex">${initials}</div></div>`
      : `<div class="siswa-avatar avatar-${gender}">${initials}</div>`;
    return `<article class="siswa-card" style="animation-delay:${index * 0.04}s">${photo}<div class="siswa-no">No. ${escapeHTML(student.no)}</div><div class="siswa-name">${escapeHTML(student.nama)}</div><div class="siswa-quote">${student.kataKata ? `“${escapeHTML(student.kataKata)}”` : ''}</div><span class="siswa-gender-tag gender-${gender}">${gender === 'L' ? '♂ Laki-laki' : '♀ Perempuan'}</span></article>`;
  }).join('');
}

function renderEditableTeacherCards(teachers) {
  if (!teachers.length) return '<div class="class-empty-state"><i class="fa fa-user-tie"></i><p>Data guru belum ditambahkan.</p></div>';
  return teachers.map((teacher, index) => {
    const gender = teacher.gender === 'L' ? 'L' : 'P';
    const initials = getInitials(teacher.nama);
    const photo = teacher.foto
      ? `<div class="guru-foto-wrap"><img src="${escapeHTML(teacher.foto)}" alt="Foto ${escapeHTML(teacher.nama)}" class="guru-foto" onload="this.style.display='block'; this.nextElementSibling.style.display='none';" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div class="guru-avatar avatar-${gender}" style="display:flex">${initials}</div></div>`
      : `<div class="guru-avatar avatar-${gender}">${initials}</div>`;
    return `<article class="guru-card" style="animation-delay:${index * 0.04}s">${photo}<div class="guru-no">No. ${teacher.no}</div><div class="guru-name">${escapeHTML(teacher.nama)}</div><div class="guru-mapel"><i class="fa fa-book-open"></i> ${escapeHTML(teacher.mapel)}</div><span class="guru-gender-tag gender-${teacher.gender}">${teacher.gender === 'L' ? '♂ Laki-laki' : '♀ Perempuan'}</span></article>`;
  }).join('');
}

let editableSiswaGender = 'semua';
let editableGuruGender = 'semua';

function filterEditableSiswa() {
  const data = dataKelas[activeGrade];
  if (!data) return;
  const query = (document.getElementById('editableSearchSiswa')?.value || '').toLowerCase();
  const filtered = data.siswa.filter(student => {
    const matchesQuery = student.nama.toLowerCase().includes(query) || (student.kataKata || '').toLowerCase().includes(query);
    return matchesQuery && (editableSiswaGender === 'semua' || student.gender === editableSiswaGender);
  });
  document.getElementById('editableSiswaGrid').innerHTML = filtered.length ? renderEditableStudentCards(filtered) : '<div class="class-empty-state"><i class="fa fa-search"></i><p>Tidak ada siswa yang ditemukan.</p></div>';
}

function filterEditableGender(gender, button) {
  editableSiswaGender = gender;
  document.querySelectorAll('#editableClassContent #siswa .filter-btn').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  filterEditableSiswa();
}

function filterEditableGuru() {
  const data = dataKelas[activeGrade];
  if (!data) return;
  const query = (document.getElementById('editableSearchGuru')?.value || '').toLowerCase();
  const filtered = data.guru.filter(teacher => {
    const matchesQuery = teacher.nama.toLowerCase().includes(query) || (teacher.mapel || '').toLowerCase().includes(query);
    return matchesQuery && (editableGuruGender === 'semua' || teacher.gender === editableGuruGender);
  });
  document.getElementById('editableGuruGrid').innerHTML = filtered.length ? renderEditableTeacherCards(filtered) : '<div class="class-empty-state"><i class="fa fa-search"></i><p>Tidak ada guru yang ditemukan.</p></div>';
}

function filterEditableGuruGender(gender, button) {
  editableGuruGender = gender;
  document.querySelectorAll('#editableClassContent #guru .filter-btn').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  filterEditableGuru();
}

function editableScheduleMarkup(items, emptyState) {
  if (!items || !items.length) return emptyState('Jadwal hari ini belum ditambahkan.');
  return items.map(item => {
    if (item.istirahat) {
      return `<div class="jadwal-item jadwal-istirahat">☕ ${escapeHTML(item.mapel)} &nbsp;|&nbsp; ${escapeHTML(item.waktu)}</div>`;
    }
    const color = warna[item.mapel] || '#94a3b8';
    return `<div class="jadwal-item"><div class="jadwal-time">🕐 ${escapeHTML(item.waktu || '')}</div><div class="jadwal-color" style="background:${color}"></div><div class="jadwal-info"><div class="jadwal-mapel">${escapeHTML(item.mapel || '')}</div><div class="jadwal-guru"><i class="fa fa-user" style="font-size:0.7rem"></i> ${escapeHTML(item.guru || '')}</div></div></div>`;
  }).join('');
}

function showEditableDay(day, button) {
  const data = dataKelas[activeGrade];
  if (!data) return;
  activeEditableDay = day;
  document.querySelectorAll('#editableClassContent .day-btn').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const emptyState = message => `<div class="class-empty-state"><i class="fa fa-calendar-days"></i><p>${message}</p><small>Isi dataJadwalKelas${activeGrade}.semester${activeSemester}.${day} di app.js.</small></div>`;
  const semesterSchedule = data.jadwal[`semester${activeSemester}`];
  document.getElementById('editableSchedule').innerHTML = editableScheduleMarkup(semesterSchedule?.[day] || [], emptyState);
}

function selectEditableSemester(semester, button) {
  activeSemester = semester;
  document.querySelectorAll('#editableClassContent .semester-btn').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  document.getElementById('editableSemesterLabel').textContent = String(semester);
  const activeDayButton = document.querySelector(`#editableClassContent .day-btn[onclick*="'${activeEditableDay}'"]`);
  if (activeDayButton) showEditableDay(activeEditableDay, activeDayButton);
}

function renderEditableGallery() {
  const grid = document.getElementById('editableGaleriGrid');
  if (!grid) return;
  const gallery = dataKelas[activeGrade]?.galeri || [];
  grid.innerHTML = gallery.length ? gallery.map((item, index) => `
    <article class="galeri-item" onclick="openEditableLightbox(${index})">
      <div class="galeri-thumb-wrap"><img src="${escapeHTML(item.foto)}" alt="${escapeHTML(item.judul)}" class="galeri-img" loading="lazy" /><div class="galeri-hover-info"><span class="galeri-view-pill"><i class="fa fa-expand"></i> Buka Foto</span></div>${item.uploaded ? `<button class="class-photo-delete" type="button" aria-label="Hapus ${escapeHTML(item.judul)}" title="Hapus foto" onclick="event.stopPropagation(); deleteClassPhoto(${item.storedIndex})"><i class="fa fa-trash" aria-hidden="true"></i></button>` : ''}</div>
      <div class="galeri-info"><div class="galeri-title">${escapeHTML(item.judul)}</div></div>
    </article>`).join('') : '<div class="class-empty-state"><i class="fa fa-images"></i><p>Belum ada foto di galeri kelas ini.</p></div>';
}

async function handleClassPhotoUpload(event) {
  const input = event.currentTarget;
  const data = dataKelas[activeGrade];
  const gallery = readClassGallery(activeGrade);
  if ((activeGrade !== 12 && !data) || !input.files?.length) return;

  const originalGallery = [...gallery];
  try {
    for (const file of input.files) {
      if (!file.type.startsWith('image/')) continue;
      const bitmap = await createImageBitmap(file);
      const scale = Math.min(1, 1400 / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      const context = canvas.getContext('2d');
      context.fillStyle = '#ffffff';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      bitmap.close();
      gallery.push({
        judul: file.name.replace(/\.[^.]+$/, '') || 'Foto kelas',
        foto: canvas.toDataURL('image/jpeg', 0.78)
      });
    }
    localStorage.setItem(`axioo-class-${activeGrade}-gallery`, JSON.stringify(gallery));
    if (activeGrade === 12) renderGaleri();
    else {
      data.galeri = combineClassGallery(activeGrade, gallery);
      renderEditableGallery();
    }
  } catch {
    gallery.splice(0, gallery.length, ...originalGallery);
    try { localStorage.setItem(`axioo-class-${activeGrade}-gallery`, JSON.stringify(originalGallery)); } catch {}
    alert('Foto belum bisa disimpan. Kurangi jumlah atau ukuran foto, lalu coba lagi.');
    if (activeGrade === 12) renderGaleri();
    else {
      data.galeri = combineClassGallery(activeGrade, gallery);
      renderEditableGallery();
    }
  }
  input.value = '';
}

function deleteClassPhoto(index, grade = activeGrade) {
  const data = dataKelas[grade];
  const gallery = readClassGallery(grade);
  if (!gallery || !gallery[index]) return;
  const [removedPhoto] = gallery.splice(index, 1);
  try {
    localStorage.setItem(`axioo-class-${grade}-gallery`, JSON.stringify(gallery));
    if (grade === 12) renderGaleri();
    else {
      data.galeri = combineClassGallery(grade, gallery);
      renderEditableGallery();
    }
  } catch {
    gallery.splice(index, 0, removedPhoto);
    alert('Foto belum bisa dihapus dari penyimpanan browser.');
  }
}

let editableLightboxIndex = 0;

function openEditableLightbox(index) {
  const data = dataKelas[activeGrade];
  if (!data || !data.galeri.length) return;
  currentLightboxList = data.galeri;
  editableLightboxIndex = (index + data.galeri.length) % data.galeri.length;
  currentLightboxIndex = editableLightboxIndex;
  const item = data.galeri[editableLightboxIndex];
  const caption = document.getElementById('lightboxCaption');
  const counter = document.getElementById('lightboxCounter');
  document.getElementById('lightboxImg').innerHTML = `<img src="${escapeHTML(item.foto)}" alt="${escapeHTML(item.judul)}" class="lightbox-img" />`;
  if (caption) caption.innerHTML = `<span class="lb-title">${escapeHTML(item.judul)}</span>`;
  if (counter) counter.textContent = `${editableLightboxIndex + 1} / ${data.galeri.length}`;
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

// ─── RENDER KELAS XII & INTERAKSI UMUM ───────────────────────
function renderSiswa(filter = '') {
  const grid = document.getElementById('siswaGrid');
  if (!grid) return;
  const query = filter.toLowerCase();
  const filtered = dataSiswa.filter(student => {
    const matchesQuery = student.nama.toLowerCase().includes(query) || (student.kataKata || '').toLowerCase().includes(query);
    const matchesGender = currentGender === 'semua' || student.gender === currentGender;
    return matchesQuery && matchesGender;
  });

  if (!filtered.length) {
    grid.innerHTML = '<div class="class-empty-state"><i class="fa fa-search"></i><p>Tidak ada siswa yang ditemukan.</p></div>';
    return;
  }

  grid.innerHTML = filtered.map((student, index) => {
    const initials = getInitials(student.nama);
    const photo = student.foto
      ? `<div class="siswa-foto-wrap"><img src="${escapeHTML(student.foto)}" alt="Foto ${escapeHTML(student.nama)}" class="siswa-foto" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" onload="this.style.display='block'; this.nextElementSibling.style.display='none';" /><div class="siswa-avatar avatar-${student.gender}" style="display:flex">${initials}</div></div>`
      : `<div class="siswa-avatar avatar-${student.gender}">${initials}</div>`;
    return `<article class="siswa-card" style="animation-delay:${index * 0.04}s">${photo}<div class="siswa-no">No. ${student.no}</div><div class="siswa-name">${escapeHTML(student.nama)}</div><div class="siswa-quote">${student.kataKata ? `“${escapeHTML(student.kataKata)}”` : ''}</div><span class="siswa-gender-tag gender-${student.gender}">${student.gender === 'L' ? '♂ Laki-laki' : '♀ Perempuan'}</span></article>`;
  }).join('');
}

function filterSiswa() {
  renderSiswa(document.getElementById('searchInput')?.value || '');
}

function filterGender(gender, button) {
  currentGender = gender;
  document.querySelectorAll('#siswaGenderFilter .filter-btn').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  filterSiswa();
}

function renderGuru(filter = '') {
  const grid = document.getElementById('guruGrid');
  if (!grid) return;
  const query = filter.toLowerCase();
  const filtered = dataGuru.filter(teacher => {
    const matchesQuery = teacher.nama.toLowerCase().includes(query) || (teacher.mapel || '').toLowerCase().includes(query);
    const matchesGender = currentGuruGender === 'semua' || teacher.gender === currentGuruGender;
    return matchesQuery && matchesGender;
  });

  if (!filtered.length) {
    grid.innerHTML = '<div class="class-empty-state"><i class="fa fa-search"></i><p>Tidak ada guru yang ditemukan.</p></div>';
    return;
  }

  grid.innerHTML = filtered.map((teacher, index) => {
    const initials = getInitials(teacher.nama);
    const photo = teacher.foto
      ? `<div class="guru-foto-wrap"><img src="${escapeHTML(teacher.foto)}" alt="Foto ${escapeHTML(teacher.nama)}" class="guru-foto" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" onload="this.style.display='block'; this.nextElementSibling.style.display='none';" /><div class="guru-avatar avatar-${teacher.gender}" style="display:flex">${initials}</div></div>`
      : `<div class="guru-avatar avatar-${teacher.gender}">${initials}</div>`;
    return `<article class="guru-card" style="animation-delay:${index * 0.04}s">${photo}<div class="guru-no">No. ${teacher.no}</div><div class="guru-name">${escapeHTML(teacher.nama)}</div><div class="guru-mapel"><i class="fa fa-book-open"></i> ${escapeHTML(teacher.mapel)}</div><span class="guru-gender-tag gender-${teacher.gender}">${teacher.gender === 'L' ? '♂ Laki-laki' : '♀ Perempuan'}</span></article>`;
  }).join('');
}

function filterGuru() {
  renderGuru(document.getElementById('searchGuruInput')?.value || '');
}

function filterGuruGender(gender, button) {
  currentGuruGender = gender;
  document.querySelectorAll('#guruGenderFilter .filter-btn').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  filterGuru();
}

function renderJadwal(hari) {
  const container = document.getElementById('jadwalContainer');
  if (!container) return;
  const items = dataJadwal[hari] || [];
  container.innerHTML = items.length ? items.map(item => {
    if (item.istirahat) return `<div class="jadwal-item jadwal-istirahat">☕ ${escapeHTML(item.mapel)} &nbsp;|&nbsp; ${escapeHTML(item.waktu)}</div>`;
    const color = warna[item.mapel] || '#94a3b8';
    return `<div class="jadwal-item"><div class="jadwal-time">🕐 ${escapeHTML(item.waktu)}</div><div class="jadwal-color" style="background:${color}"></div><div class="jadwal-info"><div class="jadwal-mapel">${escapeHTML(item.mapel)}</div><div class="jadwal-guru"><i class="fa fa-user" style="font-size:0.7rem"></i> ${escapeHTML(item.guru || '')}</div></div></div>`;
  }).join('') : '<div class="class-empty-state"><i class="fa fa-calendar-days"></i><p>Jadwal belum ditambahkan.</p></div>';
}

function showDay(hari, button) {
  document.querySelectorAll('#jadwal .day-btn').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  renderJadwal(hari);
}

function toggleDetail(button) {
  const card = button.closest('.pengumuman-card');
  const detail = card?.querySelector('.peng-detail');
  if (!detail) return;
  const hidden = detail.classList.toggle('hidden');
  button.textContent = hidden ? 'Selengkapnya' : 'Tutup';
}

function renderGaleri() {
  const grid = document.getElementById('galeriGrid');
  if (!grid) return;
  const uploadedPhotos = readClassGallery(12).map((item, storedIndex) => ({
    ...item, title: item.judul, uploaded: true, storedIndex
  }));
  currentLightboxList = [...dataGaleri, ...uploadedPhotos];
  grid.innerHTML = currentLightboxList.map((item, index) => `
    <div class="galeri-item" onclick="openLightboxByIndex(${index})" style="animation-delay:${index * 0.03}s">
      <div class="galeri-thumb-wrap"><img src="${escapeHTML(item.foto)}" alt="${escapeHTML(item.title)}" class="galeri-img" loading="lazy" /><div class="galeri-hover-info"><span class="galeri-view-pill"><i class="fa fa-expand"></i> Buka Foto</span></div>${item.uploaded ? `<button class="class-photo-delete" type="button" aria-label="Hapus ${escapeHTML(item.title)}" title="Hapus foto" onclick="event.stopPropagation(); deleteClassPhoto(${item.storedIndex}, 12)"><i class="fa fa-trash" aria-hidden="true"></i></button>` : ''}</div>
      <div class="galeri-info"><div class="galeri-title">${escapeHTML(item.title)}</div></div>
    </div>`).join('');
}

function openLightboxByIndex(index) {
  if (!currentLightboxList.length) currentLightboxList = dataGaleri;
  currentLightboxIndex = (index + currentLightboxList.length) % currentLightboxList.length;
  updateLightbox();
  document.getElementById('lightbox')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function updateLightbox() {
  const item = currentLightboxList[currentLightboxIndex];
  if (!item) return;
  const image = document.getElementById('lightboxImg');
  const caption = document.getElementById('lightboxCaption');
  const counter = document.getElementById('lightboxCounter');
  if (image) image.innerHTML = `<img src="${escapeHTML(item.foto)}" alt="${escapeHTML(item.title)}" class="lightbox-img" />`;
  if (caption) caption.innerHTML = `<span class="lb-title">${escapeHTML(item.title)}</span>`;
  if (counter) counter.textContent = `${currentLightboxIndex + 1} / ${currentLightboxList.length}`;
}

function navLightbox(step) {
  if (!currentLightboxList.length) return;
  currentLightboxIndex = (currentLightboxIndex + step + currentLightboxList.length) % currentLightboxList.length;
  updateLightbox();
}

function closeLightbox(event) {
  if (event?.target?.closest('.lightbox-content')) return;
  document.getElementById('lightbox')?.classList.remove('open');
  document.body.style.overflow = '';
}

function toggleMenu() {
  document.getElementById('navLinks')?.classList.toggle('open');
}

function getInitials(nama) {
  const cleaned = String(nama).replace(/^(Bpk\.?|Ibu\.?|Pak\.?)\s+/i, '').trim();
  const parts = cleaned.split(/\s+/).filter(Boolean);
  if (!parts.length) return cleaned.slice(0, 2).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

function animateCounter(id, start, end, duration) {
  const element = document.getElementById(id);
  if (!element) return;
  element.textContent = end;
}

// ─── INISIALISASI ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const introScreen = document.getElementById('introScreen');
  const introSkip = document.getElementById('introSkip');
  const classPhotoScreen = document.getElementById('classPhotoScreen');
  const classPhotoStage = document.getElementById('classPhotoStage');
  const classPhotoSkip = document.getElementById('classPhotoSkip');

  if (introScreen && classPhotoScreen) {
    const photoFiles = [
      'AHMAD ABIZAR.png', 'AHMAD FATHUL.png', 'AHMAD RAMDHANI.png', 'ALIF R.png', 'AZKAL.png',
      'Destian Ezar Fahlevy.png', 'FAKEEH AZIELA.png', 'Fauzi Dwifajar.png', 'Fikrih Syahrully.png',
      'Hanif Nektarnaza Adiva.png', 'IBNU SHIROZAN.png', 'IBNU SHOLEH.png', 'Ilmi.png', 'LUKMAN H.png',
      'M. ARIA.png', 'M. CIPTA.png', 'M. IBRAHIM.png', 'M. PARHAN.png', 'M. REVY.png',
      'Mohammad Nur Sulthon Putra Marzan.png', "Muhamad Sa'u Fahrizal.png", 'Rabbani Ubaid.png',
      'SATRIA DWI PUTRA.png', 'SATRIA WIJAYA.png', 'SURYA S.png', 'WILDAN.png', 'YUSIF.png',
      'yasir mauludin.png'
    ];
    const photoLayout = [
      [12, 74, 25, 1], [30, 77, 25, 1], [48, 72, 25, 1], [66, 76, 25, 1], [84, 73, 25, 1],
      [-2, 53, 24, 2], [13, 56, 24, 2], [28, 51, 24, 2], [43, 55, 24, 2], [58, 50, 24, 2], [73, 55, 24, 2], [88, 52, 24, 2],
      [-7, 31, 25, 3], [6, 35, 25, 3], [19, 29, 25, 3], [32, 34, 25, 3], [45, 30, 25, 3], [58, 35, 25, 3], [71, 29, 25, 3], [84, 33, 25, 3],
      [-8, 0, 30, 4], [5, 4, 30, 4], [18, -1, 30, 4], [31, 3, 30, 4], [44, -2, 30, 4], [57, 4, 30, 4], [70, 0, 30, 4], [83, 3, 30, 4]
    ];
    const mobilePhotoLayout = [
      [12, 78, 25, 1], [30, 81, 25, 1], [48, 76, 25, 1], [66, 80, 25, 1], [84, 77, 25, 1],
      [-2, 58, 24, 2], [13, 61, 24, 2], [28, 56, 24, 2], [43, 60, 24, 2], [58, 55, 24, 2], [73, 60, 24, 2], [88, 57, 24, 2],
      [-7, 35, 25, 3], [6, 39, 25, 3], [19, 33, 25, 3], [32, 38, 25, 3], [45, 34, 25, 3], [58, 39, 25, 3], [71, 33, 25, 3], [84, 37, 25, 3],
      [-8, 2, 30, 4], [5, 6, 30, 4], [18, 1, 30, 4], [31, 5, 30, 4], [44, 0, 30, 4], [57, 6, 30, 4], [70, 2, 30, 4], [83, 5, 30, 4]
    ];
    const pageElements = Array.from(document.body.children).filter(element => element !== introScreen && element !== classPhotoScreen);
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const photoStaggerMs = 180;
    const photoFadeDurationMs = 1100;
    const photoRevealDurationMs = reducedMotion ? 0 : (photoFiles.length - 1) * photoStaggerMs + photoFadeDurationMs;
    const photoHoldDurationMs = reducedMotion ? 5000 : 3500;
    let sequenceStarted = false;

    if (classPhotoStage) {
      classPhotoStage.innerHTML = photoFiles.map((file, index) => {
        const studentName = file.replace(/\.png$/i, '');
        const delay = index * photoStaggerMs;
        const layout = window.matchMedia('(max-width: 700px)').matches ? mobilePhotoLayout : photoLayout;
        const [left, bottom, width, depth] = layout[index];
        return `<div class="class-photo-person" style="--photo-left:${left}%; --photo-bottom:${bottom}%; --photo-width:${width}%; --photo-depth:${depth}; --photo-delay:${delay}ms; --photo-duration:${photoFadeDurationMs}ms"><img src="foto2/${encodeURIComponent(file)}" alt="Siswa Axioo: ${studentName}" /></div>`;
      }).join('');
    }
    const photoImagesReady = Promise.all(
      Array.from(classPhotoStage?.querySelectorAll('img') || []).map(image =>
        typeof image.decode === 'function'
          ? image.decode().catch(() => undefined)
          : Promise.resolve()
      )
    );

    document.body.classList.add('intro-open');
    [...pageElements, classPhotoScreen].forEach(element => { element.inert = true; });

    const finishPhotoScene = () => {
      if (classPhotoScreen.hidden || classPhotoScreen.classList.contains('is-leaving')) return;
      classPhotoScreen.classList.add('is-leaving');
      classPhotoScreen.setAttribute('aria-hidden', 'true');
      window.setTimeout(() => {
        classPhotoScreen.hidden = true;
        document.body.classList.remove('intro-open');
        pageElements.forEach(element => { element.inert = false; });
      }, reducedMotion ? 0 : 750);
    };

    const startPhotoScene = () => {
      if (sequenceStarted) return;
      sequenceStarted = true;
      introScreen.classList.add('is-leaving');
      introScreen.setAttribute('aria-hidden', 'true');
      classPhotoScreen.hidden = false;
      classPhotoScreen.inert = false;
      classPhotoScreen.setAttribute('aria-hidden', 'false');
      window.requestAnimationFrame(() => classPhotoScreen.classList.add('is-visible'));
      photoImagesReady.then(() => {
        classPhotoScreen.classList.add('photos-ready');
        window.setTimeout(finishPhotoScene, photoRevealDurationMs + photoHoldDurationMs);
      });
      window.setTimeout(() => {
        introScreen.hidden = true;
        introScreen.classList.remove('is-leaving');
      }, reducedMotion ? 0 : 800);
    };

    introSkip?.addEventListener('click', startPhotoScene);
    introSkip?.addEventListener('touchend', startPhotoScene, { passive: true });
    classPhotoSkip?.addEventListener('click', finishPhotoScene);
    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape') return;
      if (sequenceStarted) finishPhotoScene();
      else startPhotoScene();
    });
    window.setTimeout(startPhotoScene, 7000);
  }

  document.getElementById('classSwitcher')?.addEventListener('change', event => selectClass(event.target.value));

  document.querySelectorAll('.nav-links a').forEach((link, index) => {
    if (index === 0) link.classList.add('active');
  });

  renderSiswa();
  renderGuru();
  renderGaleri();
  animateCounter('countSiswa', 0, dataSiswa.length, 1200);
  animateCounter('countGuru', 0, dataGuru.length, 1200);
});

window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;
  navbar.style.boxShadow = window.scrollY > 20 ? '0 4px 30px rgba(0,0,0,0.15)' : '';
});

document.addEventListener('keydown', event => {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox?.classList.contains('open')) return;
  if (event.key === 'Escape') closeLightbox();
  if (event.key === 'ArrowLeft') navLightbox(-1);
  if (event.key === 'ArrowRight') navLightbox(1);
});
