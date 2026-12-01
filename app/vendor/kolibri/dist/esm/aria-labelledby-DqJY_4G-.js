/*!
 * KoliBri - The accessible HTML-Standard
 */
const escapeCssIdentifier = (value) => {
    var _a;
    if ((_a = globalThis.CSS) === null || _a === void 0 ? void 0 : _a.escape) {
        return globalThis.CSS.escape(value);
    }
    return value.replace(/[^a-zA-Z0-9_-]/g, '\\$&');
};
const resolveTargets = (host, value) => {
    const ids = (value !== null && value !== void 0 ? value : '').trim().split(/\s+/).filter(Boolean);
    if (!ids.length)
        return [];
    const root = host === null || host === void 0 ? void 0 : host.getRootNode();
    const getById = (id) => {
        if (typeof Document !== 'undefined' && root instanceof Document)
            return root.getElementById(id);
        if (typeof ShadowRoot !== 'undefined' && root instanceof ShadowRoot)
            return root.querySelector(`#${escapeCssIdentifier(id)}`);
        return typeof document !== 'undefined' ? document.getElementById(id) : null;
    };
    return ids.map(getById).filter((el) => !!el);
};

export { resolveTargets as r };
