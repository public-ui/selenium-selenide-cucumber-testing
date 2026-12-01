/*!
 * KoliBri - The accessible HTML-Standard
 */
import { a as __rest } from './tslib.es6-QNbPBOk5.js';
import { h, F as Fragment } from './index-Bbr6Os1b.js';
import { g as getHeadlineTag } from './Heading-BubZbykM.js';
import { t as translate } from './i18n-BLkzMf6D.js';
import './common-BdSzSIXg.js';
import { e as clsx, t as trimLabel, B as BemRootNodeFC } from './props-from-config-BOUcpF7e.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { B as ButtonFC } from './component-CNgECeRi.js';
import { r as renderLabelWithLang } from './component-hiabKVP3.js';
import { I as IconFC } from './component-bIIx1x7q.js';

const alertBem$1 = bem.forBlock('kol-alert');
const BEM_CLASS_ALERT__ICON = alertBem$1('icon');
const ALERT_ICON_CONFIG = {
    error: {
        label: translate('kol-error'),
        icon: 'kolicon-alert-error',
    },
    info: {
        label: translate('kol-info'),
        icon: 'kolicon-alert-info',
    },
    warning: {
        label: translate('kol-warning'),
        icon: 'kolicon-alert-warning',
    },
    success: {
        label: translate('kol-success'),
        icon: 'kolicon-alert-success',
    },
    default: {
        label: translate('kol-message'),
        icon: 'kolicon-alert-info',
    },
};
const AlertIconFC = ({ type = 'default' }) => {
    const config = ALERT_ICON_CONFIG[type || 'default'];
    return (h(Fragment, null, h("span", { class: "visually-hidden" }, config.label), h(IconFC, { class: BEM_CLASS_ALERT__ICON, label: "", icons: config.icon })));
};

const alertBem = bem.forBlock('kol-alert');
const BEM_CLASS_ALERT__CLOSER = alertBem('closer');
const BEM_CLASS_ALERT__CONTENT = alertBem('content');
const BEM_CLASS_CLOSE_BUTTON = bem.forBlock('kol-close-button')();
const UNSET_BUTTON_PROP = undefined;
const AlertFC = (props, children) => {
    const { alert, class: classNames, closerAriaDescriptionId, handleCloserClick, hasCloser, headingId, label, level, refCloserButton, refCloserTooltip, type, variant } = props, other = __rest(props, ["alert", "class", "closerAriaDescriptionId", "handleCloserClick", "hasCloser", "headingId", "label", "level", "refCloserButton", "refCloserTooltip", "type", "variant"]);
    const translateCloseAlert = translate('kol-close-alert');
    const HeadlineTag = getHeadlineTag(level !== null && level !== void 0 ? level : 0);
    return (h(BemRootNodeFC, Object.assign({ block: "kol-alert", class: classNames, modifiers: {
            hasCloser: hasCloser === true,
            [`type-${type}`]: true,
            [`variant-${variant}`]: true,
        }, role: alert ? 'alert' : undefined }, other), h(AlertIconFC, { type: type }), !!(label === null || label === void 0 ? void 0 : label.length) && (h(HeadlineTag, { class: clsx('kol-headline', `kol-headline--${HeadlineTag}`, alertBem('heading', { [`h${level}`]: true }), 'kol-headline--single'), id: headingId }, renderLabelWithLang(label))), hasCloser && (h(ButtonFC, { accessKey: "", ariaControls: "", ariaDescription: trimLabel(label), ariaDescriptionId: closerAriaDescriptionId, ariaExpanded: UNSET_BUTTON_PROP, ariaHasPopup: "", ariaSelected: UNSET_BUTTON_PROP, class: clsx(BEM_CLASS_ALERT__CLOSER, BEM_CLASS_CLOSE_BUTTON), customClass: "", disabled: false, handleBlur: () => undefined, handleClick: handleCloserClick, handleFocus: () => undefined, handleMouseDown: () => undefined, hideLabel: true, icons: {
            left: {
                icon: 'kolicon-cross',
            },
        }, id: "", inline: false, label: translateCloseAlert, name: "", on: {}, refButton: refCloserButton, refTooltip: refCloserTooltip, role: UNSET_BUTTON_PROP, shortKey: "", tabIndex: UNSET_BUTTON_PROP, tooltipAlign: "top", type: "button", variant: ['normal'] })), h("div", { "aria-describedby": (label === null || label === void 0 ? void 0 : label.length) ? headingId : undefined, class: BEM_CLASS_ALERT__CONTENT }, children)));
};

export { AlertFC as A };
