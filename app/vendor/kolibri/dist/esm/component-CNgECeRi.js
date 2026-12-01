/*!
 * KoliBri - The accessible HTML-Standard
 */
import { a as __rest } from './tslib.es6-QNbPBOk5.js';
import { h } from './index-Bbr6Os1b.js';
import './common-BdSzSIXg.js';
import { c as createPropDefinition, i as isEnumOption, x as normalizeBooleanToken, a as createCallbacksPropDefinition, b as normalizeString, r as resolveFcProps, t as trimLabel, e as clsx, B as BemRootNodeFC } from './props-from-config-BOUcpF7e.js';
import { a as accessKeyProp, b as ariaControlsProp, c as ariaDescriptionProp, f as ariaExpandedProp, g as customClassProp, h as hideLabelProp, i as inlineProp, l as linkRoleProp, d as shortKeyProp, s as spanIconsProp, t as tabIndexProp, e as tooltipAlignProp, v as variantProp, A as AriaDescriptionSpanFC, j as classNameFromVariant } from './component-DEwcJKDA.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { S as SpanFC } from './component-hiabKVP3.js';
import { T as TooltipFC } from './component-B8UMedaK.js';
import { d as disabledProp } from './disabled-B2o4Ctgy.js';
import { i as idProp } from './id-Bh4FF8c0.js';
import { l as labelWithExpertSlotProp } from './label-with-expert-slot-D1tpX9DI.js';

const ARIA_HAS_POPUP_OPTIONS = ['dialog', 'false', 'grid', 'listbox', 'menu', 'tree', 'true'];
function normalizeAriaHasPopup(value) {
    if (value === '') {
        return '';
    }
    if (isEnumOption(value, ARIA_HAS_POPUP_OPTIONS)) {
        return value;
    }
    throw new Error(`Invalid aria-haspopup value: expected one of ${ARIA_HAS_POPUP_OPTIONS.join(', ')}, got ${JSON.stringify(value)}`);
}
const ariaHasPopupProp = createPropDefinition('ariaHasPopup', '', normalizeAriaHasPopup);

function normalizeAriaSelected(value) {
    return normalizeBooleanToken(value, 'aria-selected');
}
const ariaSelectedProp = createPropDefinition('ariaSelected', '', normalizeAriaSelected);

const buttonCallbacksProp = createCallbacksPropDefinition();

const BUTTON_TYPE_OPTIONS = ['button', 'reset', 'submit'];
function normalizeButtonType(value) {
    const str = normalizeString(value);
    if (isEnumOption(str, BUTTON_TYPE_OPTIONS)) {
        return str;
    }
    throw new Error(`Invalid button type: ${str}`);
}
const buttonTypeProp = createPropDefinition('type', 'button', normalizeButtonType, (v) => BUTTON_TYPE_OPTIONS.includes(v));

const nameProp = createPropDefinition('name', '', normalizeString);

const buttonPropsConfig = {
    required: [labelWithExpertSlotProp],
    optional: [
        accessKeyProp,
        ariaControlsProp,
        ariaDescriptionProp,
        ariaExpandedProp,
        ariaHasPopupProp,
        ariaSelectedProp,
        buttonCallbacksProp,
        buttonTypeProp,
        customClassProp,
        disabledProp,
        hideLabelProp,
        idProp,
        inlineProp,
        linkRoleProp,
        nameProp,
        shortKeyProp,
        spanIconsProp,
        tabIndexProp,
        tooltipAlignProp,
        variantProp,
    ],
};

const buttonBem = bem.forBlock('kol-button');
const BEM_CLASS_BUTTON__INTERACTIVE_ELEMENT = buttonBem('interactive-element');
const BEM_CLASS_BUTTON__TEXT = buttonBem('text');
const BEM_CLASS_BUTTON__TOOLTIP = buttonBem('tooltip');
const ButtonFC = (props) => {
    const _a = resolveFcProps(buttonPropsConfig, props), { accessKey, ariaControls, ariaDescription, ariaDescriptionId, ariaExpanded, ariaHasPopup, ariaSelected, class: hostClass, customClass, disabled, handleBlur, handleClick, handleFocus, handleMouseDown, hideLabel, icons, id, inline, label, name, refButton, refTooltip, role, shortKey, tabIndex, type, variant} = _a, rest = __rest(_a, ["accessKey", "ariaControls", "ariaDescription", "ariaDescriptionId", "ariaExpanded", "ariaHasPopup", "ariaSelected", "class", "customClass", "disabled", "handleBlur", "handleClick", "handleFocus", "handleMouseDown", "hideLabel", "icons", "id", "inline", "label", "name", "refButton", "refTooltip", "role", "shortKey", "tabIndex", "type", "variant", "on", "tooltipAlign"]);
    const badgeText = accessKey || shortKey;
    const hasLabelText = trimLabel(label).length > 0;
    const hasAriaDescription = ariaDescription.trim().length > 0;
    return (h(BemRootNodeFC, Object.assign({ block: "kol-button", class: clsx(hostClass, {
            [classNameFromVariant(variant, 'button')]: variant.length > 0,
            [customClass]: customClass.length > 0,
        }), modifiers: {
            disabled,
            'hide-label': hideLabel,
            inline: inline === true,
            standalone: inline === false,
        } }, rest), h("button", { ref: refButton, accessKey: accessKey || undefined, "aria-controls": ariaControls || undefined, "aria-describedby": hasAriaDescription ? ariaDescriptionId : undefined, "aria-expanded": ariaExpanded || undefined, "aria-haspopup": ariaHasPopup || undefined, "aria-keyshortcuts": shortKey || undefined, "aria-label": hideLabel && hasLabelText ? trimLabel(label) : undefined, "aria-selected": ariaSelected || undefined, class: BEM_CLASS_BUTTON__INTERACTIVE_ELEMENT, disabled: disabled, id: id || undefined, name: name || undefined, onBlur: handleBlur, onClick: handleClick, onFocus: handleFocus, onMouseDown: handleMouseDown, role: role || undefined, tabIndex: tabIndex, type: type }, h(SpanFC, { class: BEM_CLASS_BUTTON__TEXT, badgeText: badgeText, icons: icons, hideLabel: hideLabel, label: label }, h("slot", { name: "expert", slot: "expert" }))), hideLabel && hasLabelText && (h("div", { class: BEM_CLASS_BUTTON__TOOLTIP }, h(TooltipFC, { badgeText: badgeText, label: label, refFloating: refTooltip }))), hasAriaDescription && h(AriaDescriptionSpanFC, { description: ariaDescription, descriptionId: ariaDescriptionId })));
};

export { ButtonFC as B, ariaSelectedProp as a, buttonPropsConfig as b, buttonCallbacksProp as c, buttonTypeProp as d, ariaHasPopupProp as e, nameProp as n };
