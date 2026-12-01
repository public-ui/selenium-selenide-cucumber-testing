/*!
 * KoliBri - The accessible HTML-Standard
 */
import { t as trimLabel, o as hasEnoughReadableChars, p as containsOnlyNumbers } from './props-from-config-BOUcpF7e.js';
import { n as a11yHint, u as uiUxHint } from './common-BdSzSIXg.js';

function labelHints(_propName, value) {
    const text = typeof value === 'string' ? value : Array.isArray(value) ? trimLabel(value) : '';
    if (text === '') {
        return;
    }
    if (hasEnoughReadableChars(text, 3) === false && containsOnlyNumbers(text) === false) {
        a11yHint(`The heading or label ("${text}") is inaccessible. A label should consist of at least three readable characters.`);
    }
    if (text.length > 80) {
        uiUxHint(`A heading or label should not be longer than 80 characters.`);
    }
}

export { labelHints as l };
