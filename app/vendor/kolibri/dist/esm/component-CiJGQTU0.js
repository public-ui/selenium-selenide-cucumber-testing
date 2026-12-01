/*!
 * KoliBri - The accessible HTML-Standard
 */
import { h } from './index-Bbr6Os1b.js';
import { t as translate } from './i18n-BLkzMf6D.js';
import { e as devHint } from './common-BdSzSIXg.js';
import { c as createPropDefinition, b as normalizeString, a as createCallbacksPropDefinition, r as resolveFcProps, t as trimLabel, e as clsx, B as BemRootNodeFC } from './props-from-config-BOUcpF7e.js';
import { a as accessKeyProp, b as ariaControlsProp, c as ariaDescriptionProp, f as ariaExpandedProp, g as customClassProp, h as hideLabelProp, s as spanIconsProp, i as inlineProp, l as linkRoleProp, d as shortKeyProp, t as tabIndexProp, e as tooltipAlignProp, v as variantProp, A as AriaDescriptionSpanFC, j as classNameFromVariant } from './component-DEwcJKDA.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { p as preventFocus } from './element-interaction-sGYdEpmv.js';
import { I as IconFC } from './component-bIIx1x7q.js';
import { S as SpanFC } from './component-hiabKVP3.js';
import { T as TooltipFC } from './component-B8UMedaK.js';
import { d as disabledProp } from './disabled-B2o4Ctgy.js';
import { h as hrefProp } from './href-CfNF4pHX.js';
import { l as labelWithExpertSlotProp } from './label-with-expert-slot-D1tpX9DI.js';
import { l as linkTargetProp } from './link-target-BWPSEd9a.js';

const ARIA_CURRENT_VALUE_OPTIONS = ['date', 'location', 'page', 'step', 'time', 'true', 'false'];
function normalizeAriaCurrentValue(value) {
    const str = normalizeString(value);
    return ARIA_CURRENT_VALUE_OPTIONS.includes(str) ? str : 'page';
}
const ariaCurrentValueProp = createPropDefinition('ariaCurrentValue', 'page', normalizeAriaCurrentValue);

const ariaOwnsProp = createPropDefinition('ariaOwns', '', normalizeString);

const downloadProp = createPropDefinition('download', undefined, normalizeString);

const linkCallbacksProp = createCallbacksPropDefinition();

const linkPropsConfig = {
    required: [hrefProp],
    optional: [
        accessKeyProp,
        ariaControlsProp,
        ariaCurrentValueProp,
        ariaDescriptionProp,
        ariaExpandedProp,
        ariaOwnsProp,
        customClassProp,
        disabledProp,
        downloadProp,
        hideLabelProp,
        spanIconsProp,
        inlineProp,
        labelWithExpertSlotProp,
        linkCallbacksProp,
        linkRoleProp,
        linkTargetProp,
        shortKeyProp,
        tabIndexProp,
        tooltipAlignProp,
        variantProp,
    ],
};

const linkBem = bem.forBlock('kol-link');
const LinkFC = (props, children) => {
    const { accessKey, ariaControls, ariaCurrent, ariaDescription, ariaDescriptionId, ariaExpanded, ariaOwns, class: hostClass, customClass, disabled, download, handleAnchorClick, hideLabel, href, icons, inline, label, on, ref, refAnchor, refTooltip, role, shortKey, tabIndex, target, variant, expertSlot, } = resolveFcProps(linkPropsConfig, props);
    const translateOpenLinkInTab = translate('kol-open-link-in-tab');
    const isExternal = typeof target === 'string' && target.length > 0 && target !== '_self';
    const tagAttrs = {
        href: typeof href === 'string' && href.length > 0 ? href : 'javascript:void(0);',
        target: typeof target === 'string' && target.length > 0 ? target : undefined,
        rel: isExternal ? 'noopener' : undefined,
        download: typeof download === 'string' ? download : undefined,
    };
    if (hideLabel === true && trimLabel(label) === '') {
        devHint(`[KolLink] An aria-label must be set when _hide-label is set.`);
    }
    const trimmedAriaDescription = ariaDescription === null || ariaDescription === void 0 ? void 0 : ariaDescription.trim();
    const roleValue = role || undefined;
    return (h(BemRootNodeFC, { block: "kol-link", ref: ref, class: clsx(hostClass, {
            [customClass]: variant.includes('custom') && customClass.length > 0,
            [classNameFromVariant(variant, 'link')]: variant.length > 0,
        }), modifiers: {
            disabled: disabled === true,
            'external-link': isExternal,
            'hide-label': hideLabel === true,
            inline: inline === true,
            standalone: inline === false,
        } }, h("a", Object.assign({ ref: refAnchor }, tagAttrs, { href: tagAttrs.href, accessKey: accessKey || undefined, "aria-current": ariaCurrent || undefined, "aria-controls": ariaControls || undefined, "aria-describedby": trimmedAriaDescription ? ariaDescriptionId : undefined, "aria-disabled": disabled ? 'true' : undefined, "aria-expanded": ariaExpanded === '' ? undefined : ariaExpanded, "aria-owns": ariaOwns || undefined, "aria-label": hideLabel && trimLabel(label) !== '' ? `${trimLabel(label)}${isExternal ? ` (${translateOpenLinkInTab})` : ''}` : undefined, "aria-keyshortcuts": shortKey || undefined, class: linkBem('interactive-element') }, on, { onClick: handleAnchorClick, onMouseDown: disabled ? preventFocus : undefined, role: roleValue, tabIndex: disabled ? -1 : tabIndex }), h(SpanFC, { class: "kol-link__text", badgeText: accessKey || shortKey, icons: icons, hideLabel: hideLabel, label: expertSlot ? '' : label || href }, children.length > 0 ? children : h("slot", { name: "expert", slot: "expert" })), isExternal && (h(IconFC, { class: "kol-link__icon", label: hideLabel ? '' : translateOpenLinkInTab, icons: 'kolicon-link-external', "aria-hidden": hideLabel }))), hideLabel === true && !expertSlot && (h("div", { class: linkBem('tooltip') }, h(TooltipFC, { badgeText: accessKey || shortKey || '', label: trimLabel(label) !== '' ? label : typeof href === 'string' ? href : '', refFloating: refTooltip }))), trimmedAriaDescription && h(AriaDescriptionSpanFC, { description: trimmedAriaDescription, descriptionId: ariaDescriptionId })));
};

export { LinkFC as L, ariaCurrentValueProp as a, linkCallbacksProp as b, ariaOwnsProp as c, downloadProp as d, linkPropsConfig as l };
