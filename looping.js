// soal no.1
const hariPiket = ["Sabtu", "Ahad", "Senin", "Selasa", "Rabu", "Kamis"];

for (let i = 0; i < hariPiket.length; i++) {
  console.log(`piket hari ke- ${i + 1} :${hariPiket[i]}`);
}

// soal no.2
const tabungan = [5000, 3000, 0, 7000, 2000, 10000];
let totalTabungan = 0;
let daftarTidakMenabung = [];

for (let i = 0; i < tabungan.length; i++) {
  totalTabungan += tabungan[i];
  if (tabungan[i] === 0) {
    daftarTidakMenabung = daftarTidakMenabung + "hari ke-" + (i + 1);
  }
}
let rataRata = totalTabungan / tabungan.length;

console.log("Total tabungan selama 6 hari: Rp" + totalTabungan);
console.log("Rata-rata tabungan per hari: Rp" + rataRata);
console.log("Santri tidak menabung pada: " + daftarTidakMenabung);

// soal no.3

let santriKe = 1;

while (santriKe <= 8) {
  console.log(`santri ke- ${santriKe} santri sedang setoran hafalan`);
  santriKe++;
}

console.log("Kuota setoran hari ini telah penuh");

// Soal no.4

let simulasiInput = ["", "", "Ustadz Ahmad"];
let index = 0;
let namaUstadz;

do {
  namaUstadz = simulasiInput[index];
  index++;

  if (namaUstadz === "") {
    console.log("Input tidak boleh kosong, silakan coba lagi.");
  }
} while (namaUstadz === "");

console.log("Ustadz penanggung jawab piket:", namaUstadz);

// soal no.5

const nilaiTahfidz = [88, -1, 95, 100, 70, -5, 60, 100, 45, 99];

for (let i = 0; i < nilaiTahfidz.length; i++) {
  let nilai = nilaiTahfidz[i];

  if (nilai < 0) {
    console.log(`Data tidak valid dilewati: ${nilai}`);
    continue;
  }

  if (nilai === 100) {
    console.log(
      `Nilai sempurna ditemukan pada data ke-${i + 1}. Pemeriksaan dihentikan.`,
    );
    break;
  }

  console.log(`Nilai ke-${i + 1}: valid`);
}

// soal bonus

const statusPiket = [
  "hadir",
  "izin",
  "hadir",
  "alpa",
  "hadir",
  "sakit",
  "hadir",
];

let jumlahHadir = 0;
let jumlahTidakHadir = 0;

for (let i = 0; i < statusPiket.length; i++) {
  let status = statusPiket[i];

  if (status === "hadir") {
    jumlahHadir++;
    continue;
  }

  jumlahTidakHadir++;
}

let totalHari = statusPiket.length;
let persentaseKehadiran = (jumlahHadir / totalHari) * 100;

console.log("Rekap Akhir Piket Mingguan");
console.log("Jumlah hari hadir:", jumlahHadir);
console.log("Jumlah hari tidak hadir:", jumlahTidakHadir);
console.log("Persentase kehadiran:", persentaseKehadiran.toFixed(2) + "%");
