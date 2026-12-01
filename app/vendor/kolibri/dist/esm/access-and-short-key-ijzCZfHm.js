/*!
 * KoliBri - The accessible HTML-Standard
 */
const validateAccessAndShortKey = (accessKey, shortKey) => {
    if (accessKey && shortKey) {
        throw new Error('AccessKey and ShortKey are used. Only one is allowed.');
    }
};

export { validateAccessAndShortKey as v };
