/*!
 * KoliBri - The accessible HTML-Standard
 */
import { c as createPropDefinition, C as normalizeInputNumber, E as isNumberString } from './props-from-config-BOUcpF7e.js';

const inputMaxProp = createPropDefinition('max', undefined, normalizeInputNumber);

const inputMinProp = createPropDefinition('min', undefined, normalizeInputNumber);

const inputNumberValueProp = createPropDefinition('value', undefined, normalizeInputNumber);

function getNumberValueType(value) {
    if (isNumberString(value)) {
        return 'NumberString';
    }
    if (typeof value === 'number' && !isNaN(value)) {
        return 'number';
    }
    return 'null';
}
function remapNumberValue(value, type) {
    if (value === undefined || value === null) {
        return null;
    }
    if (type === 'NumberString') {
        return String(value);
    }
    return value;
}
function parseInputNumberValue(raw) {
    return raw === '' ? null : Number(raw);
}
function clampRangeValue(raw, min, max) {
    const value = parseFloat(raw);
    if (max && value > max) {
        return max;
    }
    if (min && value < min) {
        return min;
    }
    return value;
}

export { inputMinProp as a, inputNumberValueProp as b, clampRangeValue as c, getNumberValueType as g, inputMaxProp as i, parseInputNumberValue as p, remapNumberValue as r };
