/*!
 * KoliBri - The accessible HTML-Standard
 */
import { n as a11yHint, p as parseJson } from './common-BdSzSIXg.js';
import { c as createPropDefinition } from './props-from-config-BOUcpF7e.js';

function normalizeSuggestions(value) {
    const parsed = typeof value === 'string' ? parseJson(value) : value;
    if (Array.isArray(parsed)) {
        return parsed;
    }
    throw new Error(`Invalid suggestions: ${typeof value}`);
}
const suggestionsProp = createPropDefinition('suggestions', [], normalizeSuggestions, (value) => value.every((item) => typeof item === 'string' || typeof item === 'number'), {
    hints: (_, value) => {
        if (value.length > 0) {
            a11yHint('Property suggestions: Options have accessibility issues in how browsers implemented them and should not be used for now.');
        }
    },
});

export { suggestionsProp as s };
