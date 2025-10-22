const API = "/api/tasks"; // Nginx redirige a backend
const $lista = document.getElementById("lista");
const $titulo = document.getElementById("titulo");
const $descripcion = document.getElementById("descripcion");
const $estado = document.getElementById("estado");
const $btnCrear = document.getElementById("btnCrear");
const $status = document.getElementById("status");

function setStatus(msg) {
  $status.textContent = msg || "";
  if (msg) setTimeout(() => ($status.textContent = ""), 1500);
}

async function fetchJSON(url, options) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  if (!res.ok) {
    const text = await res.text().catch(() => "");
    throw new Error(`Error ${res.status}: ${text || res.statusText}`);
  }
  return res.status === 204 ? null : res.json();
}

function taskCard(t) {
  const li = document.createElement("li");
  li.className = "card";
  li.innerHTML = `
    <header>
      <strong>${t.titulo}</strong>
      <span class="badge">${t.estado}</span>
    </header>
    <div>${t.descripcion || ""}</div>
    <div class="row">
      <input data-edit="titulo" value="${t.titulo}">
      <input data-edit="descripcion" value="${t.descripcion || ""}">
      <select data-edit="estado">
        <option ${t.estado === "pendiente" ? "selected" : ""}>pendiente</option>
        <option ${t.estado === "completada" ? "selected" : ""}>completada</option>
      </select>
      <button data-action="update">Actualizar</button>
      <button data-action="delete" class="danger">Eliminar</button>
    </div>
  `;

  li.querySelector('[data-action="update"]').addEventListener("click", async () => {
    const data = {
      titulo: li.querySelector('[data-edit="titulo"]').value.trim(),
      descripcion: li.querySelector('[data-edit="descripcion"]').value.trim(),
      estado: li.querySelector('[data-edit="estado"]').value
    };
    try {
      await fetchJSON(`${API}/${t._id}`, { method: "PUT", body: JSON.stringify(data) });
      setStatus("Actualizado");
      await loadTasks();
    } catch (e) { alert(e.message); }
  });

  li.querySelector('[data-action="delete"]').addEventListener("click", async () => {
    if (!confirm("¿Eliminar tarea?")) return;
    try {
      await fetchJSON(`${API}/${t._id}`, { method: "DELETE" });
      setStatus("Eliminado");
      await loadTasks();
    } catch (e) { alert(e.message); }
  });

  return li;
}

async function loadTasks() {
  try {
    const data = await fetchJSON(API);
    $lista.innerHTML = "";
    data.forEach(t => $lista.appendChild(taskCard(t)));
  } catch (e) { alert(e.message); }
}

$btnCrear.addEventListener("click", async () => {
  const data = {
    titulo: $titulo.value.trim(),
    descripcion: $descripcion.value.trim(),
    estado: $estado.value
  };
  if (!data.titulo) { alert("El título es obligatorio"); return; }
  try {
    await fetchJSON(API, { method: "POST", body: JSON.stringify(data) });
    $titulo.value = ""; $descripcion.value = ""; $estado.value = "pendiente";
    setStatus("Creado");
    await loadTasks();
  } catch (e) { alert(e.message); }
});

loadTasks();
