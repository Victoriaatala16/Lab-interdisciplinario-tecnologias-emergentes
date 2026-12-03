// Configuración de la conexión con el Tótem 1. Sin contraseñas.
// Ojo: GitHub Pages usa https, así que el navegador bloquea pedir datos a una IP local http://.
// Desde la página publicada, la conexión real es por USB (Web Serial, en Chrome o Edge).
const TOTEM1_IP = "http://192.168.4.1";     // Gateway LoRa (Tótem 1) — endpoints /datos y /cmd
