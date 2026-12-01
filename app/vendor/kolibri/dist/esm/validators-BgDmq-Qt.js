/*!
 * KoliBri - The accessible HTML-Standard
 */
import { j as isValidLabelSegments, z as isValidLabelString } from './props-from-config-BOUcpF7e.js';

const SAFE_CLASS_NAME_RE = /^[a-zA-Z][a-zA-Z0-9_-]{0,60}$/;
const isSafeClassName = (value) => typeof value === 'string' && SAFE_CLASS_NAME_RE.test(value);
const isValidLabel = isValidLabelString;
const isValidLabelWithExpertSlot = (value) => value === '' || isValidLabelSegments(value);
const isValidLabelDecorative = (value) => value === '' || isValidLabel(value);

export { isSafeClassName as a, isValidLabelWithExpertSlot as b, isValidLabel as c, isValidLabelDecorative as i };
