export interface KeyDefinition {
  key: string;
  label: string;
  row: number;
  col: number;
  width?: number;
  isThumb?: boolean;
}

export interface KeyboardLayout {
  id: string;
  name: string;
  type: 'split' | 'unified';
  leftHalf: KeyDefinition[][];
  rightHalf: KeyDefinition[][];
  thumbClusterLeft?: KeyDefinition[];
  thumbClusterRight?: KeyDefinition[];
}

export interface FingerMapping {
  [key: string]: 
    | 'L-pinky' | 'L-ring' | 'L-middle' | 'L-index'
    | 'R-index' | 'R-middle' | 'R-ring' | 'R-pinky'
    | 'L-thumb' | 'R-thumb';
}

export interface HeatmapData {
  [key: string]: {
    presses: number;
    errors: number;
    avgTime: number;
  };
}