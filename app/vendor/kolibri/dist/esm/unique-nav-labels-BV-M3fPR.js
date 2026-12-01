/*!
 * KoliBri - The accessible HTML-Standard
 */
import { L as Log } from './common-BdSzSIXg.js';
import { t as trimLabel } from './props-from-config-BOUcpF7e.js';

const UNIQUE_LABELS = new Set();
function addNavLabel(ariaLabel) {
    const trimmedLabel = trimLabel(ariaLabel);
    if (UNIQUE_LABELS.has(trimmedLabel)) {
        Log.warn(`There already is a nav element with the label "${trimmedLabel}"`);
    }
    else {
        UNIQUE_LABELS.add(trimmedLabel);
    }
}
function removeNavLabel(ariaLabel) {
    const trimmedLabel = trimLabel(ariaLabel);
    UNIQUE_LABELS.delete(trimmedLabel);
}

export { addNavLabel as a, removeNavLabel as r };
