/*!
 * KoliBri - The accessible HTML-Standard
 */
import { p as parseJson } from './common-BdSzSIXg.js';
import { c as createPropDefinition } from './props-from-config-BOUcpF7e.js';

const getLabel = (option) => (typeof option === 'object' && option !== null ? option.label : undefined);
const isValidOption = (option) => {
    const label = getLabel(option);
    return (typeof label === 'string' && label.length > 0) || (typeof label === 'number' && Number.isFinite(label));
};
function createOptionsPropDefinition() {
    return createPropDefinition('options', [], (value) => {
        const parsed = typeof value === 'string' ? parseJson(value) : value;
        if (Array.isArray(parsed) && parsed.every(isValidOption)) {
            const options = parsed;
            return (options.some((option) => typeof option.label === 'number') ? options.map((option) => (Object.assign(Object.assign({}, option), { label: String(option.label) }))) : options);
        }
        throw new Error('Invalid options');
    });
}

export { createOptionsPropDefinition as c };
