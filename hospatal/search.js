// Ambil elemen-elemen form dan input
const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const searchButton = document.getElementById("searchButton");

// Daftar halaman tujuan
const pages = {
  "home": "blajarlagi.html",
  "about us": "royalcare2.html",
  "general check-up": "royalcare1.html",
  "pediatrics": "pediatric.html",
  "cardiology": "cardi.html",
  "emergency care": "call.html",
  "pharmacy": "pharmacy.html",
  "contact": "royalkontak.html",
};

// Tambahkan event listener ke tombol Search
searchButton.addEventListener("click", function () {
  // Ambil nilai input pengguna dan ubah ke lowercase untuk pencocokan
  const query = searchInput.value.trim().toLowerCase();

  // Periksa apakah input kosong
  if (query) {
    // Cari halaman yang sesuai dengan query
    const matchedPage = Object.keys(pages).find((key) => key.includes(query));

    if (matchedPage) {
      // Redirect ke halaman yang ditemukan
      window.location.href = pages[matchedPage];
    } else {
      // Jika tidak ditemukan, tampilkan pesan
      alert("Sorry, we couldn't find what you're looking for. Please refine your search.");
    }
  } else {
    // Jika input kosong, tampilkan pesan
    alert("Please enter a search term.");
  }
});
