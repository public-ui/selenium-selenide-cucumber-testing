/*!
 * KoliBri - The accessible HTML-Standard
 */
import { c as createPropDefinition, b as normalizeString } from './props-from-config-BOUcpF7e.js';
import { a as __rest } from './tslib.es6-QNbPBOk5.js';
import { h } from './index-Bbr6Os1b.js';
import { a as createRelatedUniqueId } from './dev.utils-B0t4rcBV.js';

const autoCompleteProp = createPropDefinition('autoComplete', 'off', normalizeString, (value) => value.length > 0);

const SuggestionsFC = (_a) => {
    var { id, suggestions } = _a, other = __rest(_a, ["id", "suggestions"]);
    if (!suggestions) {
        return null;
    }
    return (h("datalist", Object.assign({ id: createRelatedUniqueId(id, 'list') }, other), suggestions.map((option) => (h("option", { value: option })))));
};

export { SuggestionsFC as S, autoCompleteProp as a };
