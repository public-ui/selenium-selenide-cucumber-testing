/*!
 * KoliBri - The accessible HTML-Standard
 */
import { c as createPropDefinition, q as normalizeInteger } from './props-from-config-BOUcpF7e.js';

const headingLevelOptions = [0, 1, 2, 3, 4, 5, 6];
const levelProp = createPropDefinition('level', 0, (value) => normalizeInteger(value), (v) => headingLevelOptions.includes(v));

export { levelProp as l };
