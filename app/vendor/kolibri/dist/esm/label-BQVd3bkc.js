/*!
 * KoliBri - The accessible HTML-Standard
 */
import { c as createPropDefinition, b as normalizeString } from './props-from-config-BOUcpF7e.js';
import { c as isValidLabel } from './validators-BgDmq-Qt.js';
import { l as labelHints } from './label-hints-CZGo9ZD5.js';

const labelProp = createPropDefinition('label', undefined, normalizeString, isValidLabel, {
    hints: labelHints,
});

export { labelProp as l };
