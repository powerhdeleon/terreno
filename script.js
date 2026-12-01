// Edita aquí los datos del terreno
const TELEFONO = "523329994215";

const fotos = Array.from({ length: 12 }, (_, i) => `fotos/foto${i + 1}.jpeg`);

document.getElementById("whatsapp").href =
  `https://wa.me/${TELEFONO}?text=${encodeURIComponent("Hola, me interesa el terreno")}`;

document.getElementById("galeria-lista").innerHTML = fotos.map((src, i) =>
  `<div class="foto">${src ? `<img src="${src}" alt="Foto ${i + 1}">` : `Foto ${i + 1}`}</div>`
).join("");

const lightbox = document.getElementById("lightbox");
document.getElementById("galeria-lista").addEventListener("click", e => {
  if (e.target.tagName === "IMG") {
    lightbox.querySelector("img").src = e.target.src;
    lightbox.classList.add("abierto");
  }
});
lightbox.addEventListener("click", () => lightbox.classList.remove("abierto"));
document.getElementById("plano-img").addEventListener("click", e => {
  lightbox.querySelector("img").src = e.target.src;
  lightbox.classList.add("abierto");
});

document.getElementById("year").textContent = new Date().getFullYear();
