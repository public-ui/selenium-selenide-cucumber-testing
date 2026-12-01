/*!
 * KoliBri - The accessible HTML-Standard
 */
import { g as getI18nInstance, i as initializeI18n } from './i18n-BRgvVqCf.js';
import { y as isTestMode } from './common-BdSzSIXg.js';

let translate = (key, options) => {
    var _a;
    const i18n = (_a = getI18nInstance()) !== null && _a !== void 0 ? _a : initializeI18n('de');
    return i18n.translate(key, options);
};
if (isTestMode()) {
    translate = (key) => key;
}

export { translate as t };
