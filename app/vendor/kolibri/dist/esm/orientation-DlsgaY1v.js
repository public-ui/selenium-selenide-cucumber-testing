/*!
 * KoliBri - The accessible HTML-Standard
 */
import { b as normalizeString, c as createPropDefinition } from './props-from-config-BOUcpF7e.js';

const orientationOptions = ['horizontal', 'vertical'];
function normalizeOrientation(value) {
    const str = normalizeString(value);
    if (orientationOptions.includes(str)) {
        return str;
    }
    throw new Error(`Invalid orientation: ${str}`);
}
const orientationProp = createPropDefinition('orientation', 'horizontal', normalizeOrientation);

export { normalizeOrientation as n, orientationProp as o };
