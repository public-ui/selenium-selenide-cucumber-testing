/*!
 * KoliBri - The accessible HTML-Standard
 */
import { h, r as registerInstance, g as getElement } from './index-Bbr6Os1b.js';
import { _ as __decorate } from './tslib.es6-QNbPBOk5.js';
import { c as createPopoverButtonItem } from './item-Dms_59sU.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { e as clsx, B as BemRootNodeFC } from './props-from-config-BOUcpF7e.js';
import { B as ButtonFC } from './component-CNgECeRi.js';
import { P as PopoverButtonFC } from './component-CSsUaL_h.js';
import { t as translate } from './i18n-BLkzMf6D.js';
import { n as nonce } from './dev.utils-B0t4rcBV.js';
import { d as delegateFocus, a as delegateClick } from './element-interaction-sGYdEpmv.js';
import { B as BaseButtonWebComponent } from './base-BbGt9eYx.js';
import './common-BdSzSIXg.js';
import './events-CRHxtwup.js';
import './disabled-B2o4Ctgy.js';
import './component-DEwcJKDA.js';
import './validators-BgDmq-Qt.js';
import './component-B8UMedaK.js';
import './component-hiabKVP3.js';
import './component-bIIx1x7q.js';
import './label-with-expert-slot-D1tpX9DI.js';
import './label-hints-CZGo9ZD5.js';
import './base-web-component-CYPdDdRn.js';
import './resolve-props-DAVb5BM3.js';
import './id-Bh4FF8c0.js';
import './behavior-B6y5Gofe.js';
import './tooltip-open-tracking-D3tCiiGP.js';
import './label-lang-segment-C5LYGOHt.js';
import './i18n-BRgvVqCf.js';
import './element-focus-BIRmGg5W.js';
import './behavior-DlH8byIw.js';
import './bootstrap-Bp7i4RJQ.js';
import './component-names-Dhbtt0mX.js';
import './access-and-short-key-ijzCZfHm.js';
import './controller-CZcQ57AP.js';

const splitButtonBem = bem.forBlock('kol-split-button');
const BEM_CLASS_SPLIT_BUTTON__BUTTON = splitButtonBem('button');
const BEM_CLASS_SPLIT_BUTTON__HORIZONTAL_LINE = splitButtonBem('horizontal-line');
const BEM_CLASS_SPLIT_BUTTON__ROOT = splitButtonBem('root');
const BEM_CLASS_SPLIT_BUTTON__SECONDARY_BUTTON = splitButtonBem('secondary-button');
const SplitButtonFC = (props) => {
    const { buttonProps, buttonWrapperClass, class: hostClass, dropdownProps, refDropdown } = props;
    return (h(BemRootNodeFC, { block: "kol-split-button", class: hostClass }, h("div", { class: BEM_CLASS_SPLIT_BUTTON__ROOT }, h("div", { class: clsx(BEM_CLASS_SPLIT_BUTTON__BUTTON, buttonWrapperClass) }, h(ButtonFC, Object.assign({}, buttonProps))), h("div", { class: BEM_CLASS_SPLIT_BUTTON__HORIZONTAL_LINE }), h("div", { class: BEM_CLASS_SPLIT_BUTTON__SECONDARY_BUTTON, ref: refDropdown }, h(PopoverButtonFC, Object.assign({}, dropdownProps))))));
};

const defaultStyleCss = () => `@charset "UTF-8";     @layer kol-a11y, kol-global, kol-component, kol-theme-global, kol-theme-component, kol-forced-colors, kol-theme-forced-colors;  @layer kol-a11y {   :host {          --a11y-min-size: max(calc(44 * 1rem / var(--kolibri-root-font-size, 16)), 44px);          --kol-a11y-font-color: black;     --kol-a11y-background-color: white;     color: var(--kol-a11y-font-color);     background-color: var(--kol-a11y-background-color);          --kol-a11y-font-family: Verdana;     font-family: var(--kol-a11y-font-family);          letter-spacing: inherit;          word-spacing: inherit;          text-align: left;   }   * {          hyphens: auto;          word-break: break-word;   }                  button,   .kol-input .input {     min-width: var(--a11y-min-size);     min-height: var(--a11y-min-size);   }      a,   button,   h1,   h2,   h3,   h4,   h5,   h6,   input,   option,   select,   textarea {          color: inherit;          font-family: inherit;          font-size: inherit;          letter-spacing: inherit;          word-spacing: inherit;   }      .visually-hidden {          position: fixed !important;     top: 0;     left: 0;     width: 1px;     height: 1px;     margin: 0 !important;     padding: 0 !important;     overflow: hidden;     white-space: nowrap;     border: 0;     clip-path: inset(50%);   } }  @layer kol-forced-colors {   @media (forced-colors: active) {     .kol-button__text {       color: ButtonText;       background-color: ButtonFace;       border: 2px solid ButtonBorder;     }     .kol-button--disabled .kol-button__text {       color: GrayText;       border-color: GrayText;     }          .kol-link__interactive-element[aria-disabled=true],     .kol-accordion__heading[aria-disabled=true],     .kol-details__heading[aria-disabled=true] {       color: GrayText;     }     .kol-link__interactive-element[aria-disabled=true] .kol-icon,     .kol-link__interactive-element[aria-disabled=true] .kol-span__label,     .kol-accordion__heading[aria-disabled=true] .kol-icon,     .kol-accordion__heading[aria-disabled=true] .kol-span__label,     .kol-details__heading[aria-disabled=true] .kol-icon,     .kol-details__heading[aria-disabled=true] .kol-span__label {       color: GrayText;     }     input:disabled,     select:disabled,     textarea:disabled {       color: GrayText;       border-color: GrayText;     }     .kol-card,     .kol-dialog,     .kol-modal {       color: CanvasText;       background-color: Canvas;       border: 1px solid ButtonBorder;     }          .kol-meter meter {       background-color: Canvas;       border-color: CanvasText;     }     .kol-meter meter::-webkit-meter-bar {       background-color: Canvas;       border-color: CanvasText;     }     .kol-meter meter::-webkit-meter-optimum-value,     .kol-meter meter::-webkit-meter-suboptimum-value,     .kol-meter meter::-webkit-meter-even-less-good-value {       background-color: CanvasText;     }     .kol-meter meter::-moz-meter-bar {       background-color: CanvasText;     }     .kol-pagination__button--selected .kol-button {       opacity: 1;     }     .kol-pagination__button--selected .kol-button__text {       color: SelectedItemText;       background-color: SelectedItem;     }          .kol-button__interactive-element:focus-visible,     .kol-link__interactive-element:focus-visible {       outline: 2px solid Highlight;       outline-offset: 2px;     }   } } @layer kol-global {      :is(a, button) {     background-color: transparent;     width: 100%;     margin: 0;     padding: 0;     border: none;        }      [hidden] {     display: none !important;   }   .badge-text-hint {     color: black;     background-color: white;   } } @layer kol-global {   :host {          max-width: 100%;     font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));   }   * {          box-sizing: border-box;   }   .kol-span {          display: flex;     flex-flow: column;     align-items: center;     justify-content: center;        }   .kol-span__container {     display: flex;     align-items: center;   }   a,   button {     cursor: pointer;   }      button:disabled {     color: unset;   }      .disabled label,   .disabled:focus-within label,   [aria-disabled=true],   [aria-disabled=true]:focus,   [disabled]:where(:not(fieldset)),   [disabled]:where(:not(fieldset)):focus {     outline: none;     cursor: not-allowed;   }   [aria-disabled=true]:focus .kol-span,   [disabled]:focus .kol-span {     outline: none !important;   }   .hastooltip {     z-index: 900 !important;   } } @font-face {   font-family: "kolicons";   src: url("kolicons.eot?t=1794998877659");    src: url("kolicons.eot?t=1794998877659#iefix") format("embedded-opentype"), url("kolicons.woff2?t=1794998877659") format("woff2"), url("kolicons.woff?t=1794998877659") format("woff"), url("kolicons.ttf?t=1794998877659") format("truetype"), url("kolicons.svg?t=1794998877659#kolicons") format("svg");  } @layer kol-component {   [class^=kolicon-], [class*=" kolicon-"] {     font-family: "kolicons";     font-style: normal;     font-weight: 400;     line-height: 1em;     -webkit-font-smoothing: antialiased;     -moz-osx-font-smoothing: grayscale;   }   .kolicon-alert-error::before {     content: "\\ea01";   }   .kolicon-alert-info::before {     content: "\\ea02";   }   .kolicon-alert-success::before {     content: "\\ea03";   }   .kolicon-alert-warning::before {     content: "\\ea04";   }   .kolicon-check::before {     content: "\\ea05";   }   .kolicon-chevron-double-left::before {     content: "\\ea06";   }   .kolicon-chevron-double-right::before {     content: "\\ea07";   }   .kolicon-chevron-down::before {     content: "\\ea08";   }   .kolicon-chevron-left::before {     content: "\\ea09";   }   .kolicon-chevron-right::before {     content: "\\ea0a";   }   .kolicon-chevron-up::before {     content: "\\ea0b";   }   .kolicon-cogwheel::before {     content: "\\ea0c";   }   .kolicon-cross::before {     content: "\\ea0d";   }   .kolicon-eye-closed::before {     content: "\\ea0e";   }   .kolicon-eye::before {     content: "\\ea0f";   }   .kolicon-house::before {     content: "\\ea10";   }   .kolicon-kolibri::before {     content: "\\ea11";   }   .kolicon-link-external::before {     content: "\\ea12";   }   .kolicon-link::before {     content: "\\ea13";   }   .kolicon-minus::before {     content: "\\ea14";   }   .kolicon-pin-pinned::before {     content: "\\ea15";   }   .kolicon-pin-unpinned::before {     content: "\\ea16";   }   .kolicon-plus::before {     content: "\\ea17";   }   .kolicon-settings::before {     content: "\\ea18";   }   .kolicon-sort-asc::before {     content: "\\ea19";   }   .kolicon-sort-desc::before {     content: "\\ea1a";   }   .kolicon-sort-neutral::before {     content: "\\ea1b";   }   .kolicon-up::before {     content: "\\ea1c";   }   .kolicon-version::before {     content: "\\ea1d";   } } @layer kol-component {   .kol-icon {     color: inherit;     display: inline-block;     font-size: inherit;     font-weight: inherit;     line-height: inherit;   }   .kol-tooltip {     display: contents;   }   .kol-tooltip__floating {     opacity: 0;     display: none;     position: fixed;          top: 0;     left: 0;          width: var(--kol-tooltip-width, max-content);     min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));     max-width: 90vw;     max-height: 90vh;     animation-direction: normal;          animation-duration: var(--kolibri-tooltip-animation-duration, 250ms);     animation-fill-mode: forwards;     animation-iteration-count: 1;     animation-timing-function: ease-in;   }   .kol-tooltip__floating.hide {     animation-name: hideTooltip;   }   .kol-tooltip__floating.show {     animation-name: showTooltip;   }   .kol-tooltip__arrow {     transform: rotate(45deg);     color: black;     background-color: white;     position: absolute;     z-index: 999;     width: calc(10 * 1rem / var(--kolibri-root-font-size, 16));     height: calc(10 * 1rem / var(--kolibri-root-font-size, 16));   }   .kol-tooltip__content {     color: black;     background-color: white;     position: relative;     z-index: 1000;   }   @keyframes hideTooltip {     0% {       opacity: 1;     }     100% {       opacity: 0;       display: none;     }   }   @keyframes showTooltip {     0% {       opacity: 0;     }     100% {       opacity: 1;     }   } }   @layer kol-component {   .kol-icon {     color: inherit;     display: inline-block;     font-size: inherit;     font-weight: inherit;     line-height: inherit;   }   .kol-button {     background-color: transparent;     display: inline-block;     width: 100%;     min-width: var(--a11y-min-size);     min-height: var(--a11y-min-size);     margin: 0;     padding: 0;          text-align: center;        }   .kol-button__interactive-element {     border-style: none;     display: block;     border-width: medium;          font-weight: inherit;     font-style: inherit;     text-align: inherit;   }   .kol-button {        }   .kol-button__tooltip {     height: 0;   }   .kol-popover-button {          display: inline;   }   .kol-popover-button__popover {     margin: 0;     padding: 0;     border: 0;   }   .kol-popover-button--open .kol-button__tooltip {     display: none;   }   .kol-popover-button--inline {     display: inline-block;        }   .kol-popover-button--inline .kol-button,   .kol-popover-button--inline .kol-button .kol-button__interactive-element {     min-width: 0;     min-height: 1em;   }   .kol-popover {     opacity: 0;     transition: 0.2s ease-out opacity;   }   .kol-popover-button--open .kol-popover-button__popover {     opacity: 1;   }   .kol-split-button {     display: flex;     position: relative;     width: 100%;   }   .kol-split-button__root {     display: flex;     position: relative;     width: 100%;     align-items: stretch;   }   .kol-split-button__button {     min-width: 0;     flex: 1 1 auto;     text-align: left;   } }`;

const KolSplitButton = class extends BaseButtonWebComponent {
    constructor(hostRef) {
        super();
        if (new.target === KolSplitButton)
            registerInstance(this, hostRef);
        this.ariaDescriptionId = nonce();
        this.dropdownOpen = false;
        this._accessKey = undefined;
        this._ariaControls = undefined;
        this._ariaDescription = undefined;
        this._ariaExpanded = undefined;
        this._ariaSelected = undefined;
        this._customClass = undefined;
        this._disabled = false;
        this._hideLabel = false;
        this._icons = undefined;
        this._name = undefined;
        this._on = undefined;
        this._role = undefined;
        this._shortKey = undefined;
        this._syncValueBySelector = undefined;
        this._tooltipAlign = 'top';
        this._type = 'button';
        this._value = undefined;
        this._variant = 'normal';
        this.setDropdownRef = (element) => {
            this.dropdownElement = element;
        };
        this.initFormAssociation();
    }
    watchAccessKey(value) {
        this.applyAccessKey(value, this._shortKey);
    }
    watchAriaControls(value) {
        this.applyAriaControls(value);
    }
    watchAriaDescription(value) {
        this.applyAriaDescription(value);
    }
    watchAriaExpanded(value) {
        this.applyAriaExpanded(value);
    }
    watchAriaSelected(value) {
        this.applyAriaSelected(value);
    }
    watchCustomClass(value) {
        this.applyCustomClass(value);
    }
    watchDisabled(value) {
        var _a;
        this.applyDisabled(value);
        (_a = this.dropdownItem) === null || _a === void 0 ? void 0 : _a.setDisabled(value);
    }
    watchHideLabel(value) {
        this.applyHideLabel(value);
    }
    watchIcons(value) {
        this.applyIcons(value);
    }
    watchLabel(value) {
        this.applyLabel(value);
    }
    watchName(value) {
        this.applyName(value);
    }
    watchOn(value) {
        this.applyOn({ onClick: value === null || value === void 0 ? void 0 : value.onClick });
    }
    watchRole() {
    }
    watchShortKey(value) {
        this.applyShortKey(value, this._accessKey);
    }
    watchSyncValueBySelector(value) {
        this.applySyncValueBySelector(value);
    }
    watchTooltipAlign(value) {
        this.applyTooltipAlign(value);
    }
    watchType(value) {
        this.applyType(value);
    }
    watchValue(value) {
        this.applyValue(value);
    }
    watchVariant(value) {
        this.applyVariant(value);
    }
    getValue() {
        return Promise.resolve(this._value);
    }
    focus(options) {
        return Promise.resolve();
    }
    async click() {
        return Promise.resolve();
    }
    closePopup() {
        this.dropdownItem.hide();
        return Promise.resolve();
    }
    componentWillLoad() {
        this.unsetButtonTabIndex();
        this.watchAccessKey(this._accessKey);
        this.watchAriaControls(this._ariaControls);
        this.watchAriaDescription(this._ariaDescription);
        this.watchAriaExpanded(this._ariaExpanded);
        this.watchAriaSelected(this._ariaSelected);
        this.watchCustomClass(this._customClass);
        this.watchDisabled(this._disabled);
        this.watchHideLabel(this._hideLabel);
        this.watchIcons(this._icons);
        this.applyInline(false);
        this.watchLabel(this._label);
        this.watchName(this._name);
        this.watchOn(this._on);
        this.watchShortKey(this._shortKey);
        this.watchSyncValueBySelector(this._syncValueBySelector);
        this.watchTooltipAlign(this._tooltipAlign);
        this.watchType(this._type);
        this.watchValue(this._value);
        this.watchVariant(this._variant);
        this.initTooltipBehavior();
        this.dropdownItem = createPopoverButtonItem({
            disabled: this._disabled,
            getEventTarget: () => this.dropdownElement,
            getFlagHost: () => this.host,
            getOpen: () => this.dropdownOpen,
            hideLabel: true,
            icons: 'kolicon-chevron-down',
            label: translate('kol-split-button-dropdown-label-open'),
            popoverAlign: 'bottom',
            setOpen: (open) => {
                this.dropdownOpen = open;
            },
        });
    }
    componentDidRender() {
        this.syncTooltipListeners();
        this.dropdownItem.syncListeners();
    }
    disconnectedCallback() {
        this.destroyTooltipBehavior();
        this.dropdownItem.destroy();
    }
    getButtonWrapperClass() {
        return clsx({
            [this._variant]: this._variant !== 'custom',
            [this._customClass]: this._variant === 'custom' && typeof this._customClass === 'string' && this._customClass.length > 0,
        });
    }
    render() {
        return (h(SplitButtonFC, { key: '21bc7a574f5c58d2959a4f653514c9156211b4b4', buttonProps: this.getButtonFCProps(), buttonWrapperClass: this.getButtonWrapperClass(), dropdownProps: this.dropdownItem.getFcProps(), refDropdown: this.setDropdownRef }));
    }
    get host() { return getElement(this); }
    static get watchers() { return {
        "_accessKey": [{
                "watchAccessKey": 0
            }],
        "_ariaControls": [{
                "watchAriaControls": 0
            }],
        "_ariaDescription": [{
                "watchAriaDescription": 0
            }],
        "_ariaExpanded": [{
                "watchAriaExpanded": 0
            }],
        "_ariaSelected": [{
                "watchAriaSelected": 0
            }],
        "_customClass": [{
                "watchCustomClass": 0
            }],
        "_disabled": [{
                "watchDisabled": 0
            }],
        "_hideLabel": [{
                "watchHideLabel": 0
            }],
        "_icons": [{
                "watchIcons": 0
            }],
        "_label": [{
                "watchLabel": 0
            }],
        "_name": [{
                "watchName": 0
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
        "_syncValueBySelector": [{
                "watchSyncValueBySelector": 0
            }],
        "_tooltipAlign": [{
                "watchTooltipAlign": 0
            }],
        "_type": [{
                "watchType": 0
            }],
        "_value": [{
                "watchValue": 0
            }],
        "_variant": [{
                "watchVariant": 0
            }]
    }; }
};
__decorate([
    delegateFocus('ctaRef')
], KolSplitButton.prototype, "focus", null);
__decorate([
    delegateClick('ctaRef')
], KolSplitButton.prototype, "click", null);
KolSplitButton.style = {
    default: defaultStyleCss()
};

export { KolSplitButton as kol_split_button };
