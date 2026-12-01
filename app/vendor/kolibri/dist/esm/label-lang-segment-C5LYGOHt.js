/*!
 * KoliBri - The accessible HTML-Standard
 */
import { c as createPropDefinition, j as isValidLabelSegments, m as normalizeLabelSegments } from './props-from-config-BOUcpF7e.js';
import { l as labelHints } from './label-hints-CZGo9ZD5.js';

const labelLangSegmentsProp = createPropDefinition('label', undefined, normalizeLabelSegments, isValidLabelSegments, {
    hints: labelHints,
});

export { labelLangSegmentsProp as l };
