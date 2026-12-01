/*!
 * KoliBri - The accessible HTML-Standard
 */
import { t as translate } from './i18n-BLkzMf6D.js';
import { r as resolveButtonProps } from './resolve-props-DAVb5BM3.js';
import { h } from './index-Bbr6Os1b.js';
import { K as KolHeadingFc } from './Heading-BubZbykM.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { a as createCallbacksPropDefinition, r as resolveFcProps, e as clsx, B as BemRootNodeFC } from './props-from-config-BOUcpF7e.js';
import { B as ButtonFC } from './component-CNgECeRi.js';
import { r as renderLabelWithLang } from './component-hiabKVP3.js';
import './common-BdSzSIXg.js';
import { l as levelProp } from './level-BVXGgbSM.js';
import { h as hasCloserProp } from './has-closer-BrG00xL7.js';
import { h as hrefProp } from './href-CfNF4pHX.js';
import { l as labelLangSegmentsProp } from './label-lang-segment-C5LYGOHt.js';
import { l as linkTargetProp } from './link-target-BWPSEd9a.js';

const cardCallbacksProp = createCallbacksPropDefinition();

const cardPropsConfig = {
    required: [labelLangSegmentsProp],
    optional: [cardCallbacksProp, hasCloserProp, hrefProp, levelProp, linkTargetProp],
};

function resolveCardCloseButtonProps(host) {
    return resolveButtonProps({
        _hideLabel: true,
        _icons: { left: { icon: 'kolicon-cross' } },
        _label: translate('kol-close'),
        _tooltipAlign: 'top',
    }, host);
}

const cardBem = bem.forBlock('kol-card');
const BEM_CLASS_CARD__CLOSE_BUTTON = cardBem('close-button');
const BEM_CLASS_CARD__CONTENT = cardBem('content');
const BEM_CLASS_CARD__HEADER = cardBem('header');
const BEM_CLASS_CARD__LINK = cardBem('link');
const BEM_CLASS_CLOSE_BUTTON = bem.forBlock('kol-close-button')();
const NOOP = () => { };
const CardHeadingFC = ({ headingId, label, level }) => (h(KolHeadingFc, { class: BEM_CLASS_CARD__HEADER, id: headingId, level: level }, renderLabelWithLang(label)));
const CardFC = (props, children) => {
    const { ariaDescriptionId, class: hostClass, closeButtonProps, handleBlur, handleClose, handleFocus, hasCloser, headingId, href, label, level, refCloseButton, refCta, refTooltip, target, } = resolveFcProps(cardPropsConfig, props);
    return (h(BemRootNodeFC, { component: "article", "aria-labelledby": headingId, block: "kol-card", class: hostClass }, href.length > 0 ? (h("a", { class: BEM_CLASS_CARD__LINK, href: href, target: target || undefined, onBlur: handleBlur, onFocus: handleFocus, ref: refCta }, h(CardHeadingFC, { headingId: headingId, label: label, level: level }))) : (h(CardHeadingFC, { headingId: headingId, label: label, level: level })), h("div", { class: BEM_CLASS_CARD__CONTENT }, children), hasCloser && (h("div", { class: clsx(BEM_CLASS_CARD__CLOSE_BUTTON, BEM_CLASS_CLOSE_BUTTON) }, h(ButtonFC, Object.assign({}, closeButtonProps, { ariaDescriptionId: ariaDescriptionId, handleBlur: NOOP, handleClick: handleClose, handleFocus: NOOP, handleMouseDown: NOOP, refButton: refCloseButton, refTooltip: refTooltip }))))));
};

export { CardFC as C, cardCallbacksProp as a, cardPropsConfig as c, resolveCardCloseButtonProps as r };
