export interface VialDevice {
  vendorId: number;
  productId: number;
  productName: string;
  device: HIDDevice;
}

export interface VialKeymapEntry {
  layer: number;
  row: number;
  col: number;
  keycode: number;
}

export interface VialLayerInfo {
  layerCount: number;
  currentLayer: number;
  matrixRows: number;
  matrixCols: number;
}

export type VialCommand =
  | 'GET_KEYBOARD_VALUE'
  | 'SET_KEYBOARD_VALUE'
  | 'DYNAMIC_KEYMAP_GET_KEYCODE'
  | 'DYNAMIC_KEYMAP_SET_KEYCODE'
  | 'GET_LAYER_COUNT';

export const VIAL_COMMAND_IDS: Record<VialCommand, number> = {
  GET_KEYBOARD_VALUE: 0x02,
  SET_KEYBOARD_VALUE: 0x03,
  DYNAMIC_KEYMAP_GET_KEYCODE: 0x04,
  DYNAMIC_KEYMAP_SET_KEYCODE: 0x05,
  GET_LAYER_COUNT: 0x11,
};

export const VIAL_USAGE_PAGE = 0xFF60;
export const VIAL_USAGE = 0x61;