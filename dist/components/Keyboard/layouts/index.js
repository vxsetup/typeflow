import { corneLayout } from './corne';
import { lily58Layout } from './lily58';
import { sofleLayout } from './sofle';
import { moonlanderLayout } from './moonlander';
import { kinesisLayout } from './kinesis';
import { ergodoxLayout } from './ergodox';
export const KEYBOARD_LAYOUTS = {
    corne: corneLayout,
    lily58: lily58Layout,
    sofle: sofleLayout,
    moonlander: moonlanderLayout,
    kinesis: kinesisLayout,
    ergodox: ergodoxLayout,
};
export const LAYOUT_LIST = Object.values(KEYBOARD_LAYOUTS);
export { corneLayout, lily58Layout, sofleLayout, moonlanderLayout, kinesisLayout, ergodoxLayout };
