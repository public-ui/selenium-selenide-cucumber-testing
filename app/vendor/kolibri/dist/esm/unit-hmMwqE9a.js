/*!
 * KoliBri - The accessible HTML-Standard
 */
import { c as createPropDefinition, D as normalizeNumber, b as normalizeString } from './props-from-config-BOUcpF7e.js';

const maxProp = createPropDefinition('max', 100, normalizeNumber, (v) => v > 0);

const unitProp = createPropDefinition('unit', '%', normalizeString, (v) => v.length > 0);

export { maxProp as m, unitProp as u };
