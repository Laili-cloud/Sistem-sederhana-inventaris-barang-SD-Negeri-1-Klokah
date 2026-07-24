let nomor = 1;

// Ambil data dari Local Storage
let dataBarang = JSON.parse(localStorage.getItem("dataBarang")) || [];

// Tampilkan data saat halaman dibuka
tampilkanData();

// ================= TAMBAH DATA =================
function tambahBarang() {

    let kode = document.getElementById("kode").value;
    let nama = document.getElementById("nama").value;
    let jumlah = document.getElementById("jumlah").value;
    let kondisi = document.getElementById("kondisi").value;
    let lokasi = document.getElementById("lokasi").value;
    let tanggal = new Date().toLocaleDateString("id-ID");

    if (kode == "" || nama == "" || jumlah == "") {
        alert("Semua data harus diisi!");
        return;
    }

    let cek = dataBarang.find(barang => barang.kode === kode);

    if (cek) {
        alert("Kode barang sudah digunakan!");
        return;
    }

    dataBarang.push({
        kode,
        nama,
        jumlah,
        kondisi,
        lokasi,
        tanggal
    });

    localStorage.setItem("dataBarang", JSON.stringify(dataBarang));

    tampilkanData();

    resetForm();
}

// ================= TAMPILKAN DATA =================
function tampilkanData() {

    let tabel = document.getElementById("dataBarang");

    tabel.innerHTML = "";

    nomor = 1;

    dataBarang.forEach((barang, index) => {

        tabel.innerHTML += `
        <tr>
            <td>${nomor++}</td>
            <td>${barang.kode}</td>
            <td>${barang.nama}</td>
            <td>${barang.jumlah}</td>
            <td>${barang.kondisi}</td>
            <td>${barang.lokasi}</td>
            <td>${barang.tanggal}</td>
            <td>
                <button onclick="editBaris(${index})">Edit</button>
                <button onclick="hapusBaris(${index})">Hapus</button>
            </td>
        </tr>
        `;

    });

    hitungTotal();
}

// ================= HAPUS DATA =================
function hapusBaris(index) {

    if (confirm("Apakah yakin ingin menghapus data?")) {

        dataBarang.splice(index, 1);

        localStorage.setItem("dataBarang", JSON.stringify(dataBarang));

        tampilkanData();
    }

}

// ================= EDIT DATA =================
function editBaris(index) {

    let barang = dataBarang[index];

    let kode = prompt("Edit Kode Barang", barang.kode);
    let nama = prompt("Edit Nama Barang", barang.nama);
    let jumlah = prompt("Edit Jumlah Barang", barang.jumlah);
    let kondisi = prompt("Edit Kondisi Barang", barang.kondisi);
    let lokasi = prompt("Edit Lokasi Barang", barang.lokasi);

    if (kode != null) {

        dataBarang[index] = {
            kode: kode,
            nama: nama,
            jumlah: jumlah,
            kondisi: kondisi,
            lokasi: lokasi,
            tanggal: barang.tanggal
        };

        localStorage.setItem("dataBarang", JSON.stringify(dataBarang));

        tampilkanData();
    }

}

// ================= CARI DATA =================
function cariBarang() {

    let input = document.getElementById("cari").value.toUpperCase();

    let baris = document.getElementById("dataBarang").getElementsByTagName("tr");

    for (let i = 0; i < baris.length; i++) {

        let kode = baris[i].cells[1].innerHTML.toUpperCase();
        let nama = baris[i].cells[2].innerHTML.toUpperCase();

        if (kode.indexOf(input) > -1 || nama.indexOf(input) > -1) {
            baris[i].style.display = "";
        } else {
            baris[i].style.display = "none";
        }

    }

}

// ================= RESET FORM =================
function resetForm() {

    document.getElementById("kode").value = "";
    document.getElementById("nama").value = "";
    document.getElementById("jumlah").value = "";
    document.getElementById("kondisi").selectedIndex = 0;
    document.getElementById("lokasi").selectedIndex = 0;

}

// ================= HITUNG TOTAL =================
function hitungTotal() {

    let total = 0;

    dataBarang.forEach(function(barang) {
        total += parseInt(barang.jumlah);
    });

    document.getElementById("totalBarang").innerHTML = total;

}

// ================= HAPUS SEMUA =================
function hapusSemua() {

    if (confirm("Yakin ingin menghapus semua data?")) {

        dataBarang = [];

        localStorage.removeItem("dataBarang");

        tampilkanData();

    }

}

// ================= CETAK =================
function cetakData() {
    window.print();
}
function login(){
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if(username === "lailirnf" && password === "300705"){
        localStorage.setItem("login", "true");
        alert("Login berhasil");
        window.location.href = "index.html";
    } else {
        alert("Username atau password salah");
    }

    return false;
}
function logout(){
    localStorage.removeItem("login");
    window.location.href = "login.html";
}