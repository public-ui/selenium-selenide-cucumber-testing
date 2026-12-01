/*!
 * KoliBri - The accessible HTML-Standard
 */
const fillKeyOptionMap = (keyOptionMap, options, preKey = '') => {
    options.forEach((option, index) => {
        const key = `${preKey}-${index}`;
        if (typeof option === 'object' && option !== null && typeof option.label === 'string' && option.label.length > 0) {
            if (Array.isArray(option.options)) {
                fillKeyOptionMap(keyOptionMap, option.options, key);
            }
            else {
                keyOptionMap.set(key, option);
            }
        }
    });
};
const normalizeOptionValues = (options) => options.map((option) => {
    var _a;
    if (typeof option === 'object' && option !== null && typeof option.label === 'string') {
        return Object.assign(Object.assign({}, option), { value: (_a = option.value) !== null && _a !== void 0 ? _a : option.label });
    }
    return option;
});

export { fillKeyOptionMap as f, normalizeOptionValues as n };
