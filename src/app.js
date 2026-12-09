import { LIST_PROYECTOS } from "./Proyectos.js";

console.log("aaaa")

const modal = document.getElementById("proyectoModal");

if (modal) {
    modal.addEventListener("show.bs.modal", (event) => {
        const id = event.relatedTarget?.getAttribute("data-id");
        const proyecto = LIST_PROYECTOS.find((p) => p.id === id);
        if (!proyecto) return;

        document.getElementById("modalTitulo").textContent = proyecto.titulo;
        document.getElementById("modalDescripcion").textContent = proyecto.descripcion;

        const img = document.getElementById("modalImagen");
        img.src = proyecto.captura;
        img.alt = `Captura de ${proyecto.titulo}`;

        const btnDemo = document.getElementById("modalDemo");
        if (proyecto.demo) {
            btnDemo.href = proyecto.demo;
            btnDemo.classList.remove("d-none");
        } else {
            btnDemo.removeAttribute("href");
            btnDemo.classList.add("d-none");
        }

        const contenedorRepos = document.getElementById("modalRepos");
        contenedorRepos.innerHTML = "";

        const contenedorTech = document.getElementById("modalTecnologias");
        contenedorTech.innerHTML = "";
        (proyecto.tecnologias ?? []).forEach((tech) => {
            const span = document.createElement("span");
            span.className = "tech-tag";
            span.textContent = tech;
            contenedorTech.appendChild(span);
        });

        proyecto.repositorios.forEach((repo) => {
            const a = document.createElement("a");
            a.href = repo.url;
            a.target = "_blank";
            a.rel = "noopener";
            //a.className = "btn btn-outline-dark";
            a.className = "btn btn-gamer-outline";
            a.innerHTML = `<i class="bi bi-github"></i> ${repo.nombre}`;
            contenedorRepos.appendChild(a);
        });
    });
}


const menu = document.getElementById("navbarSupportedContent");

document.querySelectorAll(".navbar .nav-link, .navbar .btn-cv").forEach((link) => {
    link.addEventListener("click", () => {
        if (menu.classList.contains("show")) {
            bootstrap.Collapse.getInstance(menu)?.hide();
        }
    });
});



// Voltear cards con un toque (solo en pantallas táctiles)
if (window.matchMedia("(hover: none)").matches) {
    document.querySelectorAll(".flip-card").forEach((card) => {
        card.addEventListener("click", (e) => {
            if (e.target.closest("button")) return;   // el botón abre el modal
            card.classList.toggle("is-flipped");
        });
    });
}



