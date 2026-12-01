/*!
 * KoliBri - The accessible HTML-Standard
 */
import { h } from './index-Bbr6Os1b.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { B as BemRootNodeFC } from './props-from-config-BOUcpF7e.js';
import { B as ButtonFC } from './component-CNgECeRi.js';
import { S as SpanFC } from './component-hiabKVP3.js';

const badgeBem = bem.forBlock('kol-badge');
const BEM_CLASS_BADGE__LABEL = badgeBem('label');
const BEM_CLASS_BADGE__SMART_BUTTON = badgeBem('smart-button');
const BadgeFC = ({ color, icons, label, smartButton }) => {
    return (h(BemRootNodeFC, { block: "kol-badge", modifiers: { 'has-smart-button': smartButton !== undefined }, style: {
            backgroundColor: color.backgroundColor,
            color: color.foregroundColor,
        } }, h(SpanFC, { class: BEM_CLASS_BADGE__LABEL, id: smartButton === null || smartButton === void 0 ? void 0 : smartButton.labelId, allowMarkdown: true, icons: icons, label: label }), smartButton && (h(ButtonFC, Object.assign({}, smartButton.resolvedButton, { class: BEM_CLASS_BADGE__SMART_BUTTON, ariaDescriptionId: smartButton.ariaDescriptionId, handleBlur: smartButton.handleBlur, handleClick: smartButton.handleClick, handleFocus: smartButton.handleFocus, handleMouseDown: smartButton.handleMouseDown, refButton: smartButton.refSmartButton, refTooltip: smartButton.refTooltip }))), h("br", null)));
};

export { BadgeFC as B };
