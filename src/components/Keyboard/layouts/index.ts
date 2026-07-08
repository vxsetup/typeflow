import { corneLayout } from './corne';
import { lily58Layout } from './lily58';
import { sofleLayout } from './sofle';
import { moonlanderLayout } from './moonlander';
import { kinesisLayout } from './kinesis';
import { ergodoxLayout } from './ergodox';
import type { KeyboardLayout } from '@/types/keyboard';

export const KEYBOARD_LAYOUTS: Record<string, KeyboardLayout> = {
  corne: corneLayout,
  lily58: lily58Layout,
  sofle: sofleLayout,
  moonlander: moonlanderLayout,
  kinesis: kinesisLayout,
  ergodox: ergodoxLayout,
};

export const LAYOUT_LIST = Object.values(KEYBOARD_LAYOUTS);

export {
  corneLayout,
  lily58Layout,
  sofleLayout,
  moonlanderLayout,
  kinesisLayout,
  ergodoxLayout
};