/*!
 * KoliBri - The accessible HTML-Standard
 */
import { v as validateAccessAndShortKey } from './access-and-short-key-ijzCZfHm.js';
import './common-BdSzSIXg.js';
import { a as accessKeyProp, b as ariaControlsProp, c as ariaDescriptionProp, f as ariaExpandedProp, g as customClassProp, h as hideLabelProp, s as spanIconsProp, i as inlineProp, l as linkRoleProp, d as shortKeyProp, e as tooltipAlignProp, v as variantProp, t as tabIndexProp } from './component-DEwcJKDA.js';
import { l as linkPropsConfig, a as ariaCurrentValueProp, c as ariaOwnsProp, d as downloadProp, b as linkCallbacksProp } from './component-CiJGQTU0.js';
import { d as disabledProp } from './disabled-B2o4Ctgy.js';
import { h as hrefProp } from './href-CfNF4pHX.js';
import { d as buildDefaultPropsFromConfig } from './props-from-config-BOUcpF7e.js';
import { l as labelWithExpertSlotProp } from './label-with-expert-slot-D1tpX9DI.js';
import { l as linkTargetProp } from './link-target-BWPSEd9a.js';

const LINK_ELEMENT_DEFAULTS = {
    disabled: false,
    hideLabel: false,
    inline: true,
    tooltipAlign: 'right',
};
function resolveLinkProps(props) {
    var _a, _b, _c, _d;
    const resolved = buildDefaultPropsFromConfig(linkPropsConfig);
    const set = (key) => {
        return (value) => {
            resolved[key] = value;
        };
    };
    hrefProp.apply(props._href, set('href'));
    accessKeyProp.apply(props._accessKey, set('accessKey'));
    ariaControlsProp.apply(props._ariaControls, set('ariaControls'));
    ariaCurrentValueProp.apply(props._ariaCurrentValue, set('ariaCurrentValue'));
    ariaDescriptionProp.apply(props._ariaDescription, set('ariaDescription'));
    ariaExpandedProp.apply(props._ariaExpanded, set('ariaExpanded'));
    ariaOwnsProp.apply(props._ariaOwns, set('ariaOwns'));
    customClassProp.apply(props._customClass, set('customClass'));
    disabledProp.apply((_a = props._disabled) !== null && _a !== void 0 ? _a : LINK_ELEMENT_DEFAULTS.disabled, set('disabled'));
    downloadProp.apply(props._download, set('download'));
    hideLabelProp.apply((_b = props._hideLabel) !== null && _b !== void 0 ? _b : LINK_ELEMENT_DEFAULTS.hideLabel, set('hideLabel'));
    spanIconsProp.apply(props._icons, set('icons'));
    inlineProp.apply((_c = props._inline) !== null && _c !== void 0 ? _c : LINK_ELEMENT_DEFAULTS.inline, set('inline'));
    labelWithExpertSlotProp.apply(props._label, set('label'));
    linkCallbacksProp.apply(props._on, set('on'));
    linkRoleProp.apply(props._role, set('role'));
    shortKeyProp.apply(props._shortKey, set('shortKey'));
    linkTargetProp.apply(props._target, set('target'));
    tooltipAlignProp.apply((_d = props._tooltipAlign) !== null && _d !== void 0 ? _d : LINK_ELEMENT_DEFAULTS.tooltipAlign, set('tooltipAlign'));
    variantProp.apply(props._variant, set('variant'));
    if (typeof props._tabIndex === 'number') {
        tabIndexProp.apply(props._tabIndex, set('tabIndex'));
    }
    else {
        resolved.tabIndex = undefined;
    }
    validateAccessAndShortKey(props._accessKey, props._shortKey);
    return resolved;
}

export { resolveLinkProps as r };
