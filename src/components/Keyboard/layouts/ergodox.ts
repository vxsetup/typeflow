import type { KeyboardLayout } from '@/types/keyboard';

export const ergodoxLayout: KeyboardLayout = {
  id: 'ergodox',
  name: 'ErgoDox EZ',
  type: 'split',
  leftHalf: [
    [
      { key: '=', label: '=', row: 0, col: 0 },
      { key: '1', label: '1', row: 0, col: 1 },
      { key: '2', label: '2', row: 0, col: 2 },
      { key: '3', label: '3', row: 0, col: 3 },
      { key: '4', label: '4', row: 0, col: 4 },
      { key: '5', label: '5', row: 0, col: 5 },
      { key: 'left_bracket', label: '[', row: 0, col: 6 },
    ],
    [
      { key: 'tab', label: 'TAB', row: 1, col: 0 },
      { key: 'q', label: 'Q', row: 1, col: 1 },
      { key: 'w', label: 'W', row: 1, col: 2 },
      { key: 'e', label: 'E', row: 1, col: 3 },
      { key: 'r', label: 'R', row: 1, col: 4 },
      { key: 't', label: 'T', row: 1, col: 5 },
      { key: 'pgup', label: 'PGU', row: 1, col: 6 },
    ],
    [
      { key: 'esc', label: 'ESC', row: 2, col: 0 },
      { key: 'a', label: 'A', row: 2, col: 1 },
      { key: 's', label: 'S', row: 2, col: 2 },
      { key: 'd', label: 'D', row: 2, col: 3 },
      { key: 'f', label: 'F', row: 2, col: 4 },
      { key: 'g', label: 'G', row: 2, col: 5 },
    ],
    [
      { key: 'shift', label: 'SFT', row: 3, col: 0 },
      { key: 'z', label: 'Z', row: 3, col: 1 },
      { key: 'x', label: 'X', row: 3, col: 2 },
      { key: 'c', label: 'C', row: 3, col: 3 },
      { key: 'v', label: 'V', row: 3, col: 4 },
      { key: 'b', label: 'B', row: 3, col: 5 },
      { key: 'pgdn', label: 'PGD', row: 3, col: 6 },
    ],
    [
      { key: 'ctrl', label: 'CTL', row: 4, col: 0 },
      { key: 'gui', label: 'GUI', row: 4, col: 1 },
      { key: 'alt', label: 'ALT', row: 4, col: 2 },
      { key: 'left', label: '←', row: 4, col: 3 },
      { key: 'right', label: '→', row: 4, col: 4 },
    ]
  ],
  rightHalf: [
    [
      { key: 'right_bracket', label: ']', row: 0, col: 0 },
      { key: '6', label: '6', row: 0, col: 1 },
      { key: '7', label: '7', row: 0, col: 2 },
      { key: '8', label: '8', row: 0, col: 3 },
      { key: '9', label: '9', row: 0, col: 4 },
      { key: '0', label: '0', row: 0, col: 5 },
      { key: '-', label: '-', row: 0, col: 6 },
    ],
    [
      { key: 'pgdn', label: 'PGD', row: 1, col: 0 },
      { key: 'y', label: 'Y', row: 1, col: 1 },
      { key: 'u', label: 'U', row: 1, col: 2 },
      { key: 'i', label: 'I', row: 1, col: 3 },
      { key: 'o', label: 'O', row: 1, col: 4 },
      { key: 'p', label: 'P', row: 1, col: 5 },
      { key: '\\', label: '\\', row: 1, col: 6 },
    ],
    [
      { key: 'h', label: 'H', row: 2, col: 1 },
      { key: 'j', label: 'J', row: 2, col: 2 },
      { key: 'k', label: 'K', row: 2, col: 3 },
      { key: 'l', label: 'L', row: 2, col: 4 },
      { key: ';', label: ';', row: 2, col: 5 },
      { key: "'", label: "'", row: 2, col: 6 },
    ],
    [
      { key: 'pgup', label: 'PGU', row: 3, col: 0 },
      { key: 'n', label: 'N', row: 3, col: 1 },
      { key: 'm', label: 'M', row: 3, col: 2 },
      { key: ',', label: ',', row: 3, col: 3 },
      { key: '.', label: '.', row: 3, col: 4 },
      { key: '/', label: '/', row: 3, col: 5 },
      { key: 'shift', label: 'SFT', row: 3, col: 6 },
    ],
    [
      { key: 'left', label: '←', row: 4, col: 0 },
      { key: 'right', label: '→', row: 4, col: 1 },
      { key: 'alt', label: 'ALT', row: 4, col: 2 },
      { key: 'gui', label: 'GUI', row: 4, col: 3 },
      { key: 'ctrl', label: 'CTL', row: 4, col: 4 },
    ]
  ],
  thumbClusterLeft: [
    { key: 'home', label: 'HOME', row: 5, col: 0, isThumb: true },
    { key: 'end', label: 'END', row: 5, col: 1, isThumb: true },
    { key: 'space', label: 'SPC', row: 5, col: 2, isThumb: true },
    { key: 'backspace', label: 'BSP', row: 5, col: 3, isThumb: true },
  ],
  thumbClusterRight: [
    { key: 'delete', label: 'DEL', row: 5, col: 0, isThumb: true },
    { key: 'enter', label: 'ENT', row: 5, col: 1, isThumb: true },
    { key: 'space', label: 'SPC', row: 5, col: 2, isThumb: true },
    { key: 'insert', label: 'INS', row: 5, col: 3, isThumb: true },
  ]
};