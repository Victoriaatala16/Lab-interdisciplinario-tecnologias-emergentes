#include <WiFi.h>
#include <esp_now.h>
#include <esp_wifi.h>

#define PIN_BUZZER_T2 D2
#define CANAL_RADIO 1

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

unsigned long ultimoCheckInT2 = 0;
volatile bool sonarConfirmacionT2 = false;

void sonarBipTotem2() {
  for (int b = 0; b < 2; b++) {
    for (int i = 0; i < 160; i++) {
      digitalWrite(PIN_BUZZER_T2, HIGH);
      delayMicroseconds(250);
      digitalWrite(PIN_BUZZER_T2, LOW);
      delayMicroseconds(250);
    }
    delay(60);
  }
  digitalWrite(PIN_BUZZER_T2, LOW);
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

void alRecibirESPNow(const esp_now_recv_info_t *info, const uint8_t *datos, int len) {
  if (len < sizeof(datosRecibidos)) return;
  memcpy(&datosRecibidos, datos, sizeof(datosRecibidos));

  int rssiSenal = info->rx_ctrl->rssi;

  // Detecta la pulsera cuando entra en rango del Tótem 2
  if (rssiSenal > -65) {
    datosRecibidos.ultimo_totem = 2;

    if (!datosRecibidos.estado_sos && (millis() - ultimoCheckInT2 > 15000)) {
      ultimoCheckInT2 = millis();
      despacharComando("CHECK_IN", "2");
      sonarConfirmacionT2 = true;
    }

    // Retransmite el paquete al Tótem 1 (LILYGO)
    esp_now_send(macBroadcast, (uint8_t *)&datosRecibidos, sizeof(datosRecibidos));
  }
}

void setup() {
  Serial.begin(115200);
  pinMode(PIN_BUZZER_T2, OUTPUT);
  digitalWrite(PIN_BUZZER_T2, LOW);
  delay(500);

  WiFi.persistent(false);
  WiFi.mode(WIFI_STA);
  WiFi.disconnect();
  esp_wifi_set_channel(CANAL_RADIO, WIFI_SECOND_CHAN_NONE);

  esp_now_init();
  esp_now_register_recv_cb(alRecibirESPNow);
  agregarPeer(macBroadcast);

  sonarBipTotem2();
  Serial.println("TOTEM 2 (XIAO) ONLINE EN CANAL 1 CON BUZZER");
}

void loop() {
  if (sonarConfirmacionT2) {
    sonarConfirmacionT2 = false;
    sonarBipTotem2();
  }
  delay(10);
}