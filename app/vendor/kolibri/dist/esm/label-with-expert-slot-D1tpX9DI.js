/*!
 * KoliBri - The accessible HTML-Standard
 */
import { c as createPropDefinition, m as normalizeLabelSegments } from './props-from-config-BOUcpF7e.js';
import { b as isValidLabelWithExpertSlot } from './validators-BgDmq-Qt.js';
import { l as labelHints } from './label-hints-CZGo9ZD5.js';

const labelWithExpertSlotProp = createPropDefinition('label', '', normalizeLabelSegments, isValidLabelWithExpertSlot, {
    hints: labelHints,
});

export { labelWithExpertSlotProp as l };
