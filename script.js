function scrollToContact() {
    document.getElementById("contact").scrollIntoView({ behavior: 'smooth' });
}

document.getElementById("contact").addEventListener("submit", function(event) {
    event.preventDefault();
    document.getElementById("message").innerText = 
    "Pesan berhasil dikirim. Terima kasih!";
    this.reset();
})