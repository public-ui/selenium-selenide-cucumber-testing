/*!
 * KoliBri - The accessible HTML-Standard
 */
import { n as a11yHint } from './common-BdSzSIXg.js';
import { c as createPropDefinition, b as normalizeString, x as normalizeBooleanToken, n as normalizeBoolean, i as isEnumOption, y as normalizeObject, q as normalizeInteger } from './props-from-config-BOUcpF7e.js';
import { a as isSafeClassName } from './validators-BgDmq-Qt.js';
import { c as createAlignPropDefinition } from './component-B8UMedaK.js';
import { h } from './index-Bbr6Os1b.js';

const classNameFromVariant = (variants, componentName) => {
    let className = '';
    if (Array.isArray(variants)) {
        variants.forEach((variant) => {
            className += 'kol-' + componentName + '--' + variant + ' ';
        });
    }
    return className;
};

const accessKeyProp = createPropDefinition('accessKey', '', normalizeString);

const ariaControlsProp = createPropDefinition('ariaControls', '', normalizeString);

const ariaDescriptionProp = createPropDefinition('ariaDescription', '', normalizeString);

function normalizeAriaExpanded(value) {
    return normalizeBooleanToken(value, 'aria-expanded');
}
const ariaExpandedProp = createPropDefinition('ariaExpanded', '', normalizeAriaExpanded);

function validateCustomClass(value) {
    return value === '' || isSafeClassName(value);
}
const customClassProp = createPropDefinition('customClass', '', normalizeString, validateCustomClass);

const hideLabelProp = createPropDefinition('hideLabel', false, normalizeBoolean);

const inlineProp = createPropDefinition('inline', true, normalizeBoolean);

const LINK_ROLE_OPTIONS = ['tab', 'treeitem'];
function normalizeLinkRole(value) {
    if (value === '') {
        return '';
    }
    if (isEnumOption(value, LINK_ROLE_OPTIONS)) {
        return value;
    }
    throw new Error(`Invalid role: expected one of ${LINK_ROLE_OPTIONS.join(', ')}, got ${JSON.stringify(value)}`);
}
const linkRoleProp = createPropDefinition('role', '', normalizeLinkRole);

const shortKeyProp = createPropDefinition('shortKey', '', normalizeString);

function normalizeSpanIcons(value) {
    if (!value || (typeof value === 'string' && value === '')) {
        return {};
    }
    if (typeof value === 'string' && /^[{[]/.test(value.trim())) {
        return normalizeObject(value);
    }
    if (typeof value === 'string') {
        return normalizeString(value);
    }
    if (typeof value === 'object') {
        return normalizeObject(value);
    }
    throw new Error(`Invalid icons: ${typeof value}`);
}
function validateSpanIcons(value) {
    if (typeof value === 'string') {
        return value.length > 0;
    }
    return typeof value === 'object' && value !== null;
}
const spanIconsProp = createPropDefinition('icons', {}, normalizeSpanIcons, validateSpanIcons);

const tabIndexProp = createPropDefinition('tabIndex', 0, normalizeInteger, undefined, {
    hints: (_propName, value) => {
        if (typeof value === 'number' && value > 0) {
            a11yHint(`Positive tabIndex values ("${value}") can disrupt the natural tab order. Use 0 for tabbable elements or rely on DOM order.`);
        }
    },
});

const tooltipAlignProp = createAlignPropDefinition('tooltipAlign', 'right');

function normalizeVariant(value) {
    if (Array.isArray(value)) {
        return value;
    }
    if (typeof value === 'string') {
        return value.split(' ');
    }
    return [];
}
function validateVariant(value) {
    return value.length === 0 || value.every(isSafeClassName);
}
const variantProp = createPropDefinition('variant', [], normalizeVariant, validateVariant);

const AriaDescriptionSpanFC = ({ description, descriptionId }) => description ? (h("span", { class: "visually-hidden", id: descriptionId }, description)) : null;

export { AriaDescriptionSpanFC as A, accessKeyProp as a, ariaControlsProp as b, ariaDescriptionProp as c, shortKeyProp as d, tooltipAlignProp as e, ariaExpandedProp as f, customClassProp as g, hideLabelProp as h, inlineProp as i, classNameFromVariant as j, linkRoleProp as l, spanIconsProp as s, tabIndexProp as t, variantProp as v };
