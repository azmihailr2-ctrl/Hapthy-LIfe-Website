// DATA 10 GAYA HIDUP SEHAT

const healthyTips = [
    {
        emoji: "🥗",
        title: "Mengonsumsi Makanan Sehat",
        description: "Konsumsi makanan bergizi seimbang seperti sayuran, buah-buahan, protein, dan makanan bernutrisi lainnya."
    },
    {
        emoji: "💧",
        title: "Minum Air Putih yang Cukup",
        description: "Biasakan minum air putih secara teratur untuk menjaga tubuh tetap terhidrasi."
    },
    {
        emoji: "🏃",
        title: "Berolahraga Secara Teratur",
        description: "Lakukan aktivitas fisik seperti berjalan kaki, bersepeda, berenang, atau olahraga lainnya."
    },
    {
        emoji: "😴",
        title: "Tidur yang Cukup",
        description: "Jaga jadwal tidur yang teratur dan berikan tubuh waktu istirahat yang cukup setiap malam."
    },
    {
        emoji: "🧘",
        title: "Mengelola Stres",
        description: "Luangkan waktu untuk bersantai, melakukan hobi, dan menjaga kesehatan mental."
    },
    {
        emoji: "🧼",
        title: "Menjaga Kebersihan Diri",
        description: "Biasakan mencuci tangan, menyikat gigi, mandi, dan menjaga kebersihan tubuh setiap hari."
    },
    {
        emoji: "🌞",
        title: "Mendapatkan Sinar Matahari",
        description: "Luangkan waktu di luar ruangan pada waktu yang aman untuk mendapatkan udara segar dan sinar matahari."
    },
    {
        emoji: "📵",
        title: "Membatasi Penggunaan Gadget",
        description: "Kurangi waktu penggunaan ponsel dan perangkat elektronik serta berikan mata waktu untuk beristirahat."
    },
    {
        emoji: "🚭",
        title: "Menghindari Zat Berbahaya",
        description: "Hindari rokok, vape, alkohol, dan zat berbahaya lainnya demi menjaga kesehatan tubuh."
    },
    {
        emoji: "❤️",
        title: "Menjaga Hubungan Sosial",
        description: "Luangkan waktu bersama keluarga dan teman serta bangun hubungan yang positif dan saling mendukung."
    }
];


// MENAMPILKAN KARTU TIPS

const tipsGrid = document.getElementById("tipsGrid");

healthyTips.forEach((tip, index) => {

    const card = document.createElement("article");
    card.className = "tip-card";

    const number = document.createElement("div");
    number.className = "tip-number";
    number.textContent = String(index + 1).padStart(2, "0");

    const emoji = document.createElement("div");
    emoji.className = "emoji";
    emoji.textContent = tip.emoji;

    const title = document.createElement("h3");
    title.textContent = tip.title;

    const description = document.createElement("p");
    description.textContent = tip.description;

    card.append(number, emoji, title, description);

    tipsGrid.appendChild(card);

});


// MENU NAVIGASI HP

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    menuBtn.setAttribute("aria-expanded", String(isOpen));

});


// MENUTUP MENU SETELAH DIKLIK

navLinks.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

    });

});


// MENAMPILKAN TAHUN OTOMATIS

document.getElementById("year").textContent =
    new Date().getFullYear();


// TOMBOL KEMBALI KE ATAS

const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    backToTop.classList.toggle("show", window.scrollY > 300);

});

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});