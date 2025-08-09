// Cria o banner no topo sem alterar HTML principal
window.addEventListener("DOMContentLoaded", function() {
    const banner = document.createElement("div");
    banner.id = "banner-topo";
    banner.innerHTML = "🔥 Promoção Especial: Curso completo por apenas R$67! 🔥";
    document.body.insertBefore(banner, document.body.firstChild);
});
