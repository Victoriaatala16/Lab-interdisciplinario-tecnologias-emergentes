#include <WiFi.h>
#include <esp_now.h>
#include <esp_wifi.h>
#include <SPI.h>
#include <Adafruit_GFX.h>
#include <Adafruit_ST7789.h>
#include <TinyGPS++.h>

// Fuentes suaves (vienen incluidas en Adafruit GFX)
#include <Fonts/FreeSans9pt7b.h>
#include <Fonts/FreeSansBold9pt7b.h>
#include <Fonts/FreeSansBold12pt7b.h>
#include <Fonts/FreeSansBold18pt7b.h>
#include <Fonts/FreeSansBold24pt7b.h>

#define CANAL_RADIO 1

uint8_t macBroadcast[] = {0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF};

// --- PINES PANTALLA ST7789 ---
#define TFT_CS    5
#define TFT_DC    21
#define TFT_RST   22
#define TFT_MOSI  18
#define TFT_SCLK  23

// --- PINES GPS Y BOTON ---
#define GPS_RX_PIN 16
#define GPS_TX_PIN 17
#define PIN_BOTON  4

// =====================================================================
// PALETA
// =====================================================================
#define ANCHO 240
#define ALTO  320
#define RGB(r, g, b) (uint16_t)((((r) & 0xF8) << 8) | (((g) & 0xFC) << 3) | ((b) >> 3))

const uint16_t C_FONDO     = RGB(10, 12, 14);
const uint16_t C_SUPERFICIE= RGB(28, 32, 36);
const uint16_t C_PENDIENTE = RGB(44, 48, 54);
const uint16_t C_SUAVE     = RGB(130, 136, 142);
const uint16_t C_TEXTO     = 0xFFFF;
const uint16_t C_VERDE     = RGB(70, 215, 140);
const uint16_t C_AMBAR     = RGB(245, 180, 60);
const uint16_t C_ROJO      = RGB(230, 40, 50);
const uint16_t C_ROJO_OSC  = RGB(90, 14, 20);

const uint16_t C_SOS_FONDO = RGB(190, 20, 30);
const uint16_t C_SOS_CIRC  = RGB(230, 55, 65);
const uint16_t C_SOS_CAJA  = RGB(140, 10, 20);
const uint16_t C_ROSA      = RGB(255, 200, 200);

const uint16_t C_AZUL_FONDO= RGB(14, 28, 56);
const uint16_t C_AZUL_CAJA = RGB(28, 46, 84);
const uint16_t C_VERDE_FONDO = RGB(12, 48, 30);
const uint16_t C_VERDE_CAJA  = RGB(24, 72, 46);

// =====================================================================
// DATOS
// =====================================================================
typedef struct struct_telemetria {
  char id_dispositivo[16];
  float latitud;
  float longitud;
  float altitud;
  int satelites;
  char hora[10];
  bool estado_sos;
  int ultimo_totem;
  char sentido[8];
} struct_telemetria;

typedef struct struct_control {
  char comando[16];
  char parametro[32];
} struct_control;

struct_telemetria paqueteTelemetria;
struct_control paqueteControl;
esp_now_peer_info_t peerInfo;

Adafruit_ST7789 tft = Adafruit_ST7789(TFT_CS, TFT_DC, TFT_MOSI, TFT_SCLK, TFT_RST);
TinyGPSPlus gps;
HardwareSerial gpsSerial(2);

enum EstadoSistema {
  ESTADO_NO_ASIGNADO,
  ESTADO_REPOSO,
  ESTADO_EMERGENCIA_SONANDO,
  ESTADO_EMERGENCIA_EN_CAMINO,
  ESTADO_EMERGENCIA_ATENDIDA,
  ESTADO_APAGADO
};

EstadoSistema estadoActual = ESTADO_REPOSO;
char miID[16] = "VIKI";
bool dispositivoAsignado = true;
int totemsVisitados = 0;
const int TOTAL_TOTEMS = 12;
int ultimoTotemRegistrado = 0;
char sentidoActual[8] = "IDA";
bool cumbreAlcanzada = false;

volatile bool hayComandoNuevo = false;
char cmdRecibido[16] = "";
char paramRecibido[32] = "";

bool botonSostenido = false;
unsigned long tiempoInicioPulsado = 0;
const unsigned long TIEMPO_SOS = 3000;
bool esperarSoltar = false;
unsigned long tiempoSoltado = 0;
int ultimoSegundoSOS = -1;

unsigned long ultimoRefrescoGPS = 0;
unsigned long ultimoEnvioTelemetria = 0;
unsigned long tiempoCartelTotem = 0;
bool mostrandoCartelTotem = false;
unsigned long ultimoPulso = 0;
unsigned long ultimoRefuerzoTFT = 0;
bool pulsoOn = false;

// =====================================================================
// HELPERS DE TEXTO
// =====================================================================

// Fuente suave centrada. yBase = linea base del texto.
void textoFuente(const char* txt, int yBase, const GFXfont* f, uint16_t color) {
  tft.setFont(f);
  tft.setTextSize(1);
  int16_t x1, y1; uint16_t w, h;
  tft.getTextBounds(txt, 0, yBase, &x1, &y1, &w, &h);
  tft.setTextColor(color);
  tft.setCursor((ANCHO - (int)w) / 2 - x1, yBase);
  tft.print(txt);
  tft.setFont(NULL);
}

// Fuente pequena (pixel) centrada. y = borde superior.
void textoChico(const char* txt, int y, uint16_t color) {
  tft.setFont(NULL);
  tft.setTextSize(1);
  tft.setTextColor(color);
  tft.setCursor((ANCHO - (int)strlen(txt) * 6 + 1) / 2, y);
  tft.print(txt);
}

// Linea pequena centrada de ancho fijo con fondo: se actualiza sin parpadeo
void lineaFijaCentrada(int y, const char* txt, uint16_t color, uint16_t fondo) {
  const int N = 36;
  char buf[N + 1];
  int len = strlen(txt); if (len > N) len = N;
  int izq = (N - len) / 2;
  memset(buf, ' ', N); buf[N] = '\0';
  memcpy(buf + izq, txt, len);
  tft.setFont(NULL);
  tft.setTextSize(1);
  tft.setTextColor(color, fondo);
  tft.setCursor((ANCHO - N * 6) / 2, y);
  tft.print(buf);
}

void textoHito(char* buf, size_t n) {
  if (ultimoTotemRegistrado == 0) snprintf(buf, n, "Inicio del sendero");
  else snprintf(buf, n, "Totem %d", ultimoTotemRegistrado);
}

const char* nombreTotem(int n) {
  if (n == 1)  return "Base Caseta";
  if (n == 2)  return "Quebrada Peumo";
  if (n == 12) return "Cumbre Cerro La Cruz";
  return "Sendero Cerro La Cruz";
}

const char* detalleTotem(int n) {
  if (n == 1)  return "Km 0.0  |  810 m";
  if (n == 2)  return "Km 1.4  |  960 m";
  return "";
}

// =====================================================================
// GRAFICOS
// =====================================================================

// Segmento de anillo grueso (angulos en grados, 0 = derecha, sentido horario)
void arcoSegmento(int cx, int cy, int rIn, int rOut, float a0, float a1, uint16_t c) {
  const float paso = 3.0;
  for (float a = a0; a < a1; a += paso) {
    float b = (a + paso > a1) ? a1 : a + paso;
    float ra = a * DEG_TO_RAD, rb = b * DEG_TO_RAD;
    int x0 = cx + roundf(cosf(ra) * rIn),  y0 = cy + roundf(sinf(ra) * rIn);
    int x1 = cx + roundf(cosf(ra) * rOut), y1 = cy + roundf(sinf(ra) * rOut);
    int x2 = cx + roundf(cosf(rb) * rIn),  y2 = cy + roundf(sinf(rb) * rIn);
    int x3 = cx + roundf(cosf(rb) * rOut), y3 = cy + roundf(sinf(rb) * rOut);
    tft.fillTriangle(x0, y0, x1, y1, x3, y3, c);
    tft.fillTriangle(x0, y0, x3, y3, x2, y2, c);
  }
}

// Anillo de progreso: 12 segmentos en 270 grados, abierto abajo
void dibujarAnilloProgreso(int cx, int cy) {
  const float inicio = 135.0, total = 270.0;
  const float seg = total / TOTAL_TOTEMS, gap = 3.0;
  for (int i = 0; i < TOTAL_TOTEMS; i++) {
    float a0 = inicio + i * seg + gap / 2;
    float a1 = inicio + (i + 1) * seg - gap / 2;
    uint16_t c = (i < totemsVisitados) ? C_VERDE : C_PENDIENTE;
    arcoSegmento(cx, cy, 63, 78, a0, a1, c);
  }

  char n[4];
  snprintf(n, sizeof(n), "%d", totemsVisitados);
  textoFuente(n, cy + 14, &FreeSansBold24pt7b, C_TEXTO);
  textoFuente("de 12", cy + 34, &FreeSans9pt7b, C_SUAVE);

  // Pastilla de sentido en la abertura del anillo
  bool bajando = (strcmp(sentidoActual, "VUELTA") == 0);
  tft.fillRoundRect(80, cy + 59, 80, 20, 10, C_SUPERFICIE);
  textoChico(bajando ? "BAJANDO" : "SUBIENDO", cy + 65, C_AMBAR);
}

void dibujarCheck(int cx, int cy, uint16_t color) {
  for (int d = -2; d <= 2; d++) {
    tft.drawLine(cx - 16, cy + d, cx - 4, cy + 12 + d, color);
    tft.drawLine(cx - 4, cy + 12 + d, cx + 18, cy - 12 + d, color);
  }
}

void dibujarBarraEstado() {
  tft.fillRect(0, 0, ANCHO, 26, C_FONDO);
  tft.setFont(NULL);
  tft.setTextSize(1);
  tft.setTextColor(C_SUAVE);
  tft.setCursor(12, 10);
  tft.print("PARQUE MAHUIDA");
  tft.drawFastHLine(0, 26, ANCHO, C_SUPERFICIE);
}

// Indicador GPS de la barra superior (se refresca sin borrar todo)
void dibujarIndicadorGPS() {
  bool fix = gps.location.isValid();
  tft.fillCircle(192, 13, 3, fix ? C_VERDE : C_AMBAR);
  char s[8];
  snprintf(s, sizeof(s), "%2d SAT", (int)gps.satellites.value());
  tft.setFont(NULL);
  tft.setTextSize(1);
  tft.setTextColor(C_SUAVE, C_FONDO);
  tft.setCursor(200, 10);
  tft.print(s);
}

// Pie de reposo: indicacion discreta del SOS
void dibujarPieSOS() {
  tft.fillRect(0, 280, ANCHO, 40, C_FONDO);
  tft.drawFastHLine(0, 282, ANCHO, C_SUPERFICIE);
  const char* t = "Manten el boton 3 s para SOS";
  int w = strlen(t) * 6 + 12;
  int x = (ANCHO - w) / 2;
  tft.fillCircle(x + 3, 301, 3, C_ROJO);
  tft.setFont(NULL);
  tft.setTextSize(1);
  tft.setTextColor(C_SUAVE);
  tft.setCursor(x + 12, 298);
  tft.print(t);
}

// Pie mientras se mantiene el boton: barra roja + cuenta regresiva
void dibujarCuentaSOS(unsigned long dur) {
  if (dur > TIEMPO_SOS) dur = TIEMPO_SOS;
  int ancho = map(dur, 0, TIEMPO_SOS, 0, ANCHO);
  tft.fillRect(0, 280, ancho, 4, C_ROJO);

  int seg = (TIEMPO_SOS - dur + 999) / 1000;
  if (seg < 1) seg = 1;
  if (seg != ultimoSegundoSOS) {
    ultimoSegundoSOS = seg;
    tft.fillRect(0, 284, ANCHO, 36, C_ROJO_OSC);
    char t[16];
    snprintf(t, sizeof(t), "SOS en %d", seg);
    textoFuente(t, 308, &FreeSansBold12pt7b, C_TEXTO);
  }
}

// Caja de datos para pantallas de emergencia
void dibujarCajaDatos(uint16_t fondoCaja, uint16_t colorTexto, bool conCoords) {
  tft.fillRoundRect(16, 234, 208, conCoords ? 50 : 26, 8, fondoCaja);
  char l[40], hito[24];
  textoHito(hito, sizeof(hito));
  snprintf(l, sizeof(l), "%s  |  %s", miID, hito);
  textoChico(l, conCoords ? 244 : 243, colorTexto);
  if (conCoords) {
    snprintf(l, sizeof(l), "%.4f, %.4f", paqueteTelemetria.latitud, paqueteTelemetria.longitud);
    textoChico(l, 258, colorTexto);
    if (gps.location.isValid()) snprintf(l, sizeof(l), "Hora %s", paqueteTelemetria.hora);
    else snprintf(l, sizeof(l), "Hora %s  (sin GPS, aprox.)", paqueteTelemetria.hora);
    textoChico(l, 270, colorTexto);
  }
}

// =====================================================================
// PANTALLAS
// =====================================================================
void dibujarPantallaNoAsignado() {
  tft.fillScreen(C_FONDO);
  dibujarBarraEstado();
  for (int r = 34; r < 37; r++) tft.drawCircle(120, 112, r, C_PENDIENTE);
  textoFuente("A", 112 + 13, &FreeSansBold18pt7b, C_SUAVE);
  textoFuente("PULSERA A", 190, &FreeSansBold18pt7b, C_TEXTO);
  textoFuente("Disponible", 218, &FreeSans9pt7b, C_VERDE);
  textoChico("Acercate a la caseta", 256, C_SUAVE);
  textoChico("para asignar senderista", 270, C_SUAVE);
}

void dibujarPantallaReposo() {
  if (!dispositivoAsignado) {
    dibujarPantallaNoAsignado();
    return;
  }
  tft.fillScreen(C_FONDO);
  dibujarBarraEstado();
  dibujarIndicadorGPS();

  textoFuente(miID, 58, &FreeSansBold12pt7b, C_TEXTO);
  char hito[24], l[40];
  textoHito(hito, sizeof(hito));
  snprintf(l, sizeof(l), "Ultimo hito: %s", hito);
  textoChico(l, 68, C_SUAVE);

  dibujarAnilloProgreso(120, 165);
  dibujarPieSOS();
}

void mostrarCartelPasoTotem(int numTotem) {
  mostrandoCartelTotem = true;
  tiempoCartelTotem = millis();

  tft.fillScreen(C_FONDO);
  textoChico("PASO REGISTRADO", 16, C_VERDE);

  tft.fillCircle(120, 80, 34, C_VERDE);
  dibujarCheck(120, 80, C_FONDO);

  char t[20];
  snprintf(t, sizeof(t), "TOTEM %d", numTotem);
  textoFuente(t, 160, &FreeSansBold18pt7b, C_TEXTO);
  textoFuente(nombreTotem(numTotem), 186, &FreeSans9pt7b, C_TEXTO);
  textoChico(detalleTotem(numTotem), 196, C_SUAVE);

  // 12 puntos de progreso
  for (int i = 0; i < TOTAL_TOTEMS; i++) {
    int x = 27 + i * 17;
    tft.fillCircle(x, 230, 5, (i < totemsVisitados) ? C_VERDE : C_PENDIENTE);
  }

  char msg[24];
  if (numTotem == TOTAL_TOTEMS) snprintf(msg, sizeof(msg), "Cumbre alcanzada");
  else if (strcmp(sentidoActual, "VUELTA") == 0) snprintf(msg, sizeof(msg), numTotem == 1 ? "Fin del sendero" : "Regreso a caseta");
  else snprintf(msg, sizeof(msg), "Proximo: Totem %d", numTotem + 1);
  textoFuente(msg, 274, &FreeSansBold9pt7b, C_AMBAR);
}

void actualizarDatosGPS() {
  if (mostrandoCartelTotem || botonSostenido || estadoActual != ESTADO_REPOSO || !dispositivoAsignado) return;

  dibujarIndicadorGPS();
  char l[40];
  if (gps.location.isValid()) {
    snprintf(l, sizeof(l), "%.5f  %.5f  %.0fm",
             gps.location.lat(), gps.location.lng(), gps.altitude.meters());
    lineaFijaCentrada(258, l, C_SUAVE, C_FONDO);
  } else {
    lineaFijaCentrada(258, "Buscando satelites...", C_AMBAR, C_FONDO);
  }
}

// =====================================================================
// HORA LOCAL CHILE (el GPS entrega hora UTC)
// =====================================================================
// Dia de la semana: 0 = domingo
int diaSemana(int y, int m, int d) {
  static const int t[] = {0, 3, 2, 5, 0, 3, 5, 1, 4, 6, 2, 4};
  if (m < 3) y--;
  return (y + y / 4 - y / 100 + y / 400 + t[m - 1] + d) % 7;
}

int primerDomingo(int y, int m) {
  return 1 + (7 - diaSemana(y, m, 1)) % 7;
}

// Horario de verano Chile continental (UTC-3): desde el 1er domingo de septiembre
// hasta el 1er domingo de abril. El resto del ano UTC-4. Fecha/hora en UTC.
bool horarioVeranoChile(int y, int m, int d, int hUTC) {
  if (m > 4 && m < 9) return false;
  if (m < 4 || m > 9) return true;
  if (m == 4) {
    int dom = primerDomingo(y, 4);
    return (d < dom) || (d == dom && hUTC < 3);
  }
  int dom = primerDomingo(y, 9);
  return (d > dom) || (d == dom && hUTC >= 4);
}

void horaLocalChile(char* buf, size_t n) {
  if (!gps.time.isValid() || !gps.date.isValid() || gps.date.year() < 2020) {
    snprintf(buf, n, "--:--:--");
    return;
  }
  int offset = horarioVeranoChile(gps.date.year(), gps.date.month(), gps.date.day(), gps.time.hour()) ? -3 : -4;
  long seg = gps.time.hour() * 3600L + gps.time.minute() * 60L + gps.time.second() + offset * 3600L;
  seg = ((seg % 86400L) + 86400L) % 86400L;
  snprintf(buf, n, "%02ld:%02ld:%02ld", seg / 3600, (seg / 60) % 60, seg % 60);
}

void prepararYEnviarPaquete() {
  if (estadoActual == ESTADO_APAGADO || !dispositivoAsignado) return;

  strncpy(paqueteTelemetria.id_dispositivo, miID, sizeof(paqueteTelemetria.id_dispositivo));
  paqueteTelemetria.estado_sos = (estadoActual == ESTADO_EMERGENCIA_SONANDO);
  paqueteTelemetria.ultimo_totem = ultimoTotemRegistrado;
  strncpy(paqueteTelemetria.sentido, sentidoActual, sizeof(paqueteTelemetria.sentido));

  if (gps.location.isValid()) {
    paqueteTelemetria.latitud = (float)gps.location.lat();
    paqueteTelemetria.longitud = (float)gps.location.lng();
    paqueteTelemetria.altitud = (float)gps.altitude.meters();
    paqueteTelemetria.satelites = gps.satellites.value();
  } else {
    paqueteTelemetria.latitud = (ultimoTotemRegistrado == 2) ? -33.45100 : -33.45320;
    paqueteTelemetria.longitud = (ultimoTotemRegistrado == 2) ? -70.51900 : -70.52340;
    paqueteTelemetria.altitud = (ultimoTotemRegistrado == 2) ? 960.0 : 810.0;
    paqueteTelemetria.satelites = 0;
  }

  horaLocalChile(paqueteTelemetria.hora, sizeof(paqueteTelemetria.hora));

  esp_now_send(macBroadcast, (uint8_t *)&paqueteTelemetria, sizeof(paqueteTelemetria));
}

void dibujarPantallaEmergenciaRoja() {
  mostrandoCartelTotem = false;
  tft.fillScreen(C_SOS_FONDO);
  tft.fillCircle(120, 105, 48, C_SOS_CIRC);
  textoFuente("SOS", 122, &FreeSansBold24pt7b, C_TEXTO);
  textoFuente("ALERTA ENVIADA", 196, &FreeSansBold12pt7b, C_TEXTO);
  textoFuente("Notificando a la caseta", 218, &FreeSans9pt7b, C_ROSA);
  dibujarCajaDatos(C_SOS_CAJA, C_TEXTO, true);
  textoChico("Pulsa el boton para cancelar", 300, C_ROSA);
}

void dibujarPantallaEnCamino() {
  tft.fillScreen(C_AZUL_FONDO);
  tft.fillCircle(120, 84, 34, C_AMBAR);
  tft.fillRect(113, 66, 14, 36, C_AZUL_FONDO);
  tft.fillRect(102, 77, 36, 14, C_AZUL_FONDO);
  textoFuente("AYUDA", 160, &FreeSansBold18pt7b, C_TEXTO);
  textoFuente("EN CAMINO", 188, &FreeSansBold12pt7b, C_AMBAR);
  textoFuente("Quedate donde estas", 214, &FreeSans9pt7b, C_TEXTO);
  dibujarCajaDatos(C_AZUL_CAJA, C_TEXTO, false);
  textoChico("Pulsa el boton para volver", 300, C_SUAVE);
}

void dibujarPantallaAtendida() {
  tft.fillScreen(C_VERDE_FONDO);
  tft.fillCircle(120, 84, 34, C_VERDE);
  dibujarCheck(120, 84, C_VERDE_FONDO);
  textoFuente("RESCATE", 160, &FreeSansBold18pt7b, C_TEXTO);
  textoFuente("EN CONTACTO", 188, &FreeSansBold12pt7b, C_VERDE);
  textoFuente("Sigue sus indicaciones", 214, &FreeSans9pt7b, C_TEXTO);
  dibujarCajaDatos(C_VERDE_CAJA, C_TEXTO, false);
  textoChico("Pulsa el boton para volver", 300, C_SUAVE);
}

void dibujarPantallaApagada() {
  tft.fillScreen(ST77XX_BLACK);
  textoChico("STANDBY", 150, C_PENDIENTE);
  textoChico("Pulsa el boton para encender", 166, C_PENDIENTE);
}

// Re-envia la configuracion basica al ST7789 (sin borrar lo dibujado).
// Si una caida de voltaje o ruido le "resetea" la config, se corrige sola
// en pocos segundos en vez de quedar apagada o con colores invertidos.
void reforzarPantalla() {
  uint8_t colmod = 0x55;                 // 16 bits por pixel
  tft.sendCommand(ST77XX_SLPOUT);        // salir de sleep
  tft.sendCommand(ST77XX_COLMOD, &colmod, 1);
  tft.setRotation(2);                    // reenvia MADCTL (orientacion y orden RGB)
  tft.invertDisplay(true);               // el ST7789 de Adafruit trabaja invertido
  tft.sendCommand(ST77XX_NORON);
  tft.sendCommand(ST77XX_DISPON);        // pantalla encendida
}

void volverAReposo() {
  esperarSoltar = true;
  estadoActual = ESTADO_REPOSO;
  dibujarPantallaReposo();
  actualizarDatosGPS();
}

// =====================================================================
// BOTON
// =====================================================================
bool leerBoton() {
  bool bajo = (digitalRead(PIN_BOTON) == LOW);
  if (esperarSoltar) {
    if (!bajo) {
      esperarSoltar = false;
      tiempoSoltado = millis();
    }
    return false;
  }
  if (millis() - tiempoSoltado < 150) return false;
  return bajo;
}

// =====================================================================
// RADIO
// =====================================================================
void alRecibirComando(const esp_now_recv_info_t *info, const uint8_t *datos, int len) {
  if (len < sizeof(paqueteControl)) return;
  memcpy(&paqueteControl, datos, sizeof(paqueteControl));
  strncpy(cmdRecibido, paqueteControl.comando, sizeof(cmdRecibido));
  cmdRecibido[sizeof(cmdRecibido) - 1] = '\0';
  strncpy(paramRecibido, paqueteControl.parametro, sizeof(paramRecibido));
  paramRecibido[sizeof(paramRecibido) - 1] = '\0';
  hayComandoNuevo = true;
}

void procesarComandoPendiente() {
  if (!hayComandoNuevo) return;
  hayComandoNuevo = false;

  String cmd = String(cmdRecibido);

  if (cmd == "POWER_OFF") {
    estadoActual = ESTADO_APAGADO;
    mostrandoCartelTotem = false;
    botonSostenido = false;
    dibujarPantallaApagada();
    return;
  }
  else if (cmd == "POWER_ON") {
    estadoActual = ESTADO_REPOSO;
    mostrandoCartelTotem = false;
    tft.init(240, 320);
    tft.setRotation(2);
    dibujarPantallaReposo();
    actualizarDatosGPS();
    return;
  }

  if (estadoActual == ESTADO_APAGADO) return;

  if (cmd == "ACK_EN_CAMINO") {
    estadoActual = ESTADO_EMERGENCIA_EN_CAMINO;
    mostrandoCartelTotem = false;
    dibujarPantallaEnCamino();
  }
  else if (cmd == "ACK_ATENDIDA") {
    estadoActual = ESTADO_EMERGENCIA_ATENDIDA;
    mostrandoCartelTotem = false;
    dibujarPantallaAtendida();
  }
  else if (cmd == "RESET_NORMAL") {
    estadoActual = ESTADO_REPOSO;
    mostrandoCartelTotem = false;
    dibujarPantallaReposo();
    actualizarDatosGPS();
  }
  else if (cmd == "SET_ID") {
    strncpy(miID, paramRecibido, sizeof(miID));
    miID[sizeof(miID) - 1] = '\0';
    dispositivoAsignado = true;
    estadoActual = ESTADO_REPOSO;
    totemsVisitados = 0;
    ultimoTotemRegistrado = 0;
    cumbreAlcanzada = false;
    strcpy(sentidoActual, "IDA");
    mostrandoCartelTotem = false;
    dibujarPantallaReposo();
    actualizarDatosGPS();
  }
  else if (cmd == "UNASSIGN") {
    dispositivoAsignado = false;
    estadoActual = ESTADO_NO_ASIGNADO;
    strcpy(miID, "SIN_ASIGNAR");
    totemsVisitados = 0;
    ultimoTotemRegistrado = 0;
    mostrandoCartelTotem = false;
    dibujarPantallaNoAsignado();
  }
  else if (cmd == "CHECK_IN") {
    if (botonSostenido || estadoActual != ESTADO_REPOSO || !dispositivoAsignado) return;

    int numTotem = atoi(paramRecibido);
    if (numTotem <= 0) numTotem = 1;
    if (numTotem > TOTAL_TOTEMS) numTotem = TOTAL_TOTEMS;

    bool esNuevoHito = (numTotem != ultimoTotemRegistrado);
    ultimoTotemRegistrado = numTotem;

    if (numTotem == 1 && totemsVisitados >= 2) {
      strcpy(sentidoActual, "VUELTA");
    } else if (numTotem == TOTAL_TOTEMS) {
      cumbreAlcanzada = true;
      strcpy(sentidoActual, "VUELTA");
      totemsVisitados = TOTAL_TOTEMS;
    } else if (!cumbreAlcanzada) {
      strcpy(sentidoActual, "IDA");
      if (totemsVisitados < numTotem) totemsVisitados = numTotem;
    }

    if (esNuevoHito) {
      mostrarCartelPasoTotem(numTotem);
    }
  }
}

// =====================================================================
// SETUP / LOOP
// =====================================================================
void setup() {
  Serial.begin(115200);
  pinMode(PIN_BOTON, INPUT_PULLUP);
  delay(600);

  // Diagnostico: por que partio la placa (1 = encendido, 9 = BROWNOUT / caida de voltaje)
  Serial.print("Motivo de reinicio: ");
  Serial.println((int)esp_reset_reason());

  pinMode(TFT_RST, OUTPUT);
  digitalWrite(TFT_RST, HIGH);
  delay(20);
  digitalWrite(TFT_RST, LOW);
  delay(50);
  digitalWrite(TFT_RST, HIGH);
  delay(100);

  tft.init(240, 320);
  tft.setRotation(2);
  dibujarPantallaReposo();
  delay(300);

  gpsSerial.begin(9600, SERIAL_8N1, GPS_RX_PIN, GPS_TX_PIN);
  actualizarDatosGPS();
  delay(300);

  WiFi.persistent(false);
  WiFi.mode(WIFI_STA);
  WiFi.setTxPower(WIFI_POWER_8_5dBm);   // menos pico de consumo al transmitir
  WiFi.disconnect();
  esp_wifi_set_channel(CANAL_RADIO, WIFI_SECOND_CHAN_NONE);

  esp_now_init();
  memset(&peerInfo, 0, sizeof(peerInfo));
  memcpy(peerInfo.peer_addr, macBroadcast, 6);
  peerInfo.channel = CANAL_RADIO;
  peerInfo.encrypt = false;
  esp_now_add_peer(&peerInfo);
  esp_now_register_recv_cb(alRecibirComando);

  Serial.println("PULSERA A ONLINE EN CANAL 1 (12 TOTEMS)");
}

void loop() {
  procesarComandoPendiente();

  while (gpsSerial.available() > 0) {
    gps.encode(gpsSerial.read());
  }

  bool pulsado = leerBoton();

  if (estadoActual != ESTADO_APAGADO && millis() - ultimoRefuerzoTFT > 5000) {
    ultimoRefuerzoTFT = millis();
    reforzarPantalla();
  }

  if (estadoActual == ESTADO_APAGADO) {
    if (pulsado) {
      esperarSoltar = true;
      estadoActual = ESTADO_REPOSO;
      tft.init(240, 320);
      tft.setRotation(2);
      dibujarPantallaReposo();
      actualizarDatosGPS();
    }
    delay(20);
    return;
  }

  if (!dispositivoAsignado) {
    delay(20);
    return;
  }

  if (mostrandoCartelTotem && (millis() - tiempoCartelTotem > 3500)) {
    mostrandoCartelTotem = false;
    dibujarPantallaReposo();
    actualizarDatosGPS();
  }

  if (estadoActual == ESTADO_EMERGENCIA_SONANDO) {
    if (millis() - ultimoEnvioTelemetria > 1500) {
      ultimoEnvioTelemetria = millis();
      prepararYEnviarPaquete();
    }
    // Pulso alrededor del circulo SOS
    if (millis() - ultimoPulso > 500) {
      ultimoPulso = millis();
      pulsoOn = !pulsoOn;
      uint16_t c = pulsoOn ? C_ROSA : C_SOS_FONDO;
      for (int r = 56; r < 60; r++) tft.drawCircle(120, 105, r, c);
    }
    if (pulsado) volverAReposo();
    return;
  }

  if (estadoActual == ESTADO_EMERGENCIA_EN_CAMINO || estadoActual == ESTADO_EMERGENCIA_ATENDIDA) {
    if (millis() - ultimoEnvioTelemetria > 3000) {
      ultimoEnvioTelemetria = millis();
      prepararYEnviarPaquete();
    }
    if (pulsado) volverAReposo();
    return;
  }

  if (millis() - ultimoEnvioTelemetria > 3000) {
    ultimoEnvioTelemetria = millis();
    prepararYEnviarPaquete();
  }

  if (millis() - ultimoRefrescoGPS > 2000) {
    ultimoRefrescoGPS = millis();
    actualizarDatosGPS();
  }

  if (pulsado) {
    if (!botonSostenido) {
      if (mostrandoCartelTotem) {
        mostrandoCartelTotem = false;
        dibujarPantallaReposo();
        actualizarDatosGPS();
      }
      botonSostenido = true;
      tiempoInicioPulsado = millis();
      ultimoSegundoSOS = -1;
      tft.fillRect(0, 280, ANCHO, 4, C_SUPERFICIE);
    }

    unsigned long duracion = millis() - tiempoInicioPulsado;
    dibujarCuentaSOS(duracion);

    if (duracion >= TIEMPO_SOS) {
      botonSostenido = false;
      esperarSoltar = true;
      estadoActual = ESTADO_EMERGENCIA_SONANDO;
      prepararYEnviarPaquete();
      dibujarPantallaEmergenciaRoja();
    }
    delay(20);
  } else if (botonSostenido) {
    botonSostenido = false;
    tiempoSoltado = millis();
    dibujarPieSOS();
  }
}