#include <WiFi.h>
#include <WebServer.h>
#include <esp_now.h>
#include <esp_wifi.h>

#define PIN_BUZZER_T1 13
#define CANAL_RADIO 1

const char* SSID_CASETA = "CASETA_MAHUIDA";
WebServer server(80);

uint8_t macBroadcast[] = {0xFF, 0xFF, 0xFF, 0xFF, 0xFF, 0xFF};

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

struct_telemetria datosRecibidos;
struct_control datosControl;

unsigned long ultimoCheckInT1 = 0;
volatile bool sonarConfirmacionT1 = false;
String ultimoJsonTelemetria = "{\"estado\":\"ESPERANDO_PULSERA\"}";
unsigned long contadorPaquetes = 0;

void sonarBipTotem1() {
  for (int b = 0; b < 2; b++) {
    for (int i = 0; i < 160; i++) {
      digitalWrite(PIN_BUZZER_T1, HIGH);
      delayMicroseconds(250);
      digitalWrite(PIN_BUZZER_T1, LOW);
      delayMicroseconds(250);
    }
    delay(60);
  }
  digitalWrite(PIN_BUZZER_T1, LOW);
}

void agregarPeer(uint8_t *mac) {
  esp_now_peer_info_t peer;
  memset(&peer, 0, sizeof(peer));
  memcpy(peer.peer_addr, mac, 6);
  peer.channel = CANAL_RADIO;
  peer.encrypt = false;
  esp_now_add_peer(&peer);
}

void despacharComando(const char* cmd, const char* param = "") {
  memset(&datosControl, 0, sizeof(datosControl));
  strncpy(datosControl.comando, cmd, sizeof(datosControl.comando));
  strncpy(datosControl.parametro, param, sizeof(datosControl.parametro));
  esp_now_send(macBroadcast, (uint8_t *)&datosControl, sizeof(datosControl));
}

void ejecutarLineaComando(String linea) {
  linea.trim();
  if (linea.length() == 0) return;

  if (linea.startsWith("SET_ID:")) {
    for (int k = 0; k < 3; k++) { despacharComando("SET_ID", linea.substring(7).c_str()); delay(30); }
  } else if (linea == "UNASSIGN") {
    for (int k = 0; k < 3; k++) { despacharComando("UNASSIGN"); delay(30); }
  } else if (linea == "ACK_EN_CAMINO") {
    for (int k = 0; k < 3; k++) { despacharComando("ACK_EN_CAMINO"); delay(30); }
  } else if (linea == "ACK_ATENDIDA") {
    for (int k = 0; k < 3; k++) { despacharComando("ACK_ATENDIDA"); delay(30); }
  } else if (linea == "RESET_NORMAL") {
    for (int k = 0; k < 3; k++) { despacharComando("RESET_NORMAL"); delay(30); }
  } else if (linea == "POWER_OFF") {
    for (int k = 0; k < 3; k++) { despacharComando("POWER_OFF"); delay(30); }
  } else if (linea == "POWER_ON") {
    for (int k = 0; k < 3; k++) { despacharComando("POWER_ON"); delay(30); }
  } else if (linea.startsWith("CHECK_IN:")) {
    despacharComando("CHECK_IN", linea.substring(9).c_str());
  }
}

void alRecibirESPNow(const esp_now_recv_info_t *info, const uint8_t *datos, int len) {
  if (len < sizeof(datosRecibidos)) return;
  memcpy(&datosRecibidos, datos, sizeof(datosRecibidos));

  int rssiSenal = info->rx_ctrl->rssi;
  int hito = datosRecibidos.ultimo_totem;

  if (hito != 2 && (rssiSenal > -48)) {
    hito = 1;
    if (!datosRecibidos.estado_sos && (millis() - ultimoCheckInT1 > 25000)) {
      ultimoCheckInT1 = millis();
      despacharComando("CHECK_IN", "1");
      sonarConfirmacionT1 = true;
    }
  }

  if (hito <= 0) hito = 1;

  float km = (hito == 2) ? 1.4 : 0.0;
  const char* nombreTotem = (hito == 2) ? "TOTEM-2" : "TOTEM-1";
  contadorPaquetes++;

  char jsonBuffer[380];
  snprintf(jsonBuffer, sizeof(jsonBuffer),
           "{\"seq\":%lu,\"id\":\"%s\",\"alerta\":%s,\"lat\":%.6f,\"lon\":%.6f,\"alt\":%.1f,\"sats\":%d,\"hora\":\"%s\",\"rssi\":%d,\"cerca\":true,\"totem\":\"%s\",\"km\":%.1f,\"sentido\":\"%s\",\"hito\":%d}",
           contadorPaquetes,
           datosRecibidos.id_dispositivo,
           datosRecibidos.estado_sos ? "true" : "false",
           datosRecibidos.latitud,
           datosRecibidos.longitud,
           datosRecibidos.altitud,
           datosRecibidos.satelites,
           datosRecibidos.hora,
           rssiSenal,
           nombreTotem,
           km,
           datosRecibidos.sentido,
           hito);

  ultimoJsonTelemetria = String(jsonBuffer);
  Serial.println(ultimoJsonTelemetria);
}

void enviarCabecerasCORS() {
  server.sendHeader("Access-Control-Allow-Origin", "*");
  server.sendHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  server.sendHeader("Access-Control-Allow-Headers", "Content-Type");
}

void setup() {
  Serial.begin(115200);
  pinMode(PIN_BUZZER_T1, OUTPUT);
  digitalWrite(PIN_BUZZER_T1, LOW);
  delay(500);

  sonarBipTotem1();
  delay(300);

  // Encender Wi-Fi en modo AP + STA nativo en Canal 1
  WiFi.persistent(false);
  WiFi.mode(WIFI_AP_STA);
  WiFi.setSleep(false);
  WiFi.softAP(SSID_CASETA, "", CANAL_RADIO);
  delay(500);

  // Iniciar ESP-NOW
  esp_now_init();
  esp_now_register_recv_cb(alRecibirESPNow);
  agregarPeer(macBroadcast);

  // Endpoints HTTP para la Interfaz de Caseta
  server.on("/", HTTP_GET, []() {
    enviarCabecerasCORS();
    server.send(200, "text/plain", "TOTEM 1 CASETA MAHUIDA OK");
  });

  server.on("/datos", HTTP_GET, []() {
    enviarCabecerasCORS();
    server.send(200, "application/json", ultimoJsonTelemetria);
  });

  server.on("/cmd", HTTP_GET, []() {
    enviarCabecerasCORS();
    if (server.hasArg("c")) {
      String cmd = server.arg("c");
      ejecutarLineaComando(cmd);
      server.send(200, "application/json", "{\"ok\":true,\"cmd\":\"" + cmd + "\"}");
    } else {
      server.send(400, "application/json", "{\"ok\":false}");
    }
  });

  server.onNotFound([]() {
    if (server.method() == HTTP_OPTIONS) {
      enviarCabecerasCORS();
      server.send(204);
    } else {
      enviarCabecerasCORS();
      server.send(404, "text/plain", "Ruta no encontrada");
    }
  });

  server.begin();
  Serial.print("{\"estado\":\"TOTEM_1_WIFI_ONLINE\",\"ip\":\"");
  Serial.print(WiFi.softAPIP());
  Serial.println("\"}");
}

void loop() {
  server.handleClient();

  if (sonarConfirmacionT1) {
    sonarConfirmacionT1 = false;
    sonarBipTotem1();
  }

  if (Serial.available()) {
    String linea = Serial.readStringUntil('\n');
    ejecutarLineaComando(linea);
  }
  delay(2);
}