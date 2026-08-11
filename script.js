// ============================
// DATA KERANJANG
// ============================

let keranjang = [];
let jumlahBarang = 0;
let totalHarga = 0;

// ============================
// FORMAT RUPIAH
// ============================

function formatRupiah(angka) {
    return "Rp " + angka.toLocaleString("id-ID");
}

// ============================
// TAMBAH KE KERANJANG
// ============================

function beli(nama, harga) {

    keranjang.push({
        nama: nama,
        harga: harga
    });

    jumlahBarang++;
    totalHarga += harga;

    document.getElementById("jumlah").innerHTML = jumlahBarang;

    tampilKeranjang();

    alert(nama + " berhasil ditambahkan ke keranjang.");

}

// ============================
// TAMPILKAN KERANJANG
// ============================

function tampilKeranjang() {

    let isi = document.getElementById("isiKeranjang");

    isi.innerHTML = "";

    if (keranjang.length == 0) {

        isi.innerHTML = `
        <tr>
            <td colspan="3">
                Keranjang masih kosong.
            </td>
        </tr>
        `;

    } else {

        keranjang.forEach((item, index) => {

            isi.innerHTML += `
            <tr>

                <td>${item.nama}</td>

                <td>${formatRupiah(item.harga)}</td>

                <td>

                    <button onclick="hapusItem(${index})">

                        Hapus

                    </button>

                </td>

            </tr>
            `;

        });

    }

    document.getElementById("totalHarga").innerHTML =
    formatRupiah(totalHarga);

}

// ============================
// HAPUS SATU BARANG
// ============================

function hapusItem(index) {

    totalHarga -= keranjang[index].harga;

    jumlahBarang--;

    keranjang.splice(index,1);

    document.getElementById("jumlah").innerHTML = jumlahBarang;

    tampilKeranjang();

}

// ============================
// BUKA KERANJANG
// ============================

function bukaKeranjang(){

    document.getElementById("modalKeranjang").style.display = "block";

}

// ============================
// TUTUP KERANJANG
// ============================

function tutupKeranjang(){

    document.getElementById("modalKeranjang").style.display = "none";

}

// ============================
// KOSONGKAN
// ============================

function kosongkanKeranjang(){

    if(keranjang.length==0){

        alert("Keranjang masih kosong.");

        return;

    }

    if(confirm("Kosongkan semua isi keranjang?")){

        keranjang=[];

        jumlahBarang=0;

        totalHarga=0;

        document.getElementById("jumlah").innerHTML=0;

        tampilKeranjang();

    }

}

// ============================
// CHECKOUT
// ============================

function checkout(){

    if(keranjang.length==0){

        alert("Keranjang masih kosong.");

        return;

    }

    alert(
        "Terima kasih telah berbelanja.\n\n" +
        "Jumlah Barang : " + jumlahBarang +
        "\nTotal Belanja : " +
        formatRupiah(totalHarga)
    );

    keranjang=[];

    jumlahBarang=0;

    totalHarga=0;

    document.getElementById("jumlah").innerHTML=0;

    tampilKeranjang();

    tutupKeranjang();

}

// ============================
// PENCARIAN PRODUK
// ============================

function cariProduk(){

    let input =
    document.getElementById("cari").value.toUpperCase();

    let card =
    document.getElementsByClassName("card");

    for(let i=0;i<card.length;i++){

        let judul =
        card[i].getElementsByTagName("h3")[0];

        if(judul.innerHTML.toUpperCase().indexOf(input)>-1){

            card[i].style.display="block";

        }else{

            card[i].style.display="none";

        }

    }

}

// ============================
// TUTUP MODAL SAAT KLIK DI LUAR
// ============================

window.onclick = function(event){

    let modal = document.getElementById("modalKeranjang");

    if(event.target == modal){

        modal.style.display="none";

    }

}

// ============================
// TAMPILKAN DATA AWAL
// ============================

tampilKeranjang();