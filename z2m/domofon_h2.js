// Внешний конвертер для Zigbee2MQTT (класть в config/zigbee2mqtt/external_converters/)
// Для ZHA этот файл не нужен — ZHA читает стандартные кластеры BinaryInput и PowerConfig сам.

import * as m from 'zigbee-herdsman-converters/lib/modernExtend';

export default {
    zigbeeModel: ['Domofon Button'],
    model: 'DOMOFON-H2',
    vendor: 'Aleck59',
    description: 'Батарейная Zigbee-кнопка домофона на ESP32-H2 с бузером и BLE OTA',
    extend: [
        m.battery({
            voltage: true,
            voltageReporting: false,
            percentageReporting: false,
        }),
        m.binary({
            name: 'ring',
            cluster: 'genBinaryInput',
            attribute: 'presentValue',
            reporting: null,
            valueOn: [true, 1],
            valueOff: [false, 0],
            description: 'Нажатие кнопки домофона',
            access: 'STATE',
        }),
    ],
};
