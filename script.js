const daftarEntitas = [
  {
    id: "orang tua",
    kategori: "Data Master",
    gambar: "entity-orang-tua.jpg",
    ringkasan: "Identitas orang tua. Satu orang tua dapat memiliki banyak balita.",
    atribut: ["id_orang_tua (PK)", "nama_orang_tua", "nik", "alamat", "no_telpon"],
    dataAwal: []
  },
  {
    id: "balita",
    kategori: "Data Master",
    gambar: "entity-balita.jpg",
    ringkasan: "Data balita yang dimiliki orang tua dan menjalani pemeriksaan.",
    atribut: ["id_balita (PK)", "id_orang_tua (FK)", "nama_balita", "tanggal_lahir", "jenis_kelamin", "alamat"],
    dataAwal: []
  },
  {
    id: "kader",
    kategori: "Data Master",
    gambar: "entity-kader.jpg",
    ringkasan: "Kader yang mencatat pemeriksaan.",
    atribut: ["id_kader (PK)", "nama_kader", "alamat", "no_telpon"],
    dataAwal: [
      [1, "Andi", "Semarang", "081111111111"],
      [2, "Rina", "Semarang", "081122222222"]
    ]
  },
  {
    id: "petugas kesehatan",
    kategori: "Referensi Medis",
    gambar: "entity-petugas.jpg",
    ringkasan: "Tenaga kesehatan yang menangani pemeriksaan.",
    atribut: ["id_petugas (PK)", "nama_petugas", "jenis_petugas", "no_telpon"],
    dataAwal: [
      [1, "Sari", "Bidan", "082111111111"]
    ]
  },
  {
    id: "pemeriksaan",
    kategori: "Transaksi Layanan",
    gambar: "entity-pemeriksaan.svg",
    ringkasan: "Hasil pemeriksaan balita, dicatat kader dan ditangani petugas.",
    atribut: ["id_pemeriksaan (PK)", "id_balita (FK)", "id_kader (FK)", "id_petugas (FK)", "tanggal_pemeriksaan", "berat_badan", "tinggi_badan", "lingkar_kepala", "catatan"],
    dataAwal: []
  },
  {
    id: "petugas imunisasi",
    kategori: "Referensi Medis",
    gambar: "entity-imunisasi.jpg",
    ringkasan: "Daftar imunisasi yang diberikan.",
    atribut: ["id_petugas (PK)", "nama_imunisasi", "keterangan"],
    dataAwal: [
      [1, "BCG", "Mencegah TBC"],
      [2, "Polio", "Mencegah polio"],
      [3, "DPT", "Difteri, pertusis, tetanus"]
    ]
  },
  {
    id: "pemberian imunisasi",
    kategori: "Transaksi Layanan",
    gambar: "entity-pemberian.jpg",
    ringkasan: "Imunisasi yang dicatat dari suatu pemeriksaan.",
    atribut: ["id_pemeriksaan (PK)", "id_petugas (FK)", "tanggal_pemberian", "keterangan"],
    dataAwal: []
  }
];

const pemetaanTabelLama = {
  "orang tua": "orang_tua",
  "petugas kesehatan": "petugas_kesehatan",
  "petugas imunisasi": "petugas_imunisasi",
  "pemberian imunisasi": "pemberian_imunisasi"
};

let db = {};
for (let i = 0; i < daftarEntitas.length; i++) {
  const item = daftarEntitas[i];
  db[item.id] = item.dataAwal.slice();
}

try {
  const dataTersimpan = localStorage.getItem("siposyandu");
  if (dataTersimpan) {
    const dataParse = JSON.parse(dataTersimpan);
    if (dataParse && typeof dataParse === "object") {
      for (let i = 0; i < daftarEntitas.length; i++) {
        const item = daftarEntitas[i];
        const kunciLama = pemetaanTabelLama[item.id];
        const dataBaru = Array.isArray(dataParse[item.id]) ? dataParse[item.id] : null;
        const dataLama = kunciLama && Array.isArray(dataParse[kunciLama]) ? dataParse[kunciLama] : null;

        if (dataBaru && dataBaru.length > 0) {
          db[item.id] = dataBaru;
        } else if (dataLama && dataLama.length > 0) {
          db[item.id] = dataLama;
        } else if (dataBaru) {
          db[item.id] = item.dataAwal.length > 0 ? item.dataAwal.slice() : dataBaru;
        }
      }
      localStorage.setItem("siposyandu", JSON.stringify(db));
    }
  }
} catch (error) {
  console.log("Penyimpanan browser tidak tersedia.");
}

function getKelasKategori(kategori) {
  if (kategori === "Data Master") {
    return "bg-success-soft text-success";
  } else if (kategori === "Referensi Medis") {
    return "bg-info-soft text-info-teal";
  }
  return "bg-warning-soft text-warning-dark";
}

function bersihkanTeks(teks) {
  const div = document.createElement("div");
  div.textContent = String(teks);
  return div.innerHTML;
}

function getTanggalHariIni() {
  const sekarang = new Date();
  const tahun = sekarang.getFullYear();
  const bulan = String(sekarang.getMonth() + 1).padStart(2, "0");
  const tanggal = String(sekarang.getDate()).padStart(2, "0");
  return tahun + "-" + bulan + "-" + tanggal;
}

const inputCari = document.getElementById("searchInput");
const filterKategori = document.getElementById("categoryFilter");
const wadahKartu = document.getElementById("entityCardsContainer");
const statusKosong = document.getElementById("emptyState");

function tampilKartu() {
  const kataKunci = inputCari.value.trim().toLowerCase();
  const kategoriDipilih = filterKategori.value;

  let htmlKartu = "";
  let jumlahTampil = 0;

  for (let i = 0; i < daftarEntitas.length; i++) {
    const item = daftarEntitas[i];
    const cocokKategori = kategoriDipilih === "all" || item.kategori === kategoriDipilih;
    const gabunganTeks = (item.id + " " + item.ringkasan + " " + item.atribut.join(" ")).toLowerCase();
    const cocokKata = gabunganTeks.indexOf(kataKunci) !== -1;

    if (cocokKategori && cocokKata) {
      jumlahTampil = jumlahTampil + 1;

      htmlKartu +=
        '<div class="col-md-6 col-lg-4">' +
          '<div class="card h-100 border-0 shadow-sm entity-card">' +
            '<div class="entity-card-img" style="background-image: url(\'' + item.gambar + '\');" role="img" aria-label="' + item.id + '"></div>' +
            '<div class="card-body d-flex flex-column p-4">' +
              '<h5 class="fw-bold">' + item.id + '</h5>' +
              '<p class="text-muted small">' + item.ringkasan + '</p>' +
              '<div class="d-flex justify-content-end align-items-center mt-auto pt-3 border-top">' +
                '<button type="button" class="btn btn-outline-success btn-sm" onclick="detail(\'' + item.id + '\')">Detail</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>';
    }
  }

  if (jumlahTampil === 0) {
    statusKosong.classList.remove("d-none");
  } else {
    statusKosong.classList.add("d-none");
  }

  wadahKartu.innerHTML = htmlKartu;
}

let modalDetail = null;

function detail(id) {
  let itemDipilih = null;
  for (let i = 0; i < daftarEntitas.length; i++) {
    if (daftarEntitas[i].id === id) {
      itemDipilih = daftarEntitas[i];
      break;
    }
  }

  if (!itemDipilih) {
    return;
  }

  const badgeModal = document.getElementById("modalBadge");
  badgeModal.className = "badge " + getKelasKategori(itemDipilih.kategori) + " mb-2";
  badgeModal.textContent = itemDipilih.kategori;

  document.getElementById("entityModalTitle").textContent = itemDipilih.id;
  document.getElementById("modalDescription").textContent = itemDipilih.ringkasan;

  const daftarKolom = [];
  for (let i = 0; i < itemDipilih.atribut.length; i++) {
    daftarKolom.push(itemDipilih.atribut[i].split(" (")[0]);
  }

  let htmlHeader = "<tr>";
  for (let i = 0; i < daftarKolom.length; i++) {
    htmlHeader += "<th>" + daftarKolom[i] + "</th>";
  }
  htmlHeader += "</tr>";
  document.getElementById("modalSampleHead").innerHTML = htmlHeader;

  const barisData = db[id] || [];
  let htmlIsi = "";

  if (barisData.length === 0) {
    htmlIsi = '<tr><td colspan="' + daftarKolom.length + '">Belum ada data. Isi formulir terlebih dahulu.</td></tr>';
  } else {
    for (let i = 0; i < barisData.length; i++) {
      htmlIsi += "<tr>";
      for (let j = 0; j < barisData[i].length; j++) {
        htmlIsi += "<td>" + bersihkanTeks(barisData[i][j]) + "</td>";
      }
      htmlIsi += "</tr>";
    }
  }

  document.getElementById("modalSampleBody").innerHTML = htmlIsi;

  if (!modalDetail) {
    modalDetail = new bootstrap.Modal(document.getElementById("entityDetailModal"));
  }
  modalDetail.show();
}

const tombolSimulasiModal = document.getElementById("modalSimulateBtn");
tombolSimulasiModal.addEventListener("click", function () {
  if (modalDetail) {
    modalDetail.hide();
  }
  setTimeout(function () {
    document.getElementById("simulasi").scrollIntoView();
  }, 300);
});

const formSimulasi = document.getElementById("simulasiForm");
const hasilSimulasi = document.getElementById("hasilSimulasi");
const hariIni = getTanggalHariIni();

function isiPilihanSelect(elemenSelect, namaTabel, pakaiOpsiKosong) {
  let htmlOpsi = "";
  if (pakaiOpsiKosong) {
    htmlOpsi += '<option value="">Tidak ada</option>';
  }

  const daftarBaris = db[namaTabel] || [];
  for (let i = 0; i < daftarBaris.length; i++) {
    htmlOpsi += '<option value="' + daftarBaris[i][0] + '">' + bersihkanTeks(daftarBaris[i][1]) + "</option>";
  }

  elemenSelect.innerHTML = htmlOpsi;
}

isiPilihanSelect(formSimulasi.id_petugas, "petugas kesehatan", false);
isiPilihanSelect(formSimulasi.id_kader, "kader", false);
isiPilihanSelect(formSimulasi.imunisasi, "petugas imunisasi", true);
formSimulasi.tanggal_lahir.max = hariIni;

formSimulasi.addEventListener("submit", function (event) {
  event.preventDefault();
  formSimulasi.classList.add("was-validated");

  if (!formSimulasi.checkValidity()) {
    return;
  }

  const namaOrtu = formSimulasi.nama_orang_tua.value.trim();
  const nik = formSimulasi.nik.value.trim();
  const noTelpon = formSimulasi.no_telpon.value.trim();
  const alamat = formSimulasi.alamat.value.trim();
  const namaBalita = formSimulasi.nama_balita.value.trim();
  const tanggalLahir = formSimulasi.tanggal_lahir.value;
  const jenisKelamin = formSimulasi.jenis_kelamin.value;
  const beratBadan = formSimulasi.berat_badan.value;
  const tinggiBadan = formSimulasi.tinggi_badan.value;
  const lingkarKepala = formSimulasi.lingkar_kepala.value;
  const idPetugas = Number(formSimulasi.id_petugas.value);
  const idKader = Number(formSimulasi.id_kader.value);
  const catatan = formSimulasi.catatan.value.trim() || "-";
  const idImunisasi = formSimulasi.imunisasi.value;
  const keterangan = formSimulasi.keterangan.value.trim() || "-";

  let dataOrtu = null;
  for (let i = 0; i < db["orang tua"].length; i++) {
    if (db["orang tua"][i][2] === nik) {
      dataOrtu = db["orang tua"][i];
      break;
    }
  }
  if (!dataOrtu) {
    const idOrtuBaru = db["orang tua"].length + 1;
    dataOrtu = [idOrtuBaru, namaOrtu, nik, alamat, noTelpon];
    db["orang tua"].push(dataOrtu);
  }

  let dataBalita = null;
  for (let i = 0; i < db.balita.length; i++) {
    const samaOrtu = db.balita[i][1] === dataOrtu[0];
    const samaNama = db.balita[i][2].toLowerCase() === namaBalita.toLowerCase();
    if (samaOrtu && samaNama) {
      dataBalita = db.balita[i];
      break;
    }
  }
  if (!dataBalita) {
    const idBalitaBaru = db.balita.length + 1;
    dataBalita = [idBalitaBaru, dataOrtu[0], namaBalita, tanggalLahir, jenisKelamin, alamat];
    db.balita.push(dataBalita);
  }

  const idPemeriksaan = db.pemeriksaan.length + 1;
  db.pemeriksaan.push([
    idPemeriksaan,
    dataBalita[0],
    idKader,
    idPetugas,
    hariIni,
    beratBadan,
    tinggiBadan,
    lingkarKepala,
    catatan
  ]);

  if (idImunisasi !== "") {
    db["pemberian imunisasi"].push([idPemeriksaan, Number(idImunisasi), hariIni, keterangan]);
  }

  try {
    localStorage.setItem("siposyandu", JSON.stringify(db));
  } catch (error) {
    console.log("Gagal menyimpan ke localStorage.");
  }

  hasilSimulasi.innerHTML =
    '<h5 class="fw-bold">Data Berhasil Disimpan</h5>' +
    "No. Pemeriksaan: " + idPemeriksaan + "<br>" +
    "Orang tua: " + bersihkanTeks(dataOrtu[1]) + "<br>" +
    "Balita: " + bersihkanTeks(dataBalita[2]) + "<br>" +
    "BB/TB/LK: " + beratBadan + " kg / " + tinggiBadan + " cm / " + lingkarKepala + " cm";
  hasilSimulasi.classList.remove("d-none");

  formSimulasi.reset();
  formSimulasi.classList.remove("was-validated");
});

inputCari.addEventListener("input", tampilKartu);
filterKategori.addEventListener("change", tampilKartu);

window.addEventListener("scroll", function () {
  const semuaBagian = document.querySelectorAll("header[id], section[id]");
  const semuaMenu = document.querySelectorAll(".custom-navbar .nav-link");
  let idAktif = "home";

  for (let i = 0; i < semuaBagian.length; i++) {
    if (window.scrollY >= semuaBagian[i].offsetTop - 120) {
      idAktif = semuaBagian[i].id;
    }
  }

  for (let i = 0; i < semuaMenu.length; i++) {
    if (semuaMenu[i].getAttribute("href") === "#" + idAktif) {
      semuaMenu[i].classList.add("active");
    } else {
      semuaMenu[i].classList.remove("active");
    }
  }
});

tampilKartu();
