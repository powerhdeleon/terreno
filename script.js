// Edita aquí los datos del terreno
const TELEFONO = "523329994215";

const fotos = Array.from({ length: 12 }, (_, i) => `fotos/foto${i + 1}.jpeg`);

document.getElementById("whatsapp").href =
  `https://wa.me/${TELEFONO}?text=${encodeURIComponent("Hola, me interesa el terreno")}`;

document.getElementById("galeria-lista").innerHTML = fotos.map((src, i) =>
  `<div class="foto"><img src="${src}" alt="Foto ${i + 1}" data-i="${i}"></div>`
).join("");

const lightbox = document.getElementById("lightbox");
const lightboxImg = lightbox.querySelector("img");
let actual = -1;

function abrir(src, i) {
  actual = i;
  lightboxImg.src = src;
  lightbox.classList.toggle("sin-flechas", i < 0);
  lightbox.classList.add("abierto");
}

function mover(paso) {
  if (actual < 0) return;
  const i = (actual + paso + fotos.length) % fotos.length;
  abrir(fotos[i], i);
}

document.getElementById("galeria-lista").addEventListener("click", e => {
  if (e.target.tagName === "IMG") abrir(e.target.src, Number(e.target.dataset.i));
});
document.getElementById("plano-img").addEventListener("click", e => abrir(e.target.src, -1));

lightbox.addEventListener("click", e => {
  if (e.target.classList.contains("prev")) mover(-1);
  else if (e.target.classList.contains("next")) mover(1);
  else if (e.target !== lightboxImg) lightbox.classList.remove("abierto");
});

document.addEventListener("keydown", e => {
  if (!lightbox.classList.contains("abierto")) return;
  if (e.key === "ArrowLeft") mover(-1);
  if (e.key === "ArrowRight") mover(1);
  if (e.key === "Escape") lightbox.classList.remove("abierto");
});

document.getElementById("year").textContent = new Date().getFullYear();
