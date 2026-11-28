# Domofon Button H2

Батарейная Zigbee-кнопка домофона с пассивным бузером (мелодии RTTTL) и обновлением прошивки по Bluetooth на плате **ESP32-H2 Super Mini** (ESPHome).

Сделана на той же платформе и базе, что и [Aleck59/smart_osmos](https://github.com/Aleck59/smart_osmos):
- **ESP32-H2 Super Mini** (`esp-idf`, `4MB` Flash);
- **Zigbee End Device** ([Aleck59/zigbee_esphome](https://github.com/Aleck59/zigbee_esphome)) в обычной работе;
- **BLE OTA** (`esphome/components/esp32_ble_ota`) + веб-прошивальщик [`web/index.html`](web/index.html), причём Bluetooth включается **только по удержанию кнопки** и не расходует батарею в штатном режиме.

## Состав проекта

```
esphome/
  domofon-h2.yaml               ← основной конфиг (все пины, мелодии и таймауты в substitutions)
  partitions.csv                ← OTA-разделы (app0/app1) + разделы Zigbee (zb_storage/zb_fct)
  components/esp32_ble_ota/     ← компонент BLE OTA из smart_osmos (MIT)
web/index.html                  ← прошивка по Web Bluetooth прямо из Chrome/Edge
z2m/domofon_h2.js               ← внешний конвертер для Zigbee2MQTT
docs/WIRING.md                  ← схема подключения кнопки, бузера и Li-Ion батареи
.github/workflows/firmware.yml  ← автосборка прошивки в GitHub Actions
```

## Управление одной кнопкой

| Действие | Результат |
|----------|-----------|
| **Короткое нажатие** (из сна или во время работы) | Пробуждение, мгновенная мелодия звонка на бузере, отправка события и заряда батареи в Zigbee, возврат в `deep_sleep` |
| **Удержание ~5 секунд** | Вход в режим **BLE OTA**: звуковой сигнал, синее мигание LED, включение Bluetooth (`DOMOFON BTN`) на 5 минут для прошивки через `web/index.html` |
| **Удержание ~10 секунд** | Сброс привязки Zigbee (`zigbee.reset`) + тройной звуковой сигнал, 60 с на повторное сопряжение |

## Первая прошивка и обновления

1. **Первый раз** — прошейте `firmware.factory.bin` по USB (нужно один раз, чтобы записать `partitions.csv`):
   ```bash
   esphome compile esphome/domofon-h2.yaml
   esphome upload esphome/domofon-h2.yaml
   ```
   *(Требуется ESPHome `>= 2026.6.0`, либо соберите через GitHub Actions `firmware.yml`.)*
2. **Дальнейшие обновления по Bluetooth**:
   - Зажмите кнопку домофона на **5 секунд**, пока не прозвучит мелодия и не замигает синий светодиод.
   - Откройте [`web/index.html`](web/index.html) в Chrome/Edge, выберите `firmware.ota.bin`, введите пароль (`OeN12345` по умолчанию) и нажмите «Прошить».
