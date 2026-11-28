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

const dataKelas = {
  10: {
    label: "X", tahunAjaran: "", motto: "",
    kapasitas: "", wali: "", jurusan: "",
    kampus: "", visi: "", misi: [],
    organisasi: [],
    siswa: dataSiswa.map(student => ({ ...student })), guru: dataGuru.map(teacher => ({ ...teacher })), jadwal: { senin: [], selasa: [], rabu: [], kamis: [], jumat: [] },
    pengumuman: [], galeri: []
  },
  11: {
    label: "XI", tahunAjaran: "", motto: "",
    kapasitas: "", wali: "", jurusan: "",
    kampus: "", visi: "", misi: [],
    organisasi: [],
    siswa: dataSiswa.map(student => ({ ...student })), guru: dataGuru.map(teacher => ({ ...teacher })), jadwal: { senin: [], selasa: [], rabu: [], kamis: [], jumat: [] },
    pengumuman: [], galeri: []
  }
};
``
// ─── STATE ───────────────────────────────────────────────────
let activeGrade = 12;
let currentGender = "semua";
let currentGuruGender = "semua";
let currentLightboxIndex = 0;
let currentLightboxList = [];
let activeSiswaCount = { total: dataSiswa.length };

// ─── NAVIGASI ────────────────────────────────────────────────
function showSection(id) {
  const normalizedId = (id || '').toLowerCase();
  const sectionScope = activeGrade === 12 ? document.getElementById('xiiContent') : document.getElementById('editableClassContent');
  sectionScope?.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
  const target = sectionScope?.querySelector(`#${normalizedId}`);
  if (target) target.classList.add('active');

  // Update nav link active state
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href') || '';
    a.classList.toggle('active', href.toLowerCase() === '#' + normalizedId);
  });

  // Close mobile menu
  const navLinks = document.getElementById('navLinks');
  if (navLinks) navLinks.classList.remove('open');

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // Re-render if needed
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

  document.getElementById('classPicker').hidden = true;
  document.getElementById('classPortal').hidden = false;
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
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function backToClassPicker() {
  document.getElementById('classPortal').hidden = true;
  document.getElementById('classPicker').hidden = false;
  document.title = 'Platform Kelas Axioo — SMK Manbaul Ulum';
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function escapeHTML(value) {
  return String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
}

function renderEditableClass(grade) {
  const data = dataKelas[grade];
  const content = document.getElementById('editableClassContent');
  const days = ['senin', 'selasa', 'rabu', 'kamis', 'jumat'];
  const dayLabels = ['Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat'];
  const emptyState = message => `<div class="class-empty-state"><i class="fa fa-pen-to-square"></i><p>${message}</p><small>Lengkapi data kelas ${data.label} pada objek dataKelas.${grade} di app.js.</small></div>`;
  const studentCards = data.siswa.length ? data.siswa.map(student => {
    const gender = student.gender === 'L' ? 'L' : 'P';
    const initials = getInitials(student.nama);
    const photo = student.foto
      ? `<div class="siswa-foto-wrap"><img src="${escapeHTML(student.foto)}" alt="Foto ${escapeHTML(student.nama)}" class="siswa-foto" onload="this.style.display='block'; this.nextElementSibling.style.display='none';" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div class="siswa-avatar avatar-${gender}" style="display:none">${initials}</div></div>`
      : `<div class="siswa-avatar avatar-${gender}">${initials}</div>`;
    return `<article class="siswa-card"><div class="siswa-card-photo">${photo}</div><div class="siswa-no">No. ${escapeHTML(student.no)}</div><div class="siswa-name">${escapeHTML(student.nama)}</div><div class="siswa-quote">${student.kataKata ? `“${escapeHTML(student.kataKata)}”` : ''}</div><span class="siswa-gender-tag gender-${gender}">${gender === 'L' ? '♂ Laki-laki' : '♀ Perempuan'}</span></article>`;
  }).join('') : emptyState('Data siswa belum ditambahkan.');
  const teacherCards = data.guru.length ? data.guru.map((teacher, index) => {
    const gender = teacher.gender === 'L' ? 'L' : 'P';
    const initials = getInitials(teacher.nama);
    const photo = teacher.foto
      ? `<div class="guru-foto-wrap"><img src="${escapeHTML(teacher.foto)}" alt="Foto ${escapeHTML(teacher.nama)}" class="guru-foto" onload="this.style.display='block'; this.nextElementSibling.style.display='none';" onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" /><div class="guru-avatar avatar-${gender}" style="display:flex">${initials}</div></div>`
      : `<div class="guru-avatar avatar-${gender}">${initials}</div>`;
    return `<article class="guru-card" style="animation-delay:${index * 0.04}s">${photo}<div class="guru-no">No. ${escapeHTML(teacher.no)}</div><div class="guru-name">${escapeHTML(teacher.nama)}</div><div class="guru-mapel"><i class="fa fa-book-open"></i> ${escapeHTML(teacher.mapel)}</div><span class="guru-gender-tag gender-${gender}">${gender === 'L' ? '♂ Laki-laki' : '♀ Perempuan'}</span></article>`;
  }).join('') : emptyState('Data guru belum ditambahkan.');
  const organization = data.organisasi.length ? data.organisasi.map(role => `<div class="org-card"><div class="org-avatar-fallback">?</div><div class="org-name">Belum diisi</div><div class="org-role"><span class="org-badge">${escapeHTML(role)}</span></div></div>`).join('') : emptyState('Struktur organisasi belum ditambahkan.');

  content.innerHTML = `
    <section class="section active" id="beranda">
      <div class="hero class-home-hero"><div class="hero-overlay"></div><div class="hero-content">
        ${data.tahunAjaran ? `<div class="hero-badge">Tahun Ajaran ${escapeHTML(data.tahunAjaran)}</div>` : ''}
        <h1 class="hero-title">Kelas ${escapeHTML(data.label)} Axioo</h1>
        <p class="hero-school">SMK Manbaul Ulum · Kabupaten Cirebon</p>${data.motto ? `<p class="hero-motto">“${escapeHTML(data.motto)}”</p>` : ''}
        <div class="hero-stats"><div class="stat-card"><div class="stat-num">${data.siswa.length}</div><div class="stat-label">Siswa</div></div><div class="stat-card"><div class="stat-num">${data.guru.length}</div><div class="stat-label">Guru</div></div><div class="stat-card"><div class="stat-num">${data.galeri.length}</div><div class="stat-label">Foto</div></div></div>
        <div class="hero-buttons"><button class="btn-primary" onclick="showSection('profil')">Profil Kelas</button><button class="btn-secondary" onclick="showSection('pengumuman')">Pengumuman</button></div>
      </div></div>
      <div class="quick-cards"><button class="quick-card" onclick="showSection('siswa')"><span class="qc-icon" style="background:#6366f1"><i class="fa fa-users"></i></span><span><span class="qc-title">Data Siswa</span><span class="qc-desc">${data.siswa.length} siswa</span></span></button><button class="quick-card" onclick="showSection('jadwal')"><span class="qc-icon" style="background:#f59e0b"><i class="fa fa-calendar"></i></span><span><span class="qc-title">Jadwal Pelajaran</span><span class="qc-desc">Senin – Jumat</span></span></button><button class="quick-card" onclick="showSection('struktur')"><span class="qc-icon" style="background:#10b981"><i class="fa fa-sitemap"></i></span><span><span class="qc-title">Struktur Kelas</span><span class="qc-desc">Pengurus & seksi</span></span></button><button class="quick-card" onclick="showSection('galeri')"><span class="qc-icon" style="background:#ec4899"><i class="fa fa-images"></i></span><span><span class="qc-title">Galeri Foto</span><span class="qc-desc">Dokumentasi kelas</span></span></button></div>
    </section>
    <section class="section" id="profil"><div class="page-header"><h2>Profil Kelas</h2><p>Mengenal lebih jauh Kelas ${escapeHTML(data.label)} Axioo</p></div><div class="container"><div class="profile-card wali-card"><div class="wali-avatar"><i class="fa fa-user-tie"></i></div><div class="wali-info"><div class="wali-badge">Wali Kelas</div><h3>${escapeHTML(data.wali || 'Belum diisi')}</h3></div></div><div class="info-grid"><div class="info-box"><i class="fa fa-school info-icon" style="color:#6366f1"></i><h4>Identitas Kelas</h4><table class="info-table"><tr><td>Nama Kelas</td><td>${escapeHTML(data.label)} Axioo</td></tr><tr><td>Jurusan</td><td>${escapeHTML(data.jurusan || 'Belum diisi')}</td></tr><tr><td>Kampus</td><td>${escapeHTML(data.kampus || 'Belum diisi')}</td></tr><tr><td>Kapasitas</td><td>${escapeHTML(data.kapasitas || 'Belum diisi')}</td></tr><tr><td>T.A.</td><td>${escapeHTML(data.tahunAjaran || 'Belum diisi')}</td></tr></table></div><div class="info-box"><i class="fa fa-heart info-icon" style="color:#ec4899"></i><h4>Visi & Misi Kelas</h4><p><strong>Visi:</strong> ${escapeHTML(data.visi || 'Belum diisi')}</p><p class="class-mission-title"><strong>Misi:</strong></p>${data.misi.length ? `<ul>${data.misi.map(item => `<li>${escapeHTML(item)}</li>`).join('')}</ul>` : '<p>Belum diisi</p>'}</div></div></div></section>
    <section class="section" id="struktur"><div class="page-header"><h2>Struktur Organisasi Kelas</h2><p>Pengurus Kelas ${escapeHTML(data.label)} Axioo</p></div><div class="container"><div class="org-chart"><div class="seksi-grid class-org-grid">${organization}</div></div></div></section>
    <section class="section" id="siswa"><div class="page-header"><h2>Data Siswa</h2><p>Kelas ${escapeHTML(data.label)} Axioo · ${data.siswa.length} siswa terdaftar</p></div><div class="container"><div class="siswa-grid">${studentCards}</div></div></section>
    <section class="section" id="guru"><div class="page-header"><h2>Data Guru</h2><p>Kelas ${escapeHTML(data.label)} Axioo · ${data.guru.length} Guru Mapel</p></div><div class="container"><div class="guru-grid">${teacherCards}</div></div></section>
    <section class="section" id="jadwal"><div class="page-header"><h2>Jadwal Pelajaran</h2><p>Kelas ${escapeHTML(data.label)} Axioo · Semester berjalan</p></div><div class="container"><div class="day-tabs">${days.map((day, index) => `<button class="day-btn ${index === 0 ? 'active' : ''}" onclick="showEditableDay('${day}', this)">${dayLabels[index]}</button>`).join('')}</div><div class="jadwal-container" id="editableSchedule">${editableScheduleMarkup(data.jadwal.senin, emptyState)}</div></div></section>
    <section class="section" id="pengumuman"><div class="page-header"><h2>Pengumuman</h2><p>Informasi untuk Kelas ${escapeHTML(data.label)} Axioo</p></div><div class="container"><div class="pengumuman-list">${data.pengumuman.length ? data.pengumuman.map(item => `<article class="pengumuman-card"><div class="peng-header"><span class="peng-badge info">${escapeHTML(item.kategori || 'Info')}</span><span class="peng-date">${escapeHTML(item.tanggal || '')}</span></div><h3>${escapeHTML(item.judul)}</h3><p>${escapeHTML(item.isi)}</p></article>`).join('') : emptyState('Belum ada pengumuman untuk kelas ini.')}</div></div></section>
    <section class="section" id="galeri"><div class="page-header"><h2>Galeri Foto</h2><p>Momen Kelas ${escapeHTML(data.label)} Axioo</p></div><div class="container"><div class="galeri-grid">${data.galeri.length ? data.galeri.map(item => `<article class="galeri-item"><img class="galeri-img" src="${escapeHTML(item.foto)}" alt="${escapeHTML(item.judul)}" loading="lazy"><div class="galeri-info"><div class="galeri-title">${escapeHTML(item.judul)}</div></div></article>`).join('') : emptyState('Belum ada foto di galeri kelas ini.')}</div></div></section>`;
  showSection('beranda');
}

function editableScheduleMarkup(items, emptyState) {
  return items.length ? items.map(item => `<div class="jadwal-item"><div class="jadwal-time">${escapeHTML(item.waktu || '')}</div><div class="jadwal-color" style="background:#6366f1"></div><div class="jadwal-info"><div class="jadwal-mapel">${escapeHTML(item.mapel || '')}</div><div class="jadwal-guru">${escapeHTML(item.guru || '')}</div></div></div>`).join('') : emptyState('Jadwal hari ini belum ditambahkan.');
}

function showEditableDay(day, button) {
  const data = dataKelas[activeGrade];
  if (!data) return;
  document.querySelectorAll('#editableClassContent .day-btn').forEach(item => item.classList.remove('active'));
  button.classList.add('active');
  const emptyState = message => `<div class="class-empty-state"><i class="fa fa-calendar-days"></i><p>${message}</p><small>Lengkapi data kelas ${data.label} pada objek dataKelas.${activeGrade} di app.js.</small></div>`;
  document.getElementById('editableSchedule').innerHTML = editableScheduleMarkup(data.jadwal[day] || [], emptyState);
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ─── INITIALS HELPER ─────────────────────────────────────────
function getInitials(nama) {
  const cleaned = nama.replace(/^(Bpk\.?|Ibu\.?|Pak\.?)\s+/i, '').trim();
  const parts = cleaned.split(' ').filter(p => !p.includes('.') && p.length > 0);
  if (parts.length === 0) return cleaned.slice(0, 2).toUpperCase();
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[1][0]).toUpperCase();
}

// ─── SISWA ───────────────────────────────────────────────────
function renderSiswa(filter = '') {
  const grid = document.getElementById('siswaGrid');
  if (!grid) return;
  const lowerFilter = filter.toLowerCase();

  const filtered = dataSiswa.filter(s => {
    const matchQuery  = s.nama.toLowerCase().includes(lowerFilter) || (s.kataKata && s.kataKata.toLowerCase().includes(lowerFilter));
    const matchGender = currentGender === 'semua' || s.gender === currentGender;
    return matchQuery && matchGender;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:3rem">
      <i class="fa fa-search" style="font-size:2rem;margin-bottom:0.5rem;display:block"></i>
      Tidak ada siswa yang ditemukan.
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map((s, i) => {
    const initials = getInitials(s.nama);
    const avatarFallback = `
      <div class="siswa-avatar avatar-${s.gender}" id="avatar-init-${s.no}">${initials}</div>
    `;
    const fotoEl = s.foto ? `
      <div class="siswa-foto-wrap">
        <img
          src="${s.foto}"
          alt="Foto ${s.nama}"
          class="siswa-foto"
          onerror="this.style.display='none'; const el = document.getElementById('avatar-init-${s.no}'); if (el) el.style.display='flex';"
          onload="const el = document.getElementById('avatar-init-${s.no}'); if (el) el.style.display='none'; this.style.display='block';"
        />
        <div class="siswa-avatar avatar-${s.gender}" id="avatar-init-${s.no}" style="display:flex">${initials}</div>
      </div>
    ` : avatarFallback;

    return `
    <div class="siswa-card" style="animation-delay:${i * 0.04}s">
      ${fotoEl}
      <div class="siswa-no">No. ${s.no}</div>
      <div class="siswa-name">${s.nama}</div>
      <div class="siswa-quote">${s.kataKata ? `“${s.kataKata}”` : ''}</div>
      <span class="siswa-gender-tag gender-${s.gender}">
        ${s.gender === 'L' ? '♂ Laki-laki' : '♀ Perempuan'}
      </span>
    </div>
  `;
  }).join('');
}

function filterSiswa() {
  const q = document.getElementById('searchInput')?.value || '';
  renderSiswa(q);
}

function filterGender(gender, btn) {
  currentGender = gender;
  document.querySelectorAll('#siswaGenderFilter .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const q = document.getElementById('searchInput')?.value || '';
  renderSiswa(q);
}

// ─── GURU ───────────────────────────────────────────────────
function renderGuru(filter = '') {
  const grid = document.getElementById('guruGrid');
  if (!grid) return;
  const lowerFilter = filter.toLowerCase();

  const filtered = dataGuru.filter(g => {
    const matchName   = g.nama.toLowerCase().includes(lowerFilter) || (g.mapel && g.mapel.toLowerCase().includes(lowerFilter));
    const matchGender = currentGuruGender === 'semua' || g.gender === currentGuruGender;
    return matchName && matchGender;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div style="grid-column:1/-1;text-align:center;color:var(--text-muted);padding:3rem">
      <i class="fa fa-search" style="font-size:2rem;margin-bottom:0.5rem;display:block"></i>
      Tidak ada guru yang ditemukan.
    </div>`;
    return;
  }

  grid.innerHTML = filtered.map((g, i) => {
    const initials = getInitials(g.nama);
    const avatarFallback = `
      <div class="guru-avatar avatar-${g.gender}" id="guru-avatar-init-${g.no}">${initials}</div>
    `;
    const fotoEl = g.foto ? `
      <div class="guru-foto-wrap">
        <img
          src="${g.foto}"
          alt="Foto ${g.nama}"
          class="guru-foto"
          onerror="this.style.display='none'; const el = document.getElementById('guru-avatar-init-${g.no}'); if (el) el.style.display='flex';"
          onload="const el = document.getElementById('guru-avatar-init-${g.no}'); if (el) el.style.display='none'; this.style.display='block';"
        />
        <div class="guru-avatar avatar-${g.gender}" id="guru-avatar-init-${g.no}" style="display:flex">${initials}</div>
      </div>
    ` : avatarFallback;

    return `
    <div class="guru-card" style="animation-delay:${i * 0.04}s">
      ${fotoEl}
      <div class="guru-no">No. ${g.no}</div>
      <div class="guru-name">${g.nama}</div>
      <div class="guru-mapel"><i class="fa fa-book-open"></i> ${g.mapel}</div>
      <span class="guru-gender-tag gender-${g.gender}">
        ${g.gender === 'L' ? '♂ Laki-laki' : '♀ Perempuan'}
      </span>
    </div>
  `;
  }).join('');
}

function filterGuru() {
  const q = document.getElementById('searchGuruInput')?.value || '';
  renderGuru(q);
}

function filterGuruGender(gender, btn) {
  currentGuruGender = gender;
  document.querySelectorAll('#guruGenderFilter .filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  const q = document.getElementById('searchGuruInput')?.value || '';
  renderGuru(q);
}

// ─── JADWAL ──────────────────────────────────────────────────
function renderJadwal(hari) {
  const container = document.getElementById('jadwalContainer');
  const items = dataJadwal[hari] || [];

  container.innerHTML = items.map(item => {
    if (item.istirahat) {
      return `<div class="jadwal-item jadwal-istirahat">
        ☕ ${item.mapel} &nbsp;|&nbsp; ${item.waktu}
      </div>`;
    }
    const color = warna[item.mapel] || '#94a3b8';
    return `<div class="jadwal-item">
      <div class="jadwal-time">🕐 ${item.waktu}</div>
      <div class="jadwal-color" style="background:${color}"></div>
      <div class="jadwal-info">
        <div class="jadwal-mapel">${item.mapel}</div>
        <div class="jadwal-guru"><i class="fa fa-user" style="font-size:0.7rem"></i> ${item.guru}</div>
      </div>
      <div class="jadwal-ruang"></div>
    </div>`;
  }).join('');
}

function showDay(hari, btn) {
  document.querySelectorAll('.day-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderJadwal(hari);
}

// ─── PENGUMUMAN ──────────────────────────────────────────────
function toggleDetail(btn) {
  const card   = btn.closest('.pengumuman-card');
  const detail = card.querySelector('.peng-detail');
  const isHidden = detail.classList.contains('hidden');
  detail.classList.toggle('hidden');
  btn.textContent = isHidden ? 'Tutup' : 'Selengkapnya';
}

// ─── GALERI (AESTHETIC & SANTAI) ─────────────────────────────
function getLikesData() {
  try {
    return JSON.parse(localStorage.getItem('xii_axioo_galeri_likes') || '{}');
  } catch(e) {
    return {};
  }
}

function togglePhotoLike(id, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  const likes = getLikesData();
  likes[id] = !likes[id];
  localStorage.setItem('xii_axioo_galeri_likes', JSON.stringify(likes));
  renderGaleri();
}

function renderGaleri() {
  const grid = document.getElementById('galeriGrid');
  if (!grid) return;

  currentLightboxList = dataGaleri;
  const userLikes = getLikesData();

  grid.innerHTML = dataGaleri.map((g, index) => {
    const isLiked = !!userLikes[g.id];

    return `
      <div class="galeri-item" onclick="openLightboxByIndex(${index})" style="animation-delay:${index * 0.03}s">
        <div class="galeri-thumb-wrap">
          <img src="${g.foto}" alt="${g.title}" class="galeri-img" loading="lazy" />
          <button class="galeri-like-btn ${isLiked ? 'liked' : ''}" onclick="togglePhotoLike(${g.id}, event)" title="Suka foto ini">
            <i class="${isLiked ? 'fa' : 'far'} fa-heart"></i>
          </button>
          <div class="galeri-hover-info">
            <span class="galeri-view-pill"><i class="fa fa-expand"></i> Buka Foto</span>
          </div>
        </div>
        <div class="galeri-info">
          <div class="galeri-title">${g.title}</div>
          ${isLiked ? '<span class="galeri-liked-tag"><i class="fa fa-heart"></i> Disukai</span>' : ''}
        </div>
      </div>
    `;
  }).join('');
}

// ─── LIGHTBOX ────────────────────────────────────────────────
function openLightboxByIndex(index) {
  if (!currentLightboxList.length) currentLightboxList = dataGaleri;
  currentLightboxIndex = (index + currentLightboxList.length) % currentLightboxList.length;
  updateLightbox();
  const lb = document.getElementById('lightbox');
  if (lb) lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function updateLightbox() {
  const item = currentLightboxList[currentLightboxIndex];
  if (!item) return;

  const imgBox = document.getElementById('lightboxImg');
  const captionEl = document.getElementById('lightboxCaption');
  const counterEl = document.getElementById('lightboxCounter');

  if (imgBox) {
    imgBox.innerHTML = `<img src="${item.foto}" alt="${item.title}" class="lightbox-img" />`;
  }
  if (captionEl) {
    captionEl.innerHTML = `<span class="lb-title">${item.title}</span>`;
  }
  if (counterEl) {
    counterEl.textContent = `${currentLightboxIndex + 1} / ${currentLightboxList.length}`;
  }
}

function navLightbox(step) {
  if (!currentLightboxList.length) return;
  currentLightboxIndex = (currentLightboxIndex + step + currentLightboxList.length) % currentLightboxList.length;
  updateLightbox();
}

function closeLightbox(event) {
  if (event && event.target && event.target.closest('.lightbox-content')) return;
  const lb = document.getElementById('lightbox');
  if (lb) lb.classList.remove('open');
  document.body.style.overflow = '';
}

// Keyboard shortcuts for lightbox
document.addEventListener('keydown', e => {
  const lb = document.getElementById('lightbox');
  if (lb && lb.classList.contains('open')) {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') navLightbox(-1);
    if (e.key === 'ArrowRight') navLightbox(1);
  }
});

// Mobile touch swipe
let touchStartX = 0;
let touchEndX = 0;
document.addEventListener('touchstart', e => {
  const lb = document.getElementById('lightbox');
  if (lb && lb.classList.contains('open') && e.changedTouches && e.changedTouches[0]) {
    touchStartX = e.changedTouches[0].screenX;
  }
}, { passive: true });

document.addEventListener('touchend', e => {
  const lb = document.getElementById('lightbox');
  if (lb && lb.classList.contains('open') && e.changedTouches && e.changedTouches[0]) {
    touchEndX = e.changedTouches[0].screenX;
    const diff = touchEndX - touchStartX;
    if (Math.abs(diff) > 45) {
      if (diff < 0) navLightbox(1);
      else navLightbox(-1);
    }
  }
}, { passive: true });

// Navbar scroll effect
window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');
  if (window.scrollY > 20) {
    navbar.style.boxShadow = '0 4px 30px rgba(0,0,0,0.15)';
  } else {
    navbar.style.boxShadow = '';
  }
});

// ─── INIT ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const introScreen = document.getElementById('introScreen');
  const introSkip = document.getElementById('introSkip');

  if (introScreen) {
    const pageElements = Array.from(document.body.children).filter(element => element !== introScreen);
    document.body.classList.add('intro-open');
    pageElements.forEach(element => { element.inert = true; });
    introSkip?.focus({ preventScroll: true });
    let introTimer;

    const finishIntro = () => {
      if (introScreen.classList.contains('is-leaving')) return;
      window.clearTimeout(introTimer);
      introScreen.classList.add('is-leaving');
      introScreen.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('intro-open');
      pageElements.forEach(element => { element.inert = false; });
      introSkip?.blur();
      document.removeEventListener('keydown', skipIntroWithEscape);
    };
    const skipIntroWithEscape = event => {
      if (event.key === 'Escape') finishIntro();
    };

    introSkip?.addEventListener('click', finishIntro);
    document.addEventListener('keydown', skipIntroWithEscape);
    introTimer = window.setTimeout(finishIntro, window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 550 : 4400);
  }

  document.getElementById('classSwitcher')?.addEventListener('change', event => selectClass(event.target.value));

  // Set first nav link active
  const firstLink = document.querySelector('.nav-links a');
  if (firstLink) firstLink.classList.add('active');

  // Pre-render grids
  renderSiswa();
  renderGuru();
  renderGaleri();

  // Animate stat counters
  animateCounter('countSiswa', 0, dataSiswa.length, 1200);
  animateCounter('countGuru', 0, dataGuru.length, 1200);
});

function animateCounter(id, start, end, duration) {
  const el = document.getElementById(id);
  if (!el) return;
  const range = end - start;
  const step  = Math.ceil(duration / range);
  let current = start;
  const timer = setInterval(() => {
    current++;
    el.textContent = current;
    if (current >= end) clearInterval(timer);
  }, step);
}
