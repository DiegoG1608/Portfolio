import { LIST_PROYECTOS } from "./Proyectos.js";

const modal = document.getElementById("proyectoModal");

// Muestra u oculta un bloque opcional del modal según tenga texto o no
function mostrarOpcional(idWrap, idTexto, texto) {
    const wrap = document.getElementById(idWrap);
    document.getElementById(idTexto).textContent = texto ?? "";
    wrap.classList.toggle("d-none", !texto);
}

if (modal) {
    modal.addEventListener("show.bs.modal", (event) => {
        const id = event.relatedTarget?.getAttribute("data-id");
        const proyecto = LIST_PROYECTOS.find((p) => p.id === id);
        if (!proyecto) return;

        // Título y descripción
        document.getElementById("modalTitulo").textContent = proyecto.titulo;
        document.getElementById("modalDescripcion").textContent = proyecto.descripcion;

        // Captura
        const img = document.getElementById("modalImagen");
        img.src = proyecto.captura;
        img.alt = `Captura de ${proyecto.titulo}`;

        // Equipo y duración
        const meta = [proyecto.equipo, proyecto.duracion].filter(Boolean).join(" · ");
        const metaEl = document.getElementById("modalEquipo");
        metaEl.textContent = meta;
        metaEl.classList.toggle("d-none", !meta);

        // Lista de aportaciones
        const listaAporte = document.getElementById("modalAporte");
        listaAporte.innerHTML = "";
        (proyecto.aporte ?? []).forEach((punto) => {
            const li = document.createElement("li");
            li.textContent = punto;
            listaAporte.appendChild(li);
        });

        // Resultado y aprendizaje (opcionales)
        mostrarOpcional("modalResultadoWrap", "modalResultado", proyecto.resultado);
        mostrarOpcional("modalAprendizajeWrap", "modalAprendizaje", proyecto.aprendizaje);

        // Tecnologías
        const contenedorTech = document.getElementById("modalTecnologias");
        contenedorTech.innerHTML = "";
        (proyecto.tecnologias ?? []).forEach((tech) => {
            const span = document.createElement("span");
            span.className = "tech-tag";
            span.textContent = tech;
            contenedorTech.appendChild(span);
        });

        // Botón de demo (se oculta si el proyecto no tiene)
        const btnDemo = document.getElementById("modalDemo");
        if (proyecto.demo) {
            btnDemo.href = proyecto.demo;
            btnDemo.classList.remove("d-none");
        } else {
            btnDemo.removeAttribute("href");
            btnDemo.classList.add("d-none");
        }

        // Repositorios
        const contenedorRepos = document.getElementById("modalRepos");
        contenedorRepos.innerHTML = "";
        proyecto.repositorios.forEach((repo) => {
            const a = document.createElement("a");
            a.href = repo.url;
            a.target = "_blank";
            a.rel = "noopener";
            a.className = "btn btn-gamer-outline";
            a.innerHTML = `<i class="bi bi-github"></i> ${repo.nombre}`;
            contenedorRepos.appendChild(a);
        });
    });
}

// Cerrar el menú del navbar en móvil al hacer clic en un enlace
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





// Formulario de contacto
const form = document.getElementById("formContacto");

if (form) {
    const btn = document.getElementById("btnEnviar");
    const estado = document.getElementById("formEstado");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (!form.checkValidity()) {
            estado.textContent = "Completa todos los campos con un correo válido.";
            estado.className = "form-estado error";
            return;
        }

        const textoOriginal = btn.innerHTML;
        btn.disabled = true;
        btn.textContent = "Enviando...";
        estado.textContent = "";

        try {
            const datos = Object.fromEntries(new FormData(form));
            const resp = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: { "Content-Type": "application/json", "Accept": "application/json" },
                body: JSON.stringify(datos)
            });
            const resultado = await resp.json();

            if (resp.ok && resultado.success) {
                estado.textContent = "¡Mensaje enviado! Te responderé pronto.";
                estado.className = "form-estado ok";
                form.reset();
            } else {
                throw new Error(resultado.message || "Error al enviar");
            }
        } catch {
            estado.textContent = "No se pudo enviar. Inténtalo de nuevo o escríbeme directamente por correo.";
            estado.className = "form-estado error";
        } finally {
            btn.disabled = false;
            btn.innerHTML = textoOriginal;
        }
    });
}