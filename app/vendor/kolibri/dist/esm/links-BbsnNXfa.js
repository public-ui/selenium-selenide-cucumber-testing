/*!
 * KoliBri - The accessible HTML-Standard
 */
import { B as uiUxHintMillerscheZahl } from './common-BdSzSIXg.js';
import { c as createPropDefinition, f as normalizeArray } from './props-from-config-BOUcpF7e.js';

function createLinksPropDefinition(componentName) {
    return createPropDefinition('links', [], (value) => normalizeArray(value), (items) => items.every((item) => typeof item === 'object' && item !== null && (typeof item._href === 'string' || typeof item._label === 'string')), {
        hints: (_propName, items) => uiUxHintMillerscheZahl(componentName, items.length),
    });
}

export { createLinksPropDefinition as c };
