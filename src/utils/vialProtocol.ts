import { VIAL_COMMAND_IDS, VIAL_USAGE_PAGE, VIAL_USAGE } from '@/types/vial';
import type { VialDevice, VialLayerInfo, VialKeymapEntry } from '@/types/vial';

const REPORT_LENGTH = 32;

export class VialProtocolClient {
  private device: HIDDevice;
  private reportId = 0;

  constructor(device: HIDDevice) {
    this.device = device;
  }

  static async requestDevice(): Promise<HIDDevice | null> {
    try {
      const devices = await navigator.hid.requestDevice({
        filters: [
          { usagePage: VIAL_USAGE_PAGE, usage: VIAL_USAGE }
        ]
      });

      if (devices.length === 0) return null;
      
      const device = devices[0];
      if (!device.opened) {
        await device.open();
      }
      
      return device;
    } catch (error) {
      console.error('Vial device request failed:', error);
      return null;
    }
  }

  static async getAvailableDevices(): Promise<HIDDevice[]> {
    return await navigator.hid.getDevices();
  }

  private async sendCommand(command: number, payload: number[] = []): Promise<Uint8Array> {
    const data = new Uint8Array(REPORT_LENGTH);
    data[0] = command;
    payload.forEach((byte, i) => {
      data[i + 1] = byte;
    });

    return new Promise((resolve, reject) => {
      const timeout = setTimeout(() => {
        reject(new Error('Vial command timeout'));
      }, 3000);

      const handler = (event: HIDInputReportEvent) => {
        clearTimeout(timeout);
        this.device.removeEventListener('inputreport', handler);
        resolve(new Uint8Array(event.data.buffer));
      };

      this.device.addEventListener('inputreport', handler);
      this.device.sendReport(this.reportId, data).catch(reject);
    });
  }

  async getLayerCount(): Promise<number> {
    const response = await this.sendCommand(VIAL_COMMAND_IDS.GET_LAYER_COUNT);
    return response[1];
  }

  async getKeycodeAt(layer: number, row: number, col: number): Promise<number> {
    const response = await this.sendCommand(
      VIAL_COMMAND_IDS.DYNAMIC_KEYMAP_GET_KEYCODE,
      [layer, row, col]
    );
    return (response[1] << 8) | response[2];
  }

  async setKeycodeAt(layer: number, row: number, col: number, keycode: number): Promise<void> {
    await this.sendCommand(
      VIAL_COMMAND_IDS.DYNAMIC_KEYMAP_SET_KEYCODE,
      [layer, row, col, (keycode >> 8) & 0xFF, keycode & 0xFF]
    );
  }

  async getFullKeymap(rows: number, cols: number, layers: number): Promise<VialKeymapEntry[]> {
    const keymap: VialKeymapEntry[] = [];

    for (let layer = 0; layer < layers; layer++) {
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          try {
            const keycode = await this.getKeycodeAt(layer, row, col);
            keymap.push({ layer, row, col, keycode });
          } catch (error) {
            console.warn(`Failed to get keycode at L${layer}R${row}C${col}`, error);
          }
        }
      }
    }

    return keymap;
  }

  onKeyEvent(callback: (row: number, col: number, pressed: boolean) => void) {
    this.device.addEventListener('inputreport', (event) => {
      const data = new Uint8Array(event.data.buffer);
      
      // Vial обычно отправляет матрицу изменений в определённом формате
      // Это упрощённая реализация — реальный протокол сложнее
      if (data[0] === 0xFE) { // Custom key event marker
        const row = data[1];
        const col = data[2];
        const pressed = data[3] === 1;
        callback(row, col, pressed);
      }
    });
  }

  disconnect() {
    this.device.close();
  }
}

// QMK Keycode to readable string mapping (основные)
export const KEYCODE_MAP: Record<number, string> = {
  0x0000: 'KC_NO',
  0x0004: 'A', 0x0005: 'B', 0x0006: 'C', 0x0007: 'D',
  0x0008: 'E', 0x0009: 'F', 0x000A: 'G', 0x000B: 'H',
  0x000C: 'I', 0x000D: 'J', 0x000E: 'K', 0x000F: 'L',
  0x0010: 'M', 0x0011: 'N', 0x0012: 'O', 0x0013: 'P',
  0x0014: 'Q', 0x0015: 'R', 0x0016: 'S', 0x0017: 'T',
  0x0018: 'U', 0x0019: 'V', 0x001A: 'W', 0x001B: 'X',
  0x001C: 'Y', 0x001D: 'Z',
  0x0028: 'ENTER', 0x002A: 'BACKSPACE', 0x002B: 'TAB',
  0x002C: 'SPACE', 0x0029: 'ESC',
};

export function keycodeToString(keycode: number): string {
  return KEYCODE_MAP[keycode] || `0x${keycode.toString(16)}`;
}