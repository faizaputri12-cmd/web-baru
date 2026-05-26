/**
 * Fungsi Accordion (Buka-Tutup Informasi)
 * Digunakan pada profil.html dan potensi.html
 */
function toggleAccordion(button) {
    button.classList.toggle('active'); // menghapus kelas/ mengubah kelas bernama active pada tombol klik
    const panel = button.nextElementSibling;// mencari element tepat di bawah tombol
    
    if (panel.style.maxHeight) { // jika panel terbuka maka atur kembali tingginya menjadi null
        panel.style.maxHeight = null;
    } else {
        panel.style.maxHeight = panel.scrollHeight + "px"; //jika panel tertutup hitung asli konten di dalamnya lalu atur tinggi menjadi satuan piksel
    }
}

/**
 * Fungsi Notifikasi Unduhan (Hanya untuk Flyer)
 * Terpanggil secara khusus pada tombol flyer di unduh.html
 */
function downloadflyerevent() {
    alert("Flyer event berhasil diunduh! Silakan cek folder Download di File Explorer."); // alert perintah bawaan browser untuk memberi dialog berisi peringatan
}
function downloadflyerpotensi() {
    alert("Flyer potensi berhasil diunduh! Silakan cek folder Download di File Explorer.");
}
function downloadsurat() {
    alert("surat pengumuman berhasil diunduh! Silakan cek folder Download di File Explorer.");
}

/**
 * ========================================================================
 * KETERANGAN TAMBAHAN JAVASCRIPT NAVBAR MOBILE:
 * Mengaktifkan aksi klik tombol hamburger untuk membuka menu drop-down di HP.
 * ========================================================================
 */
document.addEventListener("DOMContentLoaded", function () { // membaca dan memuat seluruh struktur html sebelum menjalankan js
    const menuToggle = document.querySelector(".menu-toggle"); // menu toggle untuk membuat bombol garis 3
    const navMenu = document.getElementById("nav-menu");

    if (menuToggle && navMenu) { //kode akan berjalan jika kedua element memang di temukan
        menuToggle.addEventListener("click", function () {
            // Menambah atau menghapus class 'active' saat tombol di-klik
            menuToggle.classList.toggle("active");
            navMenu.classList.toggle("active");
        });
    }
});