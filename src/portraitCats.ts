import portraits from './portraits/cats.json';
import bagel from './portraits/bagel.png';
import babai from './portraits/babai.png';
import feizai from './portraits/feizai.png';
import type { CatSkinConfig } from './catSkins';

export const DEFAULT_PORTRAIT_ID = 'bagel';
export const PORTRAIT_CATS = portraits as CatSkinConfig[];
export const PORTRAIT_BODIES = { bagel, babai, feizai };
export type PortraitId = keyof typeof PORTRAIT_BODIES;

export function isPortraitCat(id: string): id is PortraitId {
  return Object.prototype.hasOwnProperty.call(PORTRAIT_BODIES, id);
}
