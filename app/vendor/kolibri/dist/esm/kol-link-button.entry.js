/*!
 * KoliBri - The accessible HTML-Standard
 */
import { r as registerInstance, h, H as Host, g as getElement } from './index-Bbr6Os1b.js';
import { _ as __decorate } from './tslib.es6-QNbPBOk5.js';
import { X } from './common-BdSzSIXg.js';
import { v as validateAccessAndShortKey } from './access-and-short-key-ijzCZfHm.js';
import { n as nonce } from './dev.utils-B0t4rcBV.js';
import { d as delegateFocus, a as delegateClick } from './element-interaction-sGYdEpmv.js';
import { B as BaseLinkWebComponent } from './base-Cz00snD6.js';
import './element-focus-BIRmGg5W.js';
import './base-web-component-CYPdDdRn.js';
import './props-from-config-BOUcpF7e.js';
import './bem-registry-SKACeCny.js';
import './component-CiJGQTU0.js';
import './i18n-BLkzMf6D.js';
import './i18n-BRgvVqCf.js';
import './component-DEwcJKDA.js';
import './validators-BgDmq-Qt.js';
import './component-B8UMedaK.js';
import './component-hiabKVP3.js';
import './component-bIIx1x7q.js';
import './disabled-B2o4Ctgy.js';
import './href-CfNF4pHX.js';
import './label-with-expert-slot-D1tpX9DI.js';
import './label-hints-CZGo9ZD5.js';
import './link-target-BWPSEd9a.js';
import './behavior-B6y5Gofe.js';
import './tooltip-open-tracking-D3tCiiGP.js';
import './id-Bh4FF8c0.js';
import './label-lang-segment-C5LYGOHt.js';
import './events-CRHxtwup.js';
import './ariaCurrentService-YoLNpD5S.js';

const defaultStyleCss = () => `@charset "UTF-8";     @layer kol-a11y, kol-global, kol-component, kol-theme-global, kol-theme-component, kol-forced-colors, kol-theme-forced-colors;  @layer kol-a11y {   :host {          --a11y-min-size: max(calc(44 * 1rem / var(--kolibri-root-font-size, 16)), 44px);          --kol-a11y-font-color: black;     --kol-a11y-background-color: white;     color: var(--kol-a11y-font-color);     background-color: var(--kol-a11y-background-color);          --kol-a11y-font-family: Verdana;     font-family: var(--kol-a11y-font-family);          letter-spacing: inherit;          word-spacing: inherit;          text-align: left;   }   * {          hyphens: auto;          word-break: break-word;   }                  button,   .kol-input .input {     min-width: var(--a11y-min-size);     min-height: var(--a11y-min-size);   }      a,   button,   h1,   h2,   h3,   h4,   h5,   h6,   input,   option,   select,   textarea {          color: inherit;          font-family: inherit;          font-size: inherit;          letter-spacing: inherit;          word-spacing: inherit;   }      .visually-hidden {          position: fixed !important;     top: 0;     left: 0;     width: 1px;     height: 1px;     margin: 0 !important;     padding: 0 !important;     overflow: hidden;     white-space: nowrap;     border: 0;     clip-path: inset(50%);   } }  @layer kol-forced-colors {   @media (forced-colors: active) {     .kol-button__text {       color: ButtonText;       background-color: ButtonFace;       border: 2px solid ButtonBorder;     }     .kol-button--disabled .kol-button__text {       color: GrayText;       border-color: GrayText;     }          .kol-link__interactive-element[aria-disabled=true],     .kol-accordion__heading[aria-disabled=true],     .kol-details__heading[aria-disabled=true] {       color: GrayText;     }     .kol-link__interactive-element[aria-disabled=true] .kol-icon,     .kol-link__interactive-element[aria-disabled=true] .kol-span__label,     .kol-accordion__heading[aria-disabled=true] .kol-icon,     .kol-accordion__heading[aria-disabled=true] .kol-span__label,     .kol-details__heading[aria-disabled=true] .kol-icon,     .kol-details__heading[aria-disabled=true] .kol-span__label {       color: GrayText;     }     input:disabled,     select:disabled,     textarea:disabled {       color: GrayText;       border-color: GrayText;     }     .kol-card,     .kol-dialog,     .kol-modal {       color: CanvasText;       background-color: Canvas;       border: 1px solid ButtonBorder;     }          .kol-meter meter {       background-color: Canvas;       border-color: CanvasText;     }     .kol-meter meter::-webkit-meter-bar {       background-color: Canvas;       border-color: CanvasText;     }     .kol-meter meter::-webkit-meter-optimum-value,     .kol-meter meter::-webkit-meter-suboptimum-value,     .kol-meter meter::-webkit-meter-even-less-good-value {       background-color: CanvasText;     }     .kol-meter meter::-moz-meter-bar {       background-color: CanvasText;     }     .kol-pagination__button--selected .kol-button {       opacity: 1;     }     .kol-pagination__button--selected .kol-button__text {       color: SelectedItemText;       background-color: SelectedItem;     }          .kol-button__interactive-element:focus-visible,     .kol-link__interactive-element:focus-visible {       outline: 2px solid Highlight;       outline-offset: 2px;     }   } } @layer kol-global {      :is(a, button) {     background-color: transparent;     width: 100%;     margin: 0;     padding: 0;     border: none;        }      [hidden] {     display: none !important;   }   .badge-text-hint {     color: black;     background-color: white;   } } @layer kol-global {   :host {          max-width: 100%;     font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));   }   * {          box-sizing: border-box;   }   .kol-span {          display: flex;     flex-flow: column;     align-items: center;     justify-content: center;        }   .kol-span__container {     display: flex;     align-items: center;   }   a,   button {     cursor: pointer;   }      button:disabled {     color: unset;   }      .disabled label,   .disabled:focus-within label,   [aria-disabled=true],   [aria-disabled=true]:focus,   [disabled]:where(:not(fieldset)),   [disabled]:where(:not(fieldset)):focus {     outline: none;     cursor: not-allowed;   }   [aria-disabled=true]:focus .kol-span,   [disabled]:focus .kol-span {     outline: none !important;   }   .hastooltip {     z-index: 900 !important;   } } @font-face {   font-family: "kolicons";   src: url("kolicons.eot?t=1794998877659");    src: url("kolicons.eot?t=1794998877659#iefix") format("embedded-opentype"), url("kolicons.woff2?t=1794998877659") format("woff2"), url("kolicons.woff?t=1794998877659") format("woff"), url("kolicons.ttf?t=1794998877659") format("truetype"), url("kolicons.svg?t=1794998877659#kolicons") format("svg");  } @layer kol-component {   [class^=kolicon-], [class*=" kolicon-"] {     font-family: "kolicons";     font-style: normal;     font-weight: 400;     line-height: 1em;     -webkit-font-smoothing: antialiased;     -moz-osx-font-smoothing: grayscale;   }   .kolicon-alert-error::before {     content: "\\ea01";   }   .kolicon-alert-info::before {     content: "\\ea02";   }   .kolicon-alert-success::before {     content: "\\ea03";   }   .kolicon-alert-warning::before {     content: "\\ea04";   }   .kolicon-check::before {     content: "\\ea05";   }   .kolicon-chevron-double-left::before {     content: "\\ea06";   }   .kolicon-chevron-double-right::before {     content: "\\ea07";   }   .kolicon-chevron-down::before {     content: "\\ea08";   }   .kolicon-chevron-left::before {     content: "\\ea09";   }   .kolicon-chevron-right::before {     content: "\\ea0a";   }   .kolicon-chevron-up::before {     content: "\\ea0b";   }   .kolicon-cogwheel::before {     content: "\\ea0c";   }   .kolicon-cross::before {     content: "\\ea0d";   }   .kolicon-eye-closed::before {     content: "\\ea0e";   }   .kolicon-eye::before {     content: "\\ea0f";   }   .kolicon-house::before {     content: "\\ea10";   }   .kolicon-kolibri::before {     content: "\\ea11";   }   .kolicon-link-external::before {     content: "\\ea12";   }   .kolicon-link::before {     content: "\\ea13";   }   .kolicon-minus::before {     content: "\\ea14";   }   .kolicon-pin-pinned::before {     content: "\\ea15";   }   .kolicon-pin-unpinned::before {     content: "\\ea16";   }   .kolicon-plus::before {     content: "\\ea17";   }   .kolicon-settings::before {     content: "\\ea18";   }   .kolicon-sort-asc::before {     content: "\\ea19";   }   .kolicon-sort-desc::before {     content: "\\ea1a";   }   .kolicon-sort-neutral::before {     content: "\\ea1b";   }   .kolicon-up::before {     content: "\\ea1c";   }   .kolicon-version::before {     content: "\\ea1d";   } } @layer kol-component {   .kol-icon {     color: inherit;     display: inline-block;     font-size: inherit;     font-weight: inherit;     line-height: inherit;   }   .kol-tooltip {     display: contents;   }   .kol-tooltip__floating {     opacity: 0;     display: none;     position: fixed;          top: 0;     left: 0;          width: var(--kol-tooltip-width, max-content);     min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));     max-width: 90vw;     max-height: 90vh;     animation-direction: normal;          animation-duration: var(--kolibri-tooltip-animation-duration, 250ms);     animation-fill-mode: forwards;     animation-iteration-count: 1;     animation-timing-function: ease-in;   }   .kol-tooltip__floating.hide {     animation-name: hideTooltip;   }   .kol-tooltip__floating.show {     animation-name: showTooltip;   }   .kol-tooltip__arrow {     transform: rotate(45deg);     color: black;     background-color: white;     position: absolute;     z-index: 999;     width: calc(10 * 1rem / var(--kolibri-root-font-size, 16));     height: calc(10 * 1rem / var(--kolibri-root-font-size, 16));   }   .kol-tooltip__content {     color: black;     background-color: white;     position: relative;     z-index: 1000;   }   @keyframes hideTooltip {     0% {       opacity: 1;     }     100% {       opacity: 0;       display: none;     }   }   @keyframes showTooltip {     0% {       opacity: 0;     }     100% {       opacity: 1;     }   } }   @layer kol-component {   .kol-icon {     color: inherit;     display: inline-block;     font-size: inherit;     font-weight: inherit;     line-height: inherit;   }   :host {     display: inline-block;   }   .kol-link {     display: flex;     height: 100%;     min-height: var(--a11y-min-size);     text-decoration-line: none;        }   .kol-link__interactive-element {     display: flex;     flex: 1;     text-align: left;     text-decoration-line: none;        }   .kol-link__interactive-element::before {     content: "​";   }   .kol-link__text {     flex: 1 0 100%;   }   .kol-link {        }   .kol-link__tooltip {     height: 0;   }   .kol-link--external-link > .kolicon-link-external::before {     content: none;   }   .kol-link--external-link .kol-link__interactive-element > .kolicon-link-external::before {     content: none;   } }`;

const KolLinkButton = class extends BaseLinkWebComponent {
    constructor(hostRef) {
        super(...arguments);
        if (new.target === KolLinkButton)
            registerInstance(this, hostRef);
        var _a;
        this.ariaCurrent = '';
        this.ariaDescriptionId = nonce();
        this.expertSlot = false;
        this._accessKey = undefined;
        this._ariaCurrentValue = undefined;
        this._ariaControls = undefined;
        this._ariaDescription = undefined;
        this._customClass = undefined;
        this._disabled = false;
        this._download = undefined;
        this._hideLabel = false;
        this._icons = undefined;
        this._inline = false;
        this._label = undefined;
        this._on = undefined;
        this._role = undefined;
        this._shortKey = undefined;
        this._target = undefined;
        this._tooltipAlign = 'right';
        this._variant = (_a = X('buttonVariantDefault', this.host)) !== null && _a !== void 0 ? _a : 'normal';
    }
    watchAccessKey(value) {
        this.applyAccessKey(value);
    }
    watchAriaCurrentValue(value) {
        this.applyAriaCurrentValue(value);
    }
    watchAriaControls(value) {
        this.applyAriaControls(value);
    }
    watchAriaDescription(value) {
        this.applyAriaDescription(value);
    }
    watchCustomClass(value) {
        this.applyCustomClass(value);
    }
    watchDisabled(value) {
        this.applyDisabled(value);
    }
    watchDownload(value) {
        this.applyDownload(value);
    }
    watchHideLabel(value) {
        this.applyHideLabel(value);
    }
    watchHref(value) {
        this.applyHref(value);
    }
    watchIcons(value) {
        this.applyIcons(value);
    }
    watchInline(value) {
        this.applyInline(value);
    }
    watchLabel(value) {
        this.applyLabel(value);
    }
    watchOn(value) {
        this.applyOn(value);
    }
    watchRole() {
    }
    watchShortKey(value) {
        this.applyShortKey(value);
    }
    watchTarget(value) {
        this.applyTarget(value);
    }
    watchTooltipAlign(value) {
        this.applyTooltipAlign(value);
    }
    watchVariant(value) {
        this.applyVariant(value);
    }
    focus(options) {
        return Promise.resolve();
    }
    click() {
        return Promise.resolve();
    }
    componentWillLoad() {
        this.unsetLinkTabIndex();
        this.watchAccessKey(this._accessKey);
        this.watchAriaCurrentValue(this._ariaCurrentValue);
        this.watchAriaControls(this._ariaControls);
        this.watchAriaDescription(this._ariaDescription);
        this.watchCustomClass(this._customClass);
        this.watchDisabled(this._disabled);
        this.watchDownload(this._download);
        this.watchHideLabel(this._hideLabel);
        this.watchHref(this._href);
        this.watchIcons(this._icons);
        this.watchInline(this._inline);
        this.watchLabel(this._label);
        this.watchOn(this._on);
        this.watchShortKey(this._shortKey);
        this.watchTarget(this._target);
        this.watchTooltipAlign(this._tooltipAlign);
        this.watchVariant(this._variant);
        validateAccessAndShortKey(this._accessKey, this._shortKey);
        this.initLinkBehaviors();
    }
    componentDidRender() {
        this.syncTooltipListeners();
    }
    disconnectedCallback() {
        this.destroyLinkBehaviors();
    }
    render() {
        return h(Host, { key: 'c9c119dd63c2951e70f5fb7ee2670471f1ad5b10' }, this.renderLinkFC());
    }
    get host() { return getElement(this); }
    static get watchers() { return {
        "_accessKey": [{
                "watchAccessKey": 0
            }],
        "_ariaCurrentValue": [{
                "watchAriaCurrentValue": 0
            }],
        "_ariaControls": [{
                "watchAriaControls": 0
            }],
        "_ariaDescription": [{
                "watchAriaDescription": 0
            }],
        "_customClass": [{
                "watchCustomClass": 0
            }],
        "_disabled": [{
                "watchDisabled": 0
            }],
        "_download": [{
                "watchDownload": 0
            }],
        "_hideLabel": [{
                "watchHideLabel": 0
            }],
        "_href": [{
                "watchHref": 0
            }],
        "_icons": [{
                "watchIcons": 0
            }],
        "_inline": [{
                "watchInline": 0
            }],
        "_label": [{
                "watchLabel": 0
            }],
        "_on": [{
                "watchOn": 0
            }],
        "_role": [{
                "watchRole": 0
            }],
        "_shortKey": [{
                "watchShortKey": 0
            }],
        "_target": [{
                "watchTarget": 0
            }],
        "_tooltipAlign": [{
                "watchTooltipAlign": 0
            }],
        "_variant": [{
                "watchVariant": 0
            }]
    }; }
};
__decorate([
    delegateFocus('ctaRef')
], KolLinkButton.prototype, "focus", null);
__decorate([
    delegateClick('ctaRef')
], KolLinkButton.prototype, "click", null);
KolLinkButton.style = {
    default: defaultStyleCss()
};

export { KolLinkButton as kol_link_button };
