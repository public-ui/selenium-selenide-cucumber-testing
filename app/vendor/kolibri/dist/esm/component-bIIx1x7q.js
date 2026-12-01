/*!
 * KoliBri - The accessible HTML-Standard
 */
import { a as __rest } from './tslib.es6-QNbPBOk5.js';
import { h } from './index-Bbr6Os1b.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { e as clsx, B as BemRootNodeFC } from './props-from-config-BOUcpF7e.js';

const iconBem = bem.forBlock('kol-icon');
const BEM_CLASS_ICON__ICON = iconBem('icon');
const IconFC = (_a) => {
    var { class: classNames, icons, label } = _a, htmlAttributes = __rest(_a, ["class", "icons", "label"]);
    const hasAriaLabel = (label === null || label === void 0 ? void 0 : label.length) > 0;
    return (h(BemRootNodeFC, Object.assign({ component: "i" }, htmlAttributes, { "aria-hidden": hasAriaLabel ? undefined : 'true', "aria-label": hasAriaLabel ? label : undefined, block: "kol-icon", class: clsx(BEM_CLASS_ICON__ICON, icons, classNames), role: hasAriaLabel ? 'img' : 'presentation' })));
};

export { IconFC as I };
