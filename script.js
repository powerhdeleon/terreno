// Edita aquí los datos del terreno
const TELEFONO = "523329994215";

const lotes = ["Lote 16", "Lote 15"];

const opciones = [
  { nombre: "Terreno completo (lotes 15 y 16)", medida: "193 m² · 12.31 × 16.00 m", precio: "$2,123,000", descripcion: "Los dos lotes juntos en una sola compra.", lotes: [0, 1] },
  { nombre: "Lote 16", medida: "125 m² · 8.00 × 15.70 m", precio: "$1,375,000", descripcion: "El lote más grande.", lotes: [0] },
  { nombre: "Lote 15", medida: "68 m² · 4.30 × 16.00 m", precio: "$748,000", descripcion: "El lote más chico.", lotes: [1] },
];

const fotos = Array.from({ length: 12 }, (_, i) => `fotos/foto${i + 1}.jpeg`);

const plano = document.getElementById("plano");
const lista = document.getElementById("opciones-lista");
const seleccion = document.getElementById("seleccion");
const whatsapp = document.getElementById("whatsapp");

plano.innerHTML = lotes.map(l => `<div class="lote">${l}</div>`).join("");

lista.innerHTML = opciones.map((o, i) => `
  <div class="opcion" data-i="${i}">
    <h3>${o.nombre}</h3>
    <span class="medida">${o.medida}</span>
    <div class="precio">${o.precio}</div>
    <p>${o.descripcion}</p>
  </div>`).join("");

function seleccionar(i) {
  const o = opciones[i];
  document.querySelectorAll(".opcion").forEach((el, j) => el.classList.toggle("activa", j === i));
  document.querySelectorAll(".lote").forEach((el, j) => el.classList.toggle("activo", o.lotes.includes(j)));
  seleccion.textContent = `${o.nombre} (${o.precio})`;
  actualizarWhatsapp(o.nombre);
}

function actualizarWhatsapp(opcion) {
  const msg = opcion ? `Hola, me interesa el terreno: ${opcion}` : "Hola, me interesa el terreno";
  whatsapp.href = `https://wa.me/${TELEFONO}?text=${encodeURIComponent(msg)}`;
}

lista.addEventListener("click", e => {
  const card = e.target.closest(".opcion");
  if (card) seleccionar(Number(card.dataset.i));
});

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

actualizarWhatsapp();
document.getElementById("year").textContent = new Date().getFullYear();
