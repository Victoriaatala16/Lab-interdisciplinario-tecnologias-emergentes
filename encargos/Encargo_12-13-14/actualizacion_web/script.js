/* ================= CONFIGURACIÓN ================= */
const UMBRAL_ATENCION_MIN = 75;             // minutos sin marcar un tótem para pasar a "Atención"

const totemsData = [
  { id: 1,  corto: "T1",  nombre: "Base Caseta",     x: 85,  y: 285, alt: 810,  km: 0.0 },
  { id: 2,  corto: "T2",  nombre: "Qda. Peumo",      x: 155, y: 265, alt: 960,  km: 1.4 },
  { id: 3,  corto: "T3",  nombre: "Bosque Litre",    x: 225, y: 242, alt: 1110, km: 2.2 },
  { id: 4,  corto: "T4",  nombre: "Mirador Quillay", x: 295, y: 218, alt: 1260, km: 3.1 },
  { id: 5,  corto: "T5",  nombre: "Cuesta Boldo",    x: 365, y: 194, alt: 1410, km: 3.9 },
  { id: 6,  corto: "T6",  nombre: "Filo Espino",     x: 435, y: 172, alt: 1560, km: 4.8 },
  { id: 7,  corto: "T7",  nombre: "Paso Cóndor",     x: 505, y: 150, alt: 1700, km: 5.5 },
  { id: 8,  corto: "T8",  nombre: "Portezuelo",      x: 575, y: 128, alt: 1840, km: 6.2 },
  { id: 9,  corto: "T9",  nombre: "Loma Alta",       x: 645, y: 106, alt: 1965, km: 7.1 },
  { id: 10, corto: "T10", nombre: "La Pirca",        x: 715, y: 85,  alt: 2090, km: 7.9 },
  { id: 11, corto: "T11", nombre: "Filo Cumbre",     x: 785, y: 65,  alt: 2195, km: 8.7 },
  { id: 12, corto: "T12", nombre: "Cumbre La Cruz",  x: 865, y: 45,  alt: 2295, km: 9.5 }
];

const ESTADOS = {
  EN_RECORRIDO: { label: "En recorrido", color: "#d4d4d8",   desc: "Ingresó por T1 y todavía no registra salida en caseta." },
  COMPLETO:     { label: "Completo",     color: "var(--sage)",   desc: "Llegó a la cumbre (T12), tiene marca en los 12 tótems y registró salida." },
  RUTA_MEDIA:   { label: "Ruta media",   color: "var(--violet)", desc: "Se devolvió antes de la cumbre y registró salida." },
  INCOMPLETO:   { label: "Incompleto",   color: "var(--orange)",   desc: "Registró salida, pero le falta la marca de al menos un tótem por el que tuvo que pasar." },
  ATENCION:     { label: "Atención",     color: "var(--warn)",   desc: `Sigue en el cerro y no se registró un tótem (le falta una marca o lleva más de ${UMBRAL_ATENCION_MIN} min sin marcar). Revisar si falló el tótem o la pulsera.` },
  SOS:          { label: "SOS",          color: "var(--danger)", desc: "Emergencia: el senderista apretó el botón SOS de la pulsera. Requiere salir a buscarlo." }
};

const FILTROS = [
  { key: "TODOS",        label: "Todos",        fn: p => true },
  { key: "EN_CERRO",     label: "En el cerro",  fn: p => p.salida == null },
  { key: "SALIDAS",      label: "Salidas",      fn: p => p.salida != null },
  { key: "COMPLETO",     label: "Completos",    fn: p => p.estado === "COMPLETO" },
  { key: "RUTA_MEDIA",   label: "Ruta media",   fn: p => p.estado === "RUTA_MEDIA" },
  { key: "INCOMPLETO",   label: "Incompletos",  fn: p => p.estado === "INCOMPLETO" },
  { key: "ATENCION",     label: "Atención",     fn: p => p.estado === "ATENCION" },
  { key: "SOS",          label: "SOS",          fn: p => p.estado === "SOS" }
];

const titulos = { resumen: "Resumen diario", mapa: "Mapa del cerro", senderistas: "Senderistas", caseta: "Pulseras y caseta", reportes: "Reportes" };

/* ================= ESTADO ================= */
let sesion = { usuario: "Rodrigo Valdés", cerro: "Cerro La Cruz", turno: "--:--" };
let modoLogin = "SIM";
let modoDatos = "SIM";
let vistaActual = "resumen";
let filtroActual = "TODOS";
let filtroLog = "TODOS";
let totemSeleccionado = null;
let expandido = null;
let excelCierreDescargado = false;

/* ================= TIEMPO ================= */
// Todas las horas se guardan en segundos desde las 00:00. En simulación el reloj parte a las 15:10 y avanza en tiempo real.
const T0 = Date.now();
const SIM_INICIO = 15 * 3600 + 10 * 60;
const HOY = new Date();

const pad = n => String(n).padStart(2, "0");
const hhmm = s => s == null ? "—" : `${pad(Math.floor(s / 3600) % 24)}:${pad(Math.floor(s / 60) % 60)}`;
const hhmmss = s => s == null ? "—" : `${hhmm(s)}:${pad(Math.floor(s) % 60)}`;
const dur = s => { const m = Math.max(0, Math.round(s / 60)); return `${Math.floor(m / 60)}h ${pad(m % 60)}m`; };
const parseHora = str => { const [h, m, s] = String(str || "").split(":").map(Number); return (h || 0) * 3600 + (m || 0) * 60 + (s || 0); };
const relojReal = () => { const d = new Date(); return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds(); };
const ahoraS = () => modoDatos === "SIM" ? SIM_INICIO + Math.floor((Date.now() - T0) / 1000) : relojReal();
const fechaISO = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fechaLarga = d => d.toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const diasAtras = n => { const d = new Date(HOY); d.setDate(d.getDate() - n); return d; };

const esc = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ================= SIMULACIÓN COHERENTE ================= */
function rng(seed) {
  return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

const NOMBRES = [
  "Carlos Mendoza", "Fernanda Paz", "Matías Rojas", "Camila Soto", "Sebastián Silva", "Valentina Muñoz",
  "Diego Contreras", "Isidora Morales", "Tomás Fuentes", "Javiera Herrera", "Nicolás Castro", "Antonia Vargas",
  "Benjamín Reyes", "Sofía Navarro", "Lucas Torres", "Martina Pino", "Joaquín Ríos", "Florencia Díaz"
];

// Recorrido real del cerro: sube T1→T12 (o hasta el tótem donde se devuelve) y baja marcando de nuevo hasta T1.
// Subida ≈ 20–26 min por tramo, bajada ≈ 12–16 min, pausa en cumbre 15–30 min. "ritmo" escala la velocidad.
function construirRecorrido({ ingreso, ritmo = 1, giro = 12, detenidoEn = null, faltan = [] }, corte, r) {
  const ev = [{ totem: 1, s: ingreso, sentido: "IDA" }];
  let s = ingreso;
  for (let t = 2; t <= giro; t++) {
    s += Math.round((20 + r() * 6) * 60 * ritmo);
    if (s > corte) return { ev, salida: null };
    if (!faltan.includes(t)) ev.push({ totem: t, s, sentido: "IDA" });
    if (detenidoEn === t) return { ev, salida: null };
  }
  s += Math.round((giro === 12 ? 15 + r() * 15 : 4 + r() * 6) * 60);
  for (let t = giro - 1; t >= 1; t--) {
    s += Math.round((12 + r() * 4) * 60 * ritmo);
    if (s > corte) return { ev, salida: null };
    ev.push({ totem: t, s, sentido: "VUELTA" });
  }
  return { ev, salida: s };
}

function crearSenderista(i, nombre, recorrido, r) {
  const id = nombre.split(" ")[0].normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase().slice(0, 8);
  return {
    codigoPulsera: `PULSERA-${pad(i + 1)}`, esFisica: false, asignada: recorrido.salida == null,
    id, nombre,
    rut: `${15 + Math.floor(r() * 7)}.${100 + Math.floor(r() * 899)}.${100 + Math.floor(r() * 899)}-${Math.floor(r() * 9)}`,
    fono: `+56 9 ${5 + Math.floor(r() * 4)}${Math.floor(r() * 900 + 100)} ${Math.floor(r() * 9000 + 1000)}`,
    emergencia: `+56 9 ${5 + Math.floor(r() * 4)}${Math.floor(r() * 900 + 100)} ${Math.floor(r() * 9000 + 1000)}`,
    salud: r() < 0.15 ? "Asma leve" : "Sin antecedentes",
    eventos: recorrido.ev, salida: recorrido.salida, sos: false
  };
}

// Día de hoy: 12 senderistas con casos variados y horas coherentes con el reloj (15:10).
const PERFILES_HOY = [
  { ing: "06:35", ritmo: 0.90 },
  { ing: "06:50", ritmo: 1.00 },
  { ing: "07:05", ritmo: 0.95, faltan: [4] },
  { ing: "07:20", ritmo: 1.20, giro: 7 },
  { ing: "07:40", ritmo: 1.05 },
  { ing: "08:10", ritmo: 1.25, giro: 5 },
  { ing: "08:25", ritmo: 1.05 },
  { ing: "08:55", ritmo: 1.15 },
  { ing: "09:10", ritmo: 1.30, detenidoEn: 9 },
  { ing: "10:15", ritmo: 1.10 },
  { ing: "10:30", ritmo: 1.25 },
  { ing: "10:52", ritmo: 1.35, faltan: [3] }
];

function generarHoy() {
  const r = rng(2026);
  return PERFILES_HOY.map((pf, i) => {
    const ingreso = parseHora(pf.ing) + Math.floor(r() * 8 * 60);
    const plan = construirRecorrido({ ...pf, ingreso }, 86399, r);
    const p = crearSenderista(i, NOMBRES[i], plan, r);
    p.plan = plan;
    return p;
  });
}

// Revela las marcas planificadas que ya ocurrieron según el reloj simulado (la simulación sigue avanzando).
function avanzarSimulacion() {
  const now = ahoraS();
  registrosSimulados.forEach(p => {
    if (!p.plan) return;
    p.eventos = p.plan.ev.filter(e => e.s <= now);
    if (!p.eventos.length) p.eventos = [p.plan.ev[0]];
    p.salida = p.plan.salida != null && p.plan.salida <= now ? p.plan.salida : null;
    p.asignada = p.salida == null;
  });
}

// Días cerrados: todos registran salida.
function generarDiaCerrado(cantidad, seed) {
  const r = rng(seed);
  const lista = Array.from({ length: cantidad }, (_, i) => {
    const ingreso = Math.round((6 * 60 + 20 + r() * 300) * 60);
    const giro = r() < 0.75 ? 12 : 5 + Math.floor(r() * 6);
    const faltan = r() < 0.12 ? [3 + Math.floor(r() * (giro - 3))] : [];
    const rec = construirRecorrido({ ingreso, ritmo: 0.85 + r() * 0.45, giro, faltan }, 86399, r);
    return crearSenderista(i, NOMBRES[(i + seed) % NOMBRES.length], rec, r);
  });
  return lista.sort((a, b) => a.eventos[0].s - b.eventos[0].s);
}

let registrosReales = [];
let registrosSimulados = generarHoy();
const historialDias = {
  D1: { fecha: diasAtras(1), datos: generarDiaCerrado(9, 17) },
  D2: { fecha: diasAtras(2), datos: generarDiaCerrado(14, 31) }
};

/* ================= DERIVACIÓN ================= */
// Calcula todo lo visible a partir de las marcas: así las horas, estados y sumas siempre cuadran.
function derivar(p, nowS = ahoraS()) {
  const ev = p.eventos;
  const ult = ev[ev.length - 1];
  const maxT = Math.max(...ev.map(e => e.totem));
  const cumbre = ev.some(e => e.totem === 12);
  const faltan = [];
  for (let t = 2; t <= maxT; t++) if (!ev.some(e => e.totem === t && e.sentido === "IDA")) faltan.push(t);
  const entrada = ev[0].s;
  const fin = p.salida != null ? p.salida : nowS;
  const sinMarcaMin = p.salida != null ? 0 : Math.max(0, Math.floor((nowS - ult.s) / 60));

  let estado;
  if (p.salida != null) estado = faltan.length ? "INCOMPLETO" : (cumbre ? "COMPLETO" : "RUTA_MEDIA");
  else if (p.sos) estado = "SOS";
  else estado = (sinMarcaMin > UMBRAL_ATENCION_MIN || faltan.length) ? "ATENCION" : "EN_RECORRIDO";

  return { ...p, entrada, ult, totemActual: ult.totem, sentido: ult.sentido, cumbre, faltan, maxT, transcurrido: Math.max(0, fin - entrada), sinMarcaMin, estado };
}

const obtenerFlotaActiva = () => modoDatos === "REAL" ? registrosReales : registrosSimulados;
const flota = () => obtenerFlotaActiva().map(p => derivar(p));

function resumir(lista) {
  const salidas = lista.filter(p => p.salida != null);
  const c = k => lista.filter(p => p.estado === k).length;
  return {
    ingresos: lista.length,
    dentro: lista.length - salidas.length,
    salidas: salidas.length,
    completos: c("COMPLETO"), rutaMedia: c("RUTA_MEDIA"), incompletos: c("INCOMPLETO"),
    atencion: c("ATENCION"), sos: c("SOS"),
    subiendo: lista.filter(p => p.salida == null && p.sentido === "IDA").length,
    bajando: lista.filter(p => p.salida == null && p.sentido === "VUELTA").length,
    cimas: lista.filter(p => p.cumbre).length,
    promedio: (() => { const c = lista.filter(p => p.estado === "COMPLETO"); return c.length ? c.reduce((a, p) => a + p.transcurrido, 0) / c.length : null; })()
  };
}

/* ================= SESIÓN Y NAVEGACIÓN ================= */
function setLoginMode(m) {
  modoLogin = m;
  document.getElementById("optLoginSim").className = "seg-opt" + (m === "SIM" ? " active" : "");
  document.getElementById("optLoginReal").className = "seg-opt" + (m === "REAL" ? " active" : "");
}

function iniciarSesion() {
  const u = document.getElementById("loginUser").value.trim() || "Guardaparque";
  const c = document.getElementById("loginCerro").value;
  modoDatos = modoLogin;
  const t = modoDatos === "SIM" ? "06:00" : hhmm(ahoraS());
  sesion = { usuario: u, cerro: c, turno: t };
  document.getElementById("hudGuardName").innerText = u;
  document.getElementById("hudGuardTurn").innerText = `Turno desde ${t}`;
  document.getElementById("sidebarCerroSelect").value = c;
  document.getElementById("loginScreen").style.display = "none";
  actualizarUIModo();
  renderizarTodo();
}

function toggleMenu(abrir) {
  document.getElementById("sidebar").classList.toggle("open", abrir);
  document.getElementById("sideOverlay").classList.toggle("open", abrir);
}

function abrirVentana(id) {
  toggleMenu(false);
  vistaActual = id;
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById("view-" + id).classList.add("active");
  document.querySelectorAll(".nav-link").forEach(b => b.classList.toggle("active", b.dataset.view === id));
  document.getElementById("pageTitle").innerText = titulos[id] || "Panel";
  renderizarTodo();
}

function alternarModoDatos() {
  modoDatos = modoDatos === "SIM" ? "REAL" : "SIM";
  expandido = null;
  actualizarUIModo();
  renderizarTodo();
}

function actualizarUIModo() {
  const chip = document.getElementById("btnModeChip");
  const txt = document.getElementById("modeChipText");
  if (modoDatos === "REAL") { chip.className = "status-chip online"; txt.innerText = "Hardware real"; }
  else { chip.className = "status-chip sim"; txt.innerText = `Simulación (${registrosSimulados.length})`; }
}

function actualizarReloj() {
  document.getElementById("clockText").innerText = hhmm(ahoraS()) + (modoDatos === "SIM" ? " · sim" : "");
  const f = fechaLarga(HOY); document.getElementById("pageSub").innerText = `${sesion.cerro} · ${f.charAt(0).toUpperCase() + f.slice(1)}`;
}

/* ================= RENDER ================= */
function renderizarTodo() {
  if (modoDatos === "SIM") avanzarSimulacion();
  actualizarReloj();
  renderResumenGeneral();
  renderMapaTopografico();
  if (totemSeleccionado) inspeccionarTotem(totemSeleccionado, true);
  renderTablaSenderistas();
  renderReporteDiario();
}

function estadoTag(p) {
  const e = ESTADOS[p.estado];
  return `<span class="status-tag"><span class="dot" style="background:${e.color};"></span>${e.label}</span>`;
}
const dirPill = s => `<span class="dir-pill ${s === "VUELTA" ? "vuelta" : "ida"}">${s === "VUELTA" ? "↓ VUELTA" : "↑ IDA"}</span>`;

// Diagnóstico de una marca faltante: si otros senderistas marcaron ese tótem después, el tótem funciona → revisar pulsera.
// Si nadie lo ha marcado desde entonces → revisar tótem.
function diagnostico(p, lista) {
  let t, desde, texto;
  if (p.faltan.length) {
    t = p.faltan[0];
    const prev = p.eventos.filter(e => e.totem < t && e.sentido === "IDA").pop() || p.eventos[0];
    desde = prev.s;
    texto = `No marcó ${totemsData[t - 1].corto} ${totemsData[t - 1].nombre} (pasó ${totemsData[t - 2].corto} a las ${hhmm(prev.s)} y siguió)`;
  } else {
    const subiendo = p.sentido === "IDA" && p.totemActual < 12;
    t = subiendo ? p.totemActual + 1 : Math.max(1, (p.totemActual === 12 ? 12 : p.totemActual) - 1);
    desde = p.ult.s;
    texto = `${p.sinMarcaMin} min sin marcar · se esperaba ${totemsData[t - 1].corto} ${totemsData[t - 1].nombre}`;
  }
  const otros = lista.filter(o => o.codigoPulsera !== p.codigoPulsera && o.eventos.some(e => e.totem === t && e.s > desde));
  const tc = totemsData[t - 1].corto;
  const accion = otros.length
    ? `<b>Revisar pulsera ${p.codigoPulsera}</b> · ${tc} sí registró a ${otros.length} senderista${otros.length > 1 ? "s" : ""} después`
    : `<b>Revisar tótem ${tc}</b> · nadie lo ha marcado desde las ${hhmm(desde)}`;
  return { totem: t, causa: otros.length ? "PULSERA" : "TOTEM", texto, accion };
}

function renderResumenGeneral() {
  const lista = flota();
  const s = resumir(lista);

  const set = (id, v) => document.getElementById(id).innerText = v;
  set("kpiDentro", s.dentro); set("kpiSubiendo", s.subiendo); set("kpiBajando", s.bajando);
  set("kpiCimas", s.cimas); set("kpiAtencion", s.atencion); set("kpiSOS", s.sos);
  set("kpiCimasSub", s.cimas ? `Llegadas a T12 hoy · de ${s.ingresos} ingresos` : "Nadie ha llegado a T12 hoy");

  const sosP = lista.find(p => p.estado === "SOS");
  document.getElementById("cardSOS").classList.toggle("on", !!sosP);
  set("kpiSOSSub", sosP ? `${sosP.id} · ${totemsData[sosP.totemActual - 1].corto} ${totemsData[sosP.totemActual - 1].nombre} · ${hhmm(sosP.ult.s)}` : "Sin emergencias activas");
  document.getElementById("cardAtt").classList.toggle("on", s.atencion > 0);
  set("kpiAttSub", s.atencion ? "Posible tótem sin registrar · revisar tótem o pulsera" : "Todos los tótems registrando bien");

  const navD = document.getElementById("navPillDentro"); navD.innerText = s.dentro;
  const navA = document.getElementById("navPillAlertas"); navA.innerText = s.atencion + s.sos; navA.classList.toggle("alert", s.atencion + s.sos > 0);

  // Qué hacer ahora: SOS → Atención → Incompletos
  const orden = { SOS: 0, ATENCION: 1, INCOMPLETO: 2 };
  const casos = lista.filter(p => p.estado in orden).sort((a, b) => orden[a.estado] - orden[b.estado]);
  document.getElementById("resumenAlertCount").innerText = casos.length ? `${casos.length} pendiente${casos.length > 1 ? "s" : ""}` : "";
  document.getElementById("resumenAttentionList").innerHTML = casos.length === 0
    ? `<div class="empty-row">Nada pendiente. Todo en orden.</div>`
    : casos.map(p => {
        const t = totemsData[p.totemActual - 1];
        let cls = "", what, todo;
        if (p.estado === "SOS") {
          cls = "sos";
          what = `Apretó SOS · última marca ${t.corto} ${t.nombre} a las ${hhmm(p.ult.s)}`;
          const sig = p.sentido === "IDA" && p.totemActual < 12 ? p.totemActual + 1 : Math.max(1, p.totemActual - 1);
          todo = `<b>Salir a buscarlo</b> · zona entre ${t.corto} y ${totemsData[sig - 1].corto} (${p.sentido === "IDA" ? "subiendo" : "bajando"})`;
        } else if (p.estado === "ATENCION") {
          const d = diagnostico(p, lista);
          what = d.texto;
          todo = d.accion;
        } else {
          cls = "inc";
          what = `Salió sin marca en ${p.faltan.map(x => "T" + x).join(", ")}`;
          const d = diagnostico(p, lista);
          todo = d.accion;
        }
        return `
          <div class="todo-row ${cls}" onclick="abrirFichaSenderista('${p.codigoPulsera}')">
            <span class="todo-bar" style="background:${ESTADOS[p.estado].color};"></span>
            <div class="todo-main">
              <div><b>${esc(p.id)}</b> <span class="muted">· ${esc(p.nombre)}</span></div>
              <div class="todo-what">${what}</div>
              <div class="todo-do">${todo}</div>
            </div>
            <div>${dirPill(p.sentido)}</div>
          </div>`;
      }).join("");

  // Definiciones
  document.getElementById("defsList").innerHTML = ["SOS", "ATENCION", "INCOMPLETO", "COMPLETO", "RUTA_MEDIA"].map(k =>
    `<div class="def-row"><span class="dot" style="background:${ESTADOS[k].color};"></span><div><b>${ESTADOS[k].label}.</b> <span>${ESTADOS[k].desc}</span></div></div>`
  ).join("");

  renderRegistroDia(lista);
}

function tipoEvento(e) {
  if (e.totem === 1 && e.sentido === "IDA") return "INGRESO";
  if (e.totem === 1 && e.sentido === "VUELTA") return "SALIDA";
  if (e.totem === 12) return "CUMBRE";
  return "PASO";
}

function setFiltroLog(f) {
  filtroLog = f;
  document.querySelectorAll(".chip-f").forEach(b => b.classList.toggle("active", b.dataset.f === f));
  renderRegistroDia(flota());
}

function renderRegistroDia(lista) {
  let evs = [];
  lista.forEach(p => p.eventos.forEach(e => evs.push({ ...e, p, tipo: tipoEvento(e) })));
  const total = evs.length;
  if (filtroLog !== "TODOS") evs = evs.filter(e => e.tipo === filtroLog);
  evs.sort((a, b) => b.s - a.s);
  document.getElementById("logCount").innerText = `${total} marcas registradas hoy · más recientes arriba`;

  const el = document.getElementById("registroDia");
  if (!evs.length) { el.innerHTML = `<div class="empty-row">${lista.length ? "Sin marcas para este filtro" : "Esperando paquetes LoRa desde el Tótem 1..."}</div>`; return; }

  let html = "", horaActual = null;
  evs.forEach(e => {
    const h = Math.floor(e.s / 3600);
    if (h !== horaActual) { horaActual = h; html += `<div class="log-hour">${pad(h)}:00 – ${pad(h)}:59</div>`; }
    const t = totemsData[e.totem - 1];
    const ico = { INGRESO: ["ingreso", "→"], SALIDA: ["salida", "✓"], CUMBRE: ["cumbre", "▲"], PASO: ["paso", "·"] }[e.tipo];
    const texto = {
      INGRESO: `<b>${esc(e.p.id)}</b> ingresó por caseta`,
      SALIDA: `<b>${esc(e.p.id)}</b> registró salida en caseta`,
      CUMBRE: `<b>${esc(e.p.id)}</b> llegó a la cumbre`,
      PASO: `<b>${esc(e.p.id)}</b> pasó por ${t.corto} <span class="muted">· ${t.nombre}</span>`
    }[e.tipo];
    html += `
      <div class="log-row" onclick="abrirFichaSenderista('${e.p.codigoPulsera}')">
        <span class="mono">${hhmmss(e.s)}</span>
        <span class="log-ico ${ico[0]}">${ico[1]}</span>
        <span>${texto}</span>
        ${e.tipo === "PASO" || e.tipo === "CUMBRE" ? dirPill(e.sentido) : `<span class="muted" style="font-size:.72rem;">${t.corto}</span>`}
      </div>`;
  });
  el.innerHTML = html;
}

/* ================= MAPA ================= */
function renderMapaTopografico() {
  const gT = document.getElementById("totemsGroup");
  const gS = document.getElementById("sendersGroup");
  const activos = flota().filter(p => p.salida == null);
  let htmlT = "", htmlS = "";

  totemsData.forEach((t, idx) => {
    const yOff = idx % 2 === 0 ? 17 : 28;
    const isSel = totemSeleccionado === t.id ? "selected" : "";
    htmlT += `
      <line x1="${t.x}" y1="${t.y}" x2="${t.x}" y2="305" stroke="rgba(255,255,255,0.04)" stroke-width="1" />
      <circle cx="${t.x}" cy="${t.y}" r="5.5" class="totem-node ${isSel}" onclick="inspeccionarTotem(${t.id})"></circle>
      <text x="${t.x}" y="${t.y + yOff}" class="totem-label">${t.corto}</text>
      <text x="${t.x}" y="${t.y + yOff + 9}" class="totem-sub">${t.alt}m</text>`;

    // Un círculo por pulsera, con su número asignado; color según estado. Clic → muestra el nombre al lado.
    const prio = p => p.estado === "SOS" ? 0 : p.estado === "ATENCION" ? 1 : p.sentido === "IDA" ? 2 : 3;
    const aqui = activos.filter(p => p.totemActual === t.id).sort((a, b) => prio(a) - prio(b));
    aqui.forEach((p, k) => {
      const c = [["#3f0b0b", "#ef4444"], ["#3a3105", "#facc15"], ["#08291a", "#22c55e"], ["#0b2233", "#38bdf8"]][prio(p)];
      const y = t.y - 22 - k * 25;
      const num = numeroPulsera(p.codigoPulsera);
      const abierto = circuloAbierto === p.codigoPulsera;
      htmlS += `
        <g transform="translate(${t.x}, ${y})" style="cursor:pointer;" onclick="toggleCirculo('${p.codigoPulsera}')">
          <circle r="11" fill="${c[0]}" stroke="${c[1]}" stroke-width="${abierto ? 2.6 : 1.8}"></circle>
          <text y="3.5" fill="#fafafa" font-size="10" font-weight="700" text-anchor="middle">${num}</text>
        </g>`;
      if (abierto) {
        const txt = `${p.nombre} · ${ESTADOS[p.estado].label}`;
        const w = Math.round(txt.length * 6.6 + 18);
        const x0 = t.x > 600 ? -16 - w : 16;
        htmlS += `
          <g transform="translate(${t.x}, ${y})" style="cursor:pointer;" onclick="abrirFichaSenderista('${p.codigoPulsera}')">
            <rect x="${x0}" y="-11" width="${w}" height="22" rx="6" fill="#18181b" stroke="${c[1]}" stroke-width="1"></rect>
            <text x="${x0 + w / 2}" y="4" fill="#fafafa" font-size="11" font-weight="600" text-anchor="middle">${esc(txt)}</text>
          </g>`;
      }
    });
  });
  gT.innerHTML = htmlT;
  gS.innerHTML = htmlS;
  if (!totemSeleccionado) renderAlertasMapa();
}

let circuloAbierto = null;
const numeroPulsera = cod => { const m = String(cod).match(/(\d+|[A-Z])$/); return m ? String(Number(m[1]) || m[1]) : "?"; };
function toggleCirculo(cod) {
  circuloAbierto = circuloAbierto === cod ? null : cod;
  renderMapaTopografico();
}

// Lista de quién necesita revisión o tiene SOS, con dónde está y qué hacer
function renderAlertasMapa() {
  const lista = flota();
  const alertas = lista.filter(p => p.estado === "SOS" || p.estado === "ATENCION").sort((a, b) => (a.estado === "SOS" ? 0 : 1) - (b.estado === "SOS" ? 0 : 1));
  const cards = alertas.map(p => {
    const t = totemsData[p.totemActual - 1];
    const esSOS = p.estado === "SOS";
    const d = esSOS ? null : diagnostico(p, lista);
    return `
      <div class="todo-row ${esSOS ? "sos" : ""}" style="grid-template-columns:4px 1fr;" onclick="abrirFichaSenderista('${p.codigoPulsera}')">
        <span class="todo-bar" style="background:${ESTADOS[p.estado].color};"></span>
        <div class="todo-main">
          <div style="display:flex; justify-content:space-between; gap:8px; align-items:center;">
            <span><b>${esc(p.id)}</b> <span class="muted">· ${esc(p.nombre)}</span></span>
            <span style="font-size:.66rem; font-weight:700; color:${ESTADOS[p.estado].color};">${esSOS ? "SOS" : "REVISIÓN"}</span>
          </div>
          <div class="todo-what">${t.corto} ${t.nombre} · ${t.alt} m · ${hhmm(p.ult.s)} ${dirPill(p.sentido)}</div>
          <div class="todo-what">${esSOS ? "Apretó el botón de emergencia" : d.texto}</div>
          <div class="todo-do">${esSOS ? "<b>Salir a buscarlo</b>" : d.accion}</div>
          <div style="display:flex; gap:6px; margin-top:6px;">
            <button class="btn btn-subtle btn-sm" onclick="event.stopPropagation(); inspeccionarTotem(${p.totemActual})">Ver ${t.corto} en el mapa</button>
            <button class="btn btn-subtle btn-sm" onclick="event.stopPropagation(); abrirFichaSenderista('${p.codigoPulsera}')">Ficha</button>
          </div>
        </div>
      </div>`;
  }).join("");
  document.getElementById("totemInspector").innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:baseline;">
      <b style="color:var(--text); font-size:.92rem;">Alertas en el cerro</b>
      <span style="font-size:.74rem; color:var(--muted);">${alertas.length ? alertas.length + " activa" + (alertas.length > 1 ? "s" : "") : ""}</span>
    </div>
    <div class="clean-list">${cards || `<div class="empty-row">Sin SOS ni revisiones pendientes</div>`}</div>
    <span style="font-size:.74rem; color:var(--subtle);">Haz clic en un tótem para ver quién está ahí y los pasos del día.</span>`;
}

function verAlertasMapa() {
  totemSeleccionado = null;
  renderMapaTopografico();
}

function inspeccionarTotem(num, silencioso = false) {
  totemSeleccionado = num;
  if (!silencioso) renderMapaTopografico();
  const t = totemsData[num - 1];
  const lista = flota();
  const ahora = lista.filter(p => p.salida == null && p.totemActual === num);
  const pasos = [];
  lista.forEach(p => p.eventos.filter(e => e.totem === num).forEach(e => pasos.push({ ...e, p })));
  pasos.sort((a, b) => b.s - a.s);

  const colorSentido = sen => sen === "VUELTA" ? "var(--info)" : "var(--sage)";
  const fila = (p, s, sentido, alerta = false) => `
    <div class="clean-row click" onclick="abrirFichaSenderista('${p.codigoPulsera}')">
      <div style="display:flex; align-items:center; gap:8px; white-space:nowrap;" title="${esc(p.nombre)}"><span class="dot" style="background:${alerta && (p.estado === "SOS" || p.estado === "ATENCION") ? ESTADOS[p.estado].color : colorSentido(sentido)};"></span><b>${esc(p.id)}</b>${p.estado === "SOS" || p.estado === "ATENCION" ? ` <span style="font-size:.64rem; font-weight:700; color:${ESTADOS[p.estado].color};">${p.estado === "SOS" ? "SOS" : "REVISIÓN"}</span>` : ""}</div>
      <div style="display:flex; gap:8px; align-items:center;"><span class="mono">${hhmmss(s)}</span>${dirPill(sentido)}</div>
    </div>`;

  document.getElementById("totemInspector").innerHTML = `
    <div style="display:flex; justify-content:space-between; align-items:baseline;">
      <div>
        <b style="color:var(--text); font-size:.92rem;">${t.corto} · ${t.nombre}</b>
        <div style="font-size:.74rem; color:var(--muted);">${t.alt} msnm · km ${t.km.toFixed(1)}</div>
      </div>
      <span style="font-size:.74rem; color:var(--accent); font-weight:600;">${ahora.length} aquí ahora</span>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">
      <span class="eyebrow">Última marca en este tótem</span>
      <div class="clean-list">${ahora.length ? ahora.map(p => fila(p, p.ult.s, p.sentido, true)).join("") : `<div class="empty-row">Nadie tiene su última marca aquí</div>`}</div>
    </div>
    <div style="display:flex; flex-direction:column; gap:8px;">
      <span class="eyebrow">Pasos registrados hoy (${pasos.length})</span>
      <div class="clean-list" style="max-height:230px; overflow-y:auto;">${pasos.length ? pasos.map(e => fila(e.p, e.s, e.sentido)).join("") : `<div class="empty-row">Sin pasos hoy</div>`}</div>
    </div>
    <div style="display:flex; gap:8px;">
      <button class="btn btn-subtle btn-sm" style="flex:1;" onclick="verAlertasMapa()">← Ver alertas</button>
      <button class="btn btn-subtle btn-sm" style="flex:1;" onclick="simularPasoTotem(${num})">Probar paso en ${t.corto}</button>
    </div>`;
}

/* ================= SENDERISTAS ================= */
function irASenderistasConFiltro(f) {
  filtroActual = f;
  abrirVentana("senderistas");
}

function setFiltroSenderistas(f) {
  filtroActual = f;
  renderTablaSenderistas();
}

function abrirFichaSenderista(cod) {
  filtroActual = "TODOS";
  document.getElementById("searchSenderista").value = "";
  expandido = cod;
  abrirVentana("senderistas");
  const row = document.getElementById("row-" + cod);
  if (row) row.scrollIntoView({ behavior: "smooth", block: "center" });
}

function toggleFila(cod) {
  expandido = expandido === cod ? null : cod;
  renderTablaSenderistas();
}

function renderTablaSenderistas() {
  const q = (document.getElementById("searchSenderista").value || "").toLowerCase();
  const todos = flota();

  document.getElementById("tabsSenderistas").innerHTML = FILTROS.map(f =>
    `<button class="tab-pill ${f.key === filtroActual ? "active" : ""}" onclick="setFiltroSenderistas('${f.key}')">${f.label}<span class="c">${todos.filter(f.fn).length}</span></button>`
  ).join("");

  let lista = todos.filter(FILTROS.find(f => f.key === filtroActual).fn);
  if (q) lista = lista.filter(p => p.id.toLowerCase().includes(q) || p.nombre.toLowerCase().includes(q) || p.codigoPulsera.toLowerCase().includes(q));
  lista.sort((a, b) => a.entrada - b.entrada);

  const tbody = document.getElementById("tbodySenderistas");
  if (!lista.length) { tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--muted); padding:28px;">Sin registros en esta vista</td></tr>`; return; }

  tbody.innerHTML = lista.map(p => {
    const t = totemsData[p.totemActual - 1];
    const abierto = expandido === p.codigoPulsera;
    const flag = p.salida == null && p.faltan.length ? `<span class="flag">sin marca ${p.faltan.map(x => "T" + x).join(",")}</span>` : "";
    return `
      <tr class="row ${abierto ? "open" : ""}" id="row-${p.codigoPulsera}" onclick="toggleFila('${p.codigoPulsera}')">
        <td>
          <div style="display:flex; gap:10px; align-items:flex-start;">
            <span class="chev">▶</span>
            <div><b>${esc(p.id)}</b><div class="td-sub">${esc(p.nombre)} · ${p.codigoPulsera}${p.esFisica ? " · física" : ""}</div></div>
          </div>
        </td>
        <td>
          <span class="time-pair">${hhmm(p.entrada)}<span class="arrow">→</span>${p.salida != null ? hhmm(p.salida) : `<span class="none">—</span>`}</span>
        </td>
        <td>
          <span class="num">${dur(p.transcurrido)}</span>
          <div class="td-sub">${p.salida != null ? "recorrido cerrado" : `<span class="live">● en curso</span>`}</div>
        </td>
        <td>
          ${t.corto} · ${t.nombre} ${flag}
          <div class="td-sub" style="display:flex; gap:6px; align-items:center;"><span class="mono">${hhmm(p.ult.s)}</span>${dirPill(p.sentido)}</div>
        </td>
        <td>${estadoTag(p)}</td>
      </tr>
      ${abierto ? `<tr class="detail-tr"><td colspan="5">${detalleSenderista(p)}</td></tr>` : ""}`;
  }).join("");
}

function detalleSenderista(p) {
  const hora = (t, sentido) => { const e = p.eventos.find(x => x.totem === t && x.sentido === sentido); return e ? hhmm(e.s) : null; };
  const actual = p.salida == null ? p.totemActual : null;
  const th = totemsData.map(t => `<th class="${t.id === actual ? "cur" : ""}" title="${t.nombre} · ${t.alt} m">${t.corto}</th>`).join("");
  const fila = sentido => totemsData.map(t => {
    if (sentido === "VUELTA" && t.id === 12) return `<td class="na"></td>`;
    const h = hora(t.id, sentido);
    if (!h && sentido === "IDA" && p.faltan.includes(t.id)) return `<td class="miss">falta</td>`;
    return `<td class="${h ? "on" : ""} ${t.id === actual ? "cur" : ""}">${h || "·"}</td>`;
  }).join("");
  const cima = hora(12, "IDA");

  return `
    <div class="detail" onclick="event.stopPropagation()">
      <div class="stats-strip">
        <div><span>Entrada</span><b class="mono">${hhmm(p.entrada)}</b></div>
        <div><span>Salida</span><b class="mono">${p.salida != null ? hhmm(p.salida) : "—"}</b></div>
        <div><span>Tiempo transcurrido</span><b>${dur(p.transcurrido)}${p.salida == null ? ` <span class="live">en curso</span>` : ""}</b></div>
        <div><span>Cima</span><b style="color:${cima ? "var(--accent)" : "var(--muted)"};">${cima ? "Sí · " + cima : "No"}</b></div>
      </div>

      <div class="marks-wrap"><table class="marks">
        <thead><tr><th></th>${th}</tr></thead>
        <tbody>
          <tr><th class="lbl ida">↑ Subida</th>${fila("IDA")}</tr>
          <tr><th class="lbl vuelta">↓ Bajada</th>${fila("VUELTA")}</tr>
        </tbody>
      </table></div>

      <div class="personal-grid">
        <div><span>RUT / Pasaporte</span><b>${esc(p.rut)}</b></div>
        <div><span>Teléfono</span><b>${esc(p.fono)}</b></div>
        <div><span>Contacto de emergencia</span><b>${esc(p.emergencia)}</b></div>
        <div><span>Observaciones</span><b>${esc(p.salud)}</b></div>
      </div>

      ${p.estado === "ATENCION" || p.estado === "INCOMPLETO" ? `<div class="diag">${diagnostico(p, flota()).texto}. ${diagnostico(p, flota()).accion}</div>` : ""}
      ${p.estado === "SOS" ? `<div class="diag" style="background:var(--danger-soft);border-color:rgba(239,68,68,0.4);"><b style="color:#f87171;">SOS activo.</b> Última marca ${totemsData[p.totemActual - 1].corto} ${totemsData[p.totemActual - 1].nombre} a las ${hhmm(p.ult.s)}.</div>` : ""}
      ${p.salida == null ? `<div class="detail-actions"><button class="btn btn-accent btn-sm" onclick="registrarSalidaManual('${p.codigoPulsera}')">Registrar salida</button></div>` : ""}
    </div>`;
}

function registrarSalidaManual(cod) {
  const p = obtenerFlotaActiva().find(x => x.codigoPulsera === cod);
  if (!p || p.salida != null) return;
  p.plan = null;
  const ahora = Math.max(ahoraS(), p.eventos[p.eventos.length - 1].s + 60);
  p.eventos.push({ totem: 1, s: ahora, sentido: "VUELTA" });
  p.salida = ahora;
  p.asignada = false;
  p.sos = false;
  if (p.esFisica) enviarComandoDispositivo("UNASSIGN");
  renderizarTodo();
}

/* ================= HARDWARE Y ASIGNACIÓN ================= */
function controlarFisicaDirecto(encender) {
  enviarComandoDispositivo(encender ? "POWER_ON" : "POWER_OFF");
  logTerminal(`[HW] ${encender ? "POWER_ON" : "POWER_OFF"} enviado.`);
}

function asignarDispositivo() {
  const cod = document.getElementById("regPulsera").value;
  const id = document.getElementById("regId").value.trim().toUpperCase();
  const nombre = document.getElementById("regNombre").value.trim();
  if (!id || !nombre) return alert("Ingresa ID y nombre.");
  if (cod === "PULSERA-A" && !wifiActivo && !port) return alert("Conecta primero el gateway LoRa del Tótem 1 (Wi‑Fi o USB) para asignar la pulsera física.");

  const ahora = ahoraS();
  const nuevo = {
    codigoPulsera: cod, esFisica: cod === "PULSERA-A", asignada: true,
    id, nombre,
    rut: document.getElementById("regRut").value.trim(),
    fono: document.getElementById("regFono").value.trim(),
    emergencia: document.getElementById("regEmergencia").value.trim(),
    salud: document.getElementById("regSalud").value.trim(),
    eventos: [{ totem: 1, s: ahora, sentido: "IDA" }], salida: null, sos: false
  };

  if (cod === "PULSERA-A") {
    registrosReales = [nuevo];
    enviarComandoDispositivo("POWER_ON");
    setTimeout(() => enviarComandoDispositivo("SET_ID:" + id), 250);
    logTerminal(`[HW] Pulsera A asignada a ${id}.`);
  } else {
    registrosSimulados = registrosSimulados.filter(x => x.codigoPulsera !== cod);
    registrosSimulados.push(nuevo);
    actualizarUIModo();
  }
  renderizarTodo();
}

function desasignarSeleccionada() {
  const cod = document.getElementById("regPulsera").value;
  const lista = cod === "PULSERA-A" ? registrosReales : registrosSimulados;
  const p = lista.find(x => x.codigoPulsera === cod && x.salida == null);
  if (p) {
    const antes = modoDatos;
    modoDatos = cod === "PULSERA-A" ? "REAL" : "SIM";
    registrarSalidaManual(cod);
    modoDatos = antes;
  } else if (cod === "PULSERA-A") enviarComandoDispositivo("UNASSIGN");
  renderizarTodo();
}

function simularPasoTotem(num) {
  enviarComandoDispositivo("CHECK_IN:" + num);
  const r = registrosReales[0];
  if (r && r.salida == null) {
    const ult = r.eventos[r.eventos.length - 1];
    const yaCumbre = r.eventos.some(e => e.totem === 12);
    const sentido = num !== 12 && (yaCumbre || num < ult.totem || ult.sentido === "VUELTA") ? "VUELTA" : "IDA";
    const s = Math.max(relojReal(), ult.s + 1);
    if (!(ult.totem === num && ult.sentido === sentido)) r.eventos.push({ totem: num, s, sentido });
  } else {
    logTerminal(`[SIM] CHECK_IN:${num} enviado (no hay pulsera física asignada).`);
  }
  renderizarTodo();
}

function simularSOSPrueba() {
  const r = registrosReales.find(x => x.salida == null);
  const p = r || obtenerFlotaActiva().find(x => x.salida == null);
  const d = p ? derivar(p) : null;
  activarBannerSOS(p ? p.codigoPulsera : "PULSERA-A", p ? p.id : "VIKI", d ? d.totemActual : 1, hhmmss(ahoraS()));
}

function activarBannerSOS(cod, id, totem, hora) {
  // Máximo 1 SOS activo en todo el sistema
  [...registrosReales, ...registrosSimulados].forEach(x => x.sos = false);
  const target = obtenerFlotaActiva().find(x => x.codigoPulsera === cod && x.salida == null)
              || registrosReales.find(x => x.salida == null)
              || registrosSimulados.find(x => x.salida == null);
  if (target) { target.sos = true; target.plan = null; }
  document.getElementById("sosBanner").classList.add("active");
  document.getElementById("sosText").innerHTML = `<b>Emergencia SOS:</b> ${esc(cod)} (${esc(id)}) · Tótem ${totem} · ${esc(hora)}`;
  renderizarTodo();
}

function cambiarEstadoSOS(est) {
  if (est === "EN_CAMINO") enviarComandoDispositivo("ACK_EN_CAMINO");
  else if (est === "ATENDIDA") enviarComandoDispositivo("ACK_ATENDIDA");
  else {
    enviarComandoDispositivo("RESET_NORMAL");
    [...registrosReales, ...registrosSimulados].forEach(x => x.sos = false);
    document.getElementById("sosBanner").classList.remove("active");
  }
  renderizarTodo();
}

/* ================= REPORTES Y EXCEL ================= */
function poblarSelectorFechas() {
  const sel = document.getElementById("reportDateSelect");
  const corta = d => d.toLocaleDateString("es-CL", { day: "numeric", month: "short", year: "numeric" });
  const dia = d => d.toLocaleDateString("es-CL", { weekday: "long" });
  sel.innerHTML = `<option value="HOY">Hoy · ${corta(HOY)}</option>` +
    Object.entries(historialDias).map(([k, v], i) =>
      `<option value="${k}">${i === 0 ? "Ayer" : dia(v.fecha).replace(/^./, c => c.toUpperCase())} · ${corta(v.fecha)} (${v.datos.length})</option>`
    ).join("");
}

function datasetReporte(key) {
  if (key === "HOY") return { fecha: HOY, lista: flota() };
  const h = historialDias[key];
  return { fecha: h.fecha, lista: h.datos.map(p => derivar(p, 86399)) };
}

function renderReporteDiario() {
  const { lista } = datasetReporte(document.getElementById("reportDateSelect").value || "HOY");
  const s = resumir(lista);
  const set = (id, v) => document.getElementById(id).innerText = v;
  set("repIngresos", s.ingresos); set("repCimas", s.cimas); set("repCompletos", s.completos);
  set("repRutaMedia", s.rutaMedia); set("repIncompletos", s.incompletos);
  set("repTiempoProm", s.promedio != null ? dur(s.promedio) : "—");

  const franjas = {};
  for (let h = 6; h <= 13; h++) franjas[pad(h) + ":00"] = 0;
  lista.forEach(p => { const k = pad(Math.floor(p.entrada / 3600)) + ":00"; if (franjas[k] !== undefined) franjas[k]++; });
  const maxVal = Math.max(1, ...Object.values(franjas));
  document.getElementById("hourlyChart").innerHTML = Object.entries(franjas).map(([hora, cant]) => `
    <div class="bar-item">
      <b>${cant}</b>
      <div class="bar-rect" style="height:${Math.max(3, Math.round(cant / maxVal * 100))}%; ${cant ? "" : "opacity:.15;"}"></div>
      <span>${hora}</span>
    </div>`).join("");
}

function exportarExcelEstructurado(origen = "REPORTE") {
  const key = origen === "CIERRE" ? "HOY" : document.getElementById("reportDateSelect").value;
  const { fecha, lista } = datasetReporte(key);
  const fechaStr = fechaISO(fecha);
  const limpio = v => String(v ?? "").replace(/[;\n\r]/g, ",");
  const notas = limpio(document.getElementById("cierreNotas").value);

  const colsSub = totemsData.map(t => `${t.corto}_subida`);
  const colsBaj = totemsData.slice(0, 11).reverse().map(t => `${t.corto}_bajada`);
  let csv = "﻿" + [
    "Fecha", "Cerro", "Guardaparque_Turno", "Pulsera", "ID_Pantalla", "Nombre", "RUT", "Telefono", "Contacto_Emergencia", "Observaciones",
    "Hora_Entrada", "Hora_Salida", "Tiempo_Transcurrido", "Tiempo_Min", "Llego_Cima", "Ultimo_Totem", "Sentido", "Hora_Ultimo_Paso",
    ...colsSub, ...colsBaj, "Totems_Sin_Marca", "Estado", "Observaciones_Turno"
  ].join(";") + "\n";

  lista.forEach(p => {
    const sub = totemsData.map(t => { const e = p.eventos.find(x => x.totem === t.id && x.sentido === "IDA"); return e ? hhmmss(e.s) : ""; });
    const baj = totemsData.slice(0, 11).reverse().map(t => { const e = p.eventos.find(x => x.totem === t.id && x.sentido === "VUELTA"); return e ? hhmmss(e.s) : ""; });
    csv += [
      fechaStr, sesion.cerro, sesion.usuario, p.codigoPulsera, p.id, p.nombre, p.rut, p.fono, p.emergencia, p.salud,
      hhmmss(p.entrada), p.salida != null ? hhmmss(p.salida) : "En cerro", dur(p.transcurrido) + (p.salida == null ? " (en curso)" : ""), Math.round(p.transcurrido / 60),
      p.cumbre ? "SI" : "NO", `T${p.totemActual}`, p.sentido, hhmmss(p.ult.s),
      ...sub, ...baj, p.faltan.map(t => "T" + t).join(" "), ESTADOS[p.estado].label, notas
    ].map(limpio).join(";") + "\n";
  });

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `Cierre_CerroLaCruz_${fechaStr}_${sesion.usuario.replace(/\s+/g, "_")}.csv`;
  a.click();
  URL.revokeObjectURL(url);
}

/* ================= CIERRE DE DÍA ================= */
function abrirModalCierreDia() {
  const s = resumir(flota());
  excelCierreDescargado = false;
  document.getElementById("btnConfirmarFinDia").disabled = true;
  document.getElementById("btnDescargarCierre").innerText = "1. Descargar Excel de respaldo";
  document.getElementById("cierreGuardSub").innerText = `${sesion.usuario} · ${sesion.cerro}`;
  document.getElementById("cierreIngresos").innerText = s.ingresos;
  document.getElementById("cierreDevueltas").innerText = s.salidas;
  document.getElementById("cierrePendientes").innerText = s.dentro;
  document.getElementById("cierreAlertaBox").innerHTML = s.dentro > 0
    ? `Quedan <b>${s.dentro} pulsera(s)</b> sin salida registrada. Verifica antes de cerrar o deja nota.`
    : `Todas las pulseras del turno registran devolución en caseta.`;
  document.getElementById("cierreDiaModal").classList.add("open");
}

function cerrarModalCierreDia() { document.getElementById("cierreDiaModal").classList.remove("open"); }

function descargarExcelParaCierre() {
  exportarExcelEstructurado("CIERRE");
  excelCierreDescargado = true;
  document.getElementById("btnDescargarCierre").innerText = "✓ Excel descargado";
  document.getElementById("btnConfirmarFinDia").disabled = false;
}

function ejecutarFinDiaYCerrarSesion() {
  if (!excelCierreDescargado) return;
  if (modoDatos === "REAL") registrosReales = [];
  else registrosSimulados = generarHoy();
  expandido = null;
  document.getElementById("cierreNotas").value = "";
  cerrarModalCierreDia();
  document.getElementById("loginScreen").style.display = "flex";
}

/* ================= LORA: WI‑FI Y USB ================= */
// El Tótem 1 es el gateway LoRa: recibe los paquetes de las pulseras/tótems y los expone por Wi‑Fi (/datos) o por USB serial (una línea JSON por paquete).
// Paquete esperado: { seq, id, hito, sentido: "IDA"|"VUELTA", hora: "HH:MM:SS", alerta: bool, lat, lon, rssi, snr }
let wifiActivo = false;
let wifiInterval = null;
let ultimoSeq = -1;
let port = null;
let paquetes = 0;

function setChipLoRa(estado, texto) {
  const chip = document.getElementById("btnWifiChip");
  chip.className = "status-chip" + (estado ? " " + estado : "");
  document.getElementById("wifiChipText").innerText = texto;
}

function alternarConexionWifi() {
  if (wifiActivo) {
    wifiActivo = false;
    clearInterval(wifiInterval);
    setChipLoRa(port ? "online" : "", port ? "Gateway LoRa · USB" : "Gateway LoRa · desconectado");
    document.getElementById("hwConnStatus").innerText = port ? "USB conectado" : "Desconectado";
    document.getElementById("btnWifiCaseta").innerText = "Conectar Wi‑Fi";
    return;
  }
  wifiActivo = true;
  setChipLoRa("searching", "Gateway LoRa · conectando...");
  document.getElementById("btnWifiCaseta").innerText = "Desconectar Wi‑Fi";
  consultarDatosWifi();
  wifiInterval = setInterval(consultarDatosWifi, 1200);
}

async function consultarDatosWifi() {
  if (!wifiActivo) return;
  try {
    const ctrl = new AbortController();
    setTimeout(() => ctrl.abort(), 1100);
    const res = await fetch(`${TOTEM1_IP}/datos`, { signal: ctrl.signal, cache: "no-store" });
    if (!res.ok) throw new Error();
    const d = await res.json();
    setChipLoRa("online", "Gateway LoRa · Wi‑Fi");
    document.getElementById("hwConnStatus").innerText = "En línea (Wi‑Fi)";
    recibirPaquete(d, "Wi‑Fi");
  } catch (e) {
    setChipLoRa("searching", "Buscando gateway LoRa...");
  }
}

function recibirPaquete(d, via) {
  document.getElementById("loraVia").innerText = via;
  if (d.rssi !== undefined) document.getElementById("loraRssi").innerText = `${d.rssi} dBm`;
  if (d.snr !== undefined) document.getElementById("loraSnr").innerText = `${d.snr} dB`;
  if (d.seq === undefined || d.seq === ultimoSeq || !d.id) return;
  ultimoSeq = d.seq;
  paquetes++;
  document.getElementById("loraSeq").innerText = d.seq;
  document.getElementById("loraPaquetes").innerText = paquetes;
  document.getElementById("loraUltimo").innerText = hhmmss(relojReal());
  procesarTelemetriaReal(d);
}

function procesarTelemetriaReal(d) {
  const s = d.hora ? parseHora(d.hora) : relojReal();
  const hito = Math.min(12, Math.max(1, d.hito || 1));
  const sentido = d.sentido === "VUELTA" ? "VUELTA" : "IDA";

  if (registrosReales.length === 0) {
    registrosReales.push({
      codigoPulsera: "PULSERA-A", esFisica: true, asignada: true,
      id: d.id, nombre: "Senderista activo", rut: "--", fono: "--", emergencia: "--", salud: "--",
      eventos: [{ totem: hito, s, sentido }], salida: null, sos: !!d.alerta
    });
  } else {
    const r = registrosReales[0];
    r.id = d.id;
    const ult = r.eventos[r.eventos.length - 1];
    if (!(ult.totem === hito && ult.sentido === sentido)) r.eventos.push({ totem: hito, s: Math.max(s, ult.s), sentido });
    if (d.alerta) r.sos = true;
  }
  if (d.alerta) activarBannerSOS("PULSERA-A", d.id, hito, hhmmss(s));
  logTerminal(`[RX ${hhmmss(relojReal())}] ID:${d.id} · T${hito} ${sentido} · RSSI ${d.rssi ?? "?"}${d.snr !== undefined ? " · SNR " + d.snr : ""}`);
  renderizarTodo();
}

async function conectarTotemUSB() {
  if (!("serial" in navigator)) return alert("Usa Chrome o Edge para conectar por USB.");
  try {
    port = await navigator.serial.requestPort();
    await port.open({ baudRate: 115200 });
    document.getElementById("hwConnStatus").innerText = "USB conectado";
    if (!wifiActivo) setChipLoRa("online", "Gateway LoRa · USB");
    logTerminal("[USB] Puerto abierto a 115200 baudios.");
    leerSerial();
  } catch (e) {}
}

async function leerSerial() {
  if (!port || !port.readable) return;
  const decoder = new TextDecoderStream();
  port.readable.pipeTo(decoder.writable).catch(() => {});
  const reader = decoder.readable.getReader();
  let buf = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      buf += value;
      let i;
      while ((i = buf.indexOf("\n")) >= 0) {
        const line = buf.slice(0, i).trim();
        buf = buf.slice(i + 1);
        if (!line) continue;
        if (line.startsWith("{")) {
          try { recibirPaquete(JSON.parse(line), "USB"); } catch (e) { logTerminal("[USB] " + line); }
        } else logTerminal("[USB] " + line);
      }
    }
  } catch (e) {
    logTerminal("[USB] Conexión cerrada.");
  }
}

async function enviarComandoDispositivo(cmd) {
  if (wifiActivo) {
    try { await fetch(`${TOTEM1_IP}/cmd?c=${encodeURIComponent(cmd)}`); } catch (e) {}
  }
  if (port && port.writable) {
    try {
      const w = port.writable.getWriter();
      await w.write(new TextEncoder().encode(cmd + "\n"));
      w.releaseLock();
    } catch (e) {}
  }
}

function logTerminal(msg) {
  const box = document.getElementById("terminalLog");
  const div = document.createElement("div");
  div.textContent = msg;
  box.prepend(div);
}

/* ================= ARRANQUE ================= */
poblarSelectorFechas();
renderizarTodo();
// Refresca tiempos transcurridos y estados de "Atención" cada 20 s (mantiene abierta la fila desplegada)
setInterval(() => { if (document.getElementById("loginScreen").style.display === "none") renderizarTodo(); }, 20000);
