/*!
 * KoliBri - The accessible HTML-Standard
 */
import { c as createPropDefinition, b as normalizeString } from './props-from-config-BOUcpF7e.js';

function normalizeDialogCallbacks(value) {
    if (typeof value !== 'object' || value === null) {
        throw new Error(`Invalid on callbacks: expected object, got ${typeof value}`);
    }
    const { onCancel, onClose, onToggle } = value;
    const callbacks = {};
    if (typeof onCancel === 'function') {
        callbacks.onCancel = onCancel;
    }
    if (typeof onClose === 'function') {
        callbacks.onClose = onClose;
    }
    if (typeof onToggle === 'function') {
        callbacks.onToggle = onToggle;
    }
    return callbacks;
}
const dialogCallbacksProp = createPropDefinition('on', {}, normalizeDialogCallbacks);

const widthProp = createPropDefinition('width', '100%', normalizeString);

export { dialogCallbacksProp as d, widthProp as w };
