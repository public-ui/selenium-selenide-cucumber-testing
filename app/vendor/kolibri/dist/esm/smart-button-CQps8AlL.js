/*!
 * KoliBri - The accessible HTML-Standard
 */
import { p as parseJson } from './common-BdSzSIXg.js';
import { c as createPropDefinition } from './props-from-config-BOUcpF7e.js';

function normalizeSmartButton(value) {
    const parsed = typeof value === 'string' ? parseJson(value) : value;
    if (typeof parsed === 'object' && parsed !== null) {
        return parsed;
    }
    throw new Error(`Invalid smart button: ${typeof value}`);
}
const smartButtonProp = createPropDefinition('smartButton', { _label: '' }, normalizeSmartButton);

export { smartButtonProp as s };
