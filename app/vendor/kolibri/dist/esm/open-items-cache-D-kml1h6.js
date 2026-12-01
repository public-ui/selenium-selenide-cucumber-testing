/*!
 * KoliBri - The accessible HTML-Standard
 */
const invalidators = new WeakMap();
const registerOpenItemsCache = (tree, invalidate) => {
    invalidators.set(tree, invalidate);
};
const unregisterOpenItemsCache = (tree) => {
    invalidators.delete(tree);
};
const invalidateOpenItemsCache = (tree) => {
    var _a;
    if (tree) {
        (_a = invalidators.get(tree)) === null || _a === void 0 ? void 0 : _a();
    }
};

export { invalidateOpenItemsCache as i, registerOpenItemsCache as r, unregisterOpenItemsCache as u };
