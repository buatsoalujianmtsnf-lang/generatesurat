/* =============================================================
   templates/bap-ujian.js — BAP ASAS (Asesmen Sumatif Akhir Semester)
   =============================================================
   Berita Acara Pelaksanaan (BAP) Asesmen Sumatif Akhir Semester
   berbasis CBT untuk MTs Nurul Falah.
*/

const TemplateBapUjian = (() => {

  /* ── ID Template ── */
  const TEMPLATE_ID = 'bap-ujian';

  /* ── Metadata Template ── */
  const meta = {
    id: TEMPLATE_ID,
    name: 'BAP ASAS (Asesmen Sumatif Akhir Semester)',
    description: 'Berita Acara Pelaksanaan (BAP) Asesmen Sumatif Akhir Semester berbasis CBT.',
    icon: 'file-certificate',
    orientation: 'portrait',
    paperSize: 'a4',
    category: 'administrasi-ujian',
    usesKop: true,
  };

  /* ── Factory: peserta tidak hadir ── */
  function createTidakHadir() {
    return { id: Utils.generateId('tidak-hadir'), username: '', namaLengkap: '', kelas: '', keterangan: '' };
  }

  /* ── Factory: kendala teknis ── */
  function createKendala() {
    return { id: Utils.generateId('kendala'), username: '', namaPeserta: '', jenisKendala: '', tindakan: '' };
  }

  /* ── Data default ── */
  const createDefaultData = () => ({
    ujian: {
      namaRuang: '',
      mataPelajaranPilihan: '',
      bidangSeniBudaya: '',
      bidangPrakarya: '',
      mataPelajaranLainnya: '',
      mataPelajaran: '',
      hari: '',
      tanggal: '',
      pukulMulai: '',
      pukulSelesai: '',
      zonaWaktu: 'WIB',
      semester: 'Ganjil',
      tahunPelajaran: '2025/2026',
      namaSatuanPendidikan: 'MADRASAH TSANAWIYAH NURUL FALAH',
    },
    peserta: {
      terdaftar: '',
      hadir: '',
      jawabanTerkirim: '',
      jawabanGagal: '',
    },
    teknis: {
      statusServerCbt: 'Normal',
      koneksiJaringan: 'Stabil',
      perangkatPeserta: 'Berfungsi baik',
    },
    catatanTambahan: '',
    penandatangan: {
      namaProktor: '',
      nipProktor: '',
      namaPengawas: '',
      nipPengawas: '',
      tandaTanganPengawasDataUrl: '',
      namaKepala: '',
      nipKepala: '',
    },
    tidakHadir: [],
    kendalaTeknis: [],
  });

  /* ── Helper builders ── */
  const field = (key, label, type = 'text', required = false, extra = {}) =>
    ({ key, label, type, required, ...extra });
  const section = (id, title, fields, icon = 'file-text', extra = {}) =>
    ({ id, title, icon, fields, ...extra });
  const repeat = (id, title, itemLabel, itemFactory, fields, icon = 'list') =>
    ({ id, title, icon, type: 'repeatable', itemLabel, itemFactory, fields });

  /* ── Definisi form ── */
  const formSections = [
    section('ujian', 'Informasi Ujian', [
      field('ujian.namaRuang', 'Nama Ruang Ujian', 'text', true),
      field('ujian.mataPelajaranPilihan', 'Mata Pelajaran', 'select', true, {
        options: [
          '',
          'Al Quran Hadis',
          'Akidah Akhlak',
          'Fikih',
          'Sejarah Kebudayaan Islam (SKI)',
          'Bahasa Arab',
          'Pendidikan Pancasila',
          'Bahasa Indonesia',
          'Matematika',
          'Ilmu Pengetahuan Alam (IPA)',
          'Ilmu Pengetahuan Sosial (IPS)',
          'Bahasa Inggris',
          'Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)',
          'Informatika',
          'Seni Budaya',
          'Prakarya',
          'Koding dan Kecerdasan Artifisial (KKA)',
          'Baca Tulis Quran (BTQ)',
          'Lainnya',
        ],
      }),
      field('ujian.bidangSeniBudaya', 'Bidang Seni Budaya', 'select', true, {
        options: ['', 'Seni Musik', 'Seni Rupa', 'Seni Teater', 'Seni Tari'],
        hint: 'Contoh: Seni Tari → nilai mata pelajaran menjadi "Seni Budaya (Seni Tari)"',
        showIf: data => data?.ujian?.mataPelajaranPilihan === 'Seni Budaya',
      }),
      field('ujian.bidangPrakarya', 'Bidang Prakarya', 'select', true, {
        options: ['', 'Budi Daya', 'Kerajinan', 'Rekayasa', 'Pengolahan'],
        hint: 'Contoh: Kerajinan → nilai mata pelajaran menjadi "Prakarya Kerajinan"',
        showIf: data => data?.ujian?.mataPelajaranPilihan === 'Prakarya',
      }),
      field('ujian.mataPelajaranLainnya', 'Nama Mata Pelajaran Lainnya', 'text', true, {
        hint: 'Isi nama mata pelajaran yang tidak tersedia di daftar pilihan.',
        showIf: data => data?.ujian?.mataPelajaranPilihan === 'Lainnya',
      }),
      field('ujian.hari', 'Hari Pelaksanaan', 'text', true, { readOnly: true }),
      field('ujian.tanggal', 'Tanggal Pelaksanaan', 'date', true),
      field('ujian.pukulMulai', 'Pukul Mulai', 'time', true),
      field('ujian.pukulSelesai', 'Pukul Selesai', 'time', true),
      field('ujian.zonaWaktu', 'Zona Waktu', 'select', true, {
        options: ['WIB', 'WITA', 'WIT'],
      }),
      field('ujian.semester', 'Semester', 'select', true, {
        options: ['Ganjil', 'Genap'],
      }),
      field('ujian.tahunPelajaran', 'Tahun Pelajaran', 'text', true, {
        hint: 'Format: YYYY/YYYY, contoh 2025/2026',
        pattern: '\\d{4}\\/\\d{4}',
        validationError: 'Tahun pelajaran harus dalam format YYYY/YYYY, contoh 2025/2026',
      }),
      field('ujian.namaSatuanPendidikan', 'Nama Satuan Pendidikan', 'text', true),
    ], 'file-text'),

    section('peserta', 'Data Peserta', [
      field('peserta.terdaftar', 'Jumlah Peserta Terdaftar', 'number', true, { integer: true, min: 0 }),
      field('peserta.hadir', 'Jumlah Peserta Hadir', 'number', true, { integer: true, min: 0 }),
      field('peserta.jawabanTerkirim', 'Jumlah Jawaban Berhasil Terkirim', 'number', false, { integer: true, min: 0 }),
      field('peserta.jawabanGagal', 'Jumlah Jawaban Gagal Kirim', 'number', false, { integer: true, min: 0 }),
    ], 'users', { hint: 'Jumlah peserta tidak hadir dihitung otomatis: Terdaftar − Hadir' }),

    section('teknis', 'Kondisi Teknis', [
      field('teknis.statusServerCbt', 'Status Server CBT', 'select', true, {
        options: ['Normal', 'Sempat terkendala'],
      }),
      field('teknis.koneksiJaringan', 'Koneksi Jaringan', 'select', true, {
        options: ['Stabil', 'Tidak stabil'],
      }),
      field('teknis.perangkatPeserta', 'Perangkat Peserta', 'select', true, {
        options: ['Berfungsi baik', 'Ada penggantian perangkat'],
      }),
    ], 'server'),

    section('catatanTambahan', 'Catatan Tambahan', [
      field('catatanTambahan', 'Catatan Tambahan', 'textarea', false),
    ], 'notes'),

    repeat('tidakHadir', 'Tabel Peserta Tidak Hadir', 'Peserta Tidak Hadir', createTidakHadir, [
      field('username', 'Username', 'text'),
      field('namaLengkap', 'Nama Lengkap Peserta', 'text'),
      field('kelas', 'Kelas', 'text'),
      field('keterangan', 'Keterangan (S/I/A)', 'text'),
    ], 'user-x'),

    repeat('kendalaTeknis', 'Tabel Kendala Teknis / Kejadian Khusus', 'Kendala/Kejadian', createKendala, [
      field('username', 'Username', 'text'),
      field('namaPeserta', 'Nama Peserta', 'text'),
      field('jenisKendala', 'Jenis Kendala/Kejadian', 'textarea'),
      field('tindakan', 'Tindakan Proktor/Pengawas', 'textarea'),
    ], 'alert-triangle'),

    section('penandatangan', 'Penandatangan', [
      field('penandatangan.namaProktor', 'Nama Proktor Ruang', 'text', true),
      field('penandatangan.nipProktor', 'NIP Proktor (opsional)', 'text', false),
      field('penandatangan.namaPengawas', 'Nama Pengawas Ruang', 'text', true),
      field('penandatangan.nipPengawas', 'NIP Pengawas (opsional)', 'text', false),
      field('penandatangan.tandaTanganPengawasDataUrl', 'Tanda Tangan Pengawas Ruang', 'signature', true, {
        hint: 'Pengawas menandatangani langsung di aplikasi. Proktor dan Kepala SP akan menandatangani setelah dokumen dicetak.',
      }),
      field('penandatangan.namaKepala', 'Nama Kepala Satuan Pendidikan', 'text', true),
      field('penandatangan.nipKepala', 'NIP Kepala (opsional)', 'text', false),
    ], 'signature'),
  ];

  /* ── Validasi tahun pelajaran ── */
  function validateTahunPelajaran(value) {
    return /^\d{4}\/\d{4}$/.test(String(value || ''));
  }

  /* ── tableColumns (repeatable sections menangani tabel, bukan tableColumns) ── */
  const tableColumns = [];

  /* ── Helper tanda tangan (konsisten dengan template lain) ── */
  function getSignatureDataUrl(value) {
    if (typeof value !== 'string' || value.length > 350000) return '';
    return /^data:image\/png;base64,[A-Za-z0-9+/]+={0,2}$/.test(value) ? value : '';
  }

  return {
    TEMPLATE_ID,
    meta,
    createDefaultData,
    formSections,
    tableColumns,
    createTidakHadir,
    createKendala,
    validateTahunPelajaran,
    getSignatureDataUrl,
  };
})();
