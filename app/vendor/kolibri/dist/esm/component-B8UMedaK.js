/*!
 * KoliBri - The accessible HTML-Standard
 */
import { c as createPropDefinition, b as normalizeString, i as isEnumOption } from './props-from-config-BOUcpF7e.js';
import { h } from './index-Bbr6Os1b.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { S as SpanFC } from './component-hiabKVP3.js';

const horizontalAlignOptions = ['left', 'right'];
const verticalAlignOptions = ['top', 'bottom'];
const alignPropTypeOptions = [...horizontalAlignOptions, ...verticalAlignOptions];

function createAlignPropDefinition(propName, defaultValue) {
    return createPropDefinition(propName, defaultValue, (value) => {
        const str = normalizeString(value);
        if (isEnumOption(str, alignPropTypeOptions)) {
            return str;
        }
        throw new Error(`Invalid ${propName} value: ${str}`);
    });
}

const tooltipBem = bem.forBlock('kol-tooltip');
const TooltipFC = ({ label, badgeText, id, refFloating }) => {
    return (h("div", { class: tooltipBem('floating'), hidden: !label, ref: refFloating }, h("div", { class: tooltipBem('arrow') }), h(SpanFC, { class: tooltipBem('content'), badgeText: badgeText, id: id, label: label })));
};

export { TooltipFC as T, createAlignPropDefinition as c };
