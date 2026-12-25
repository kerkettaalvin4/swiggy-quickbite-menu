import menuJson from './menu.json';
import type { Restaurant } from '../types/menu';

/** Bundled restaurant data used by the app. Filtering should create new lists. */
export const restaurants: Restaurant[] = menuJson;
