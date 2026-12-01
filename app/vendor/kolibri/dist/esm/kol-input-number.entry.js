/*!
 * KoliBri - The accessible HTML-Standard
 */
import { r as registerInstance, h, H as Host, g as getElement } from './index-Bbr6Os1b.js';
import { _ as __decorate } from './tslib.es6-QNbPBOk5.js';
import { X } from './common-BdSzSIXg.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { v as validateAccessAndShortKey } from './access-and-short-key-ijzCZfHm.js';
import { h as horizontalIconsProp, g as getInputAdornments, I as InputContainerFC } from './input-container-zXl_6y52.js';
import { f as formFieldBasePropsConfig, B as BaseFormFieldWebComponent, F as FormFieldFC } from './api-D0RNr-zh.js';
import { I as InputFC } from './input-C1YsxnDL.js';
import { i as inputMaxProp, a as inputMinProp, b as inputNumberValueProp, g as getNumberValueType, r as remapNumberValue, p as parseInputNumberValue } from './number-value-DmOl1z7z.js';
import { a as autoCompleteProp, S as SuggestionsFC } from './suggestions-BsiiaAxK.js';
import { I as IconFC } from './component-bIIx1x7q.js';
import { a as accessKeyProp, d as shortKeyProp, v as variantProp } from './component-DEwcJKDA.js';
import { e as clsx } from './props-from-config-BOUcpF7e.js';
import { p as placeholderProp } from './placeholder-DlHbiVjz.js';
import { r as readOnlyProp } from './read-only-DSBWEPED.js';
import { r as requiredProp } from './required-xw5BBPvV.js';
import { s as smartButtonProp } from './smart-button-CQps8AlL.js';
import { s as stepProp } from './step-CopA0_m7.js';
import { s as suggestionsProp } from './suggestions-CY8BJMOa.js';
import { c as createUniqueId } from './dev.utils-B0t4rcBV.js';
import { d as delegateFocus, a as delegateClick, c as createCtaRef } from './element-interaction-sGYdEpmv.js';
import { s as submitFormOnEnter } from './controller-CZcQ57AP.js';
import './component-CNgECeRi.js';
import './component-hiabKVP3.js';
import './component-B8UMedaK.js';
import './disabled-B2o4Ctgy.js';
import './id-Bh4FF8c0.js';
import './label-with-expert-slot-D1tpX9DI.js';
import './validators-BgDmq-Qt.js';
import './label-hints-CZGo9ZD5.js';
import './aria-labelledby-DqJY_4G-.js';
import './events-CRHxtwup.js';
import './base-web-component-CYPdDdRn.js';
import './item-hsQoejqZ.js';
import './behavior-B6y5Gofe.js';
import './tooltip-open-tracking-D3tCiiGP.js';
import './label-lang-segment-C5LYGOHt.js';
import './resolve-props-DAVb5BM3.js';
import './behavior-DlH8byIw.js';
import './bootstrap-Bp7i4RJQ.js';
import './component-names-Dhbtt0mX.js';
import './i18n-BRgvVqCf.js';
import './item-Dms_59sU.js';
import './component-CSsUaL_h.js';
import './i18n-BLkzMf6D.js';
import './component-ZdHnXLLI.js';
import './Heading-BubZbykM.js';
import './element-focus-BIRmGg5W.js';

const inputNumberPropsConfig = {
    required: [...formFieldBasePropsConfig.required],
    optional: [
        ...formFieldBasePropsConfig.optional,
        accessKeyProp,
        autoCompleteProp,
        horizontalIconsProp,
        inputMaxProp,
        inputMinProp,
        inputNumberValueProp,
        placeholderProp,
        readOnlyProp,
        requiredProp,
        shortKeyProp,
        smartButtonProp,
        stepProp,
        suggestionsProp,
        variantProp,
    ],
};

const defaultStyleCss = () => `@charset "UTF-8";  @layer kol-a11y, kol-global, kol-component, kol-theme-global, kol-theme-component, kol-forced-colors, kol-theme-forced-colors;     @layer kol-a11y {   :host {          --a11y-min-size: max(calc(44 * 1rem / var(--kolibri-root-font-size, 16)), 44px);          --kol-a11y-font-color: black;     --kol-a11y-background-color: white;     color: var(--kol-a11y-font-color);     background-color: var(--kol-a11y-background-color);          --kol-a11y-font-family: Verdana;     font-family: var(--kol-a11y-font-family);          letter-spacing: inherit;          word-spacing: inherit;          text-align: left;   }   * {          hyphens: auto;          word-break: break-word;   }                  button,   .kol-input .input {     min-width: var(--a11y-min-size);     min-height: var(--a11y-min-size);   }      a,   button,   h1,   h2,   h3,   h4,   h5,   h6,   input,   option,   select,   textarea {          color: inherit;          font-family: inherit;          font-size: inherit;          letter-spacing: inherit;          word-spacing: inherit;   }      .visually-hidden {          position: fixed !important;     top: 0;     left: 0;     width: 1px;     height: 1px;     margin: 0 !important;     padding: 0 !important;     overflow: hidden;     white-space: nowrap;     border: 0;     clip-path: inset(50%);   } }  @layer kol-forced-colors {   @media (forced-colors: active) {     .kol-button__text {       color: ButtonText;       background-color: ButtonFace;       border: 2px solid ButtonBorder;     }     .kol-button--disabled .kol-button__text {       color: GrayText;       border-color: GrayText;     }          .kol-link__interactive-element[aria-disabled=true],     .kol-accordion__heading[aria-disabled=true],     .kol-details__heading[aria-disabled=true] {       color: GrayText;     }     .kol-link__interactive-element[aria-disabled=true] .kol-icon,     .kol-link__interactive-element[aria-disabled=true] .kol-span__label,     .kol-accordion__heading[aria-disabled=true] .kol-icon,     .kol-accordion__heading[aria-disabled=true] .kol-span__label,     .kol-details__heading[aria-disabled=true] .kol-icon,     .kol-details__heading[aria-disabled=true] .kol-span__label {       color: GrayText;     }     input:disabled,     select:disabled,     textarea:disabled {       color: GrayText;       border-color: GrayText;     }     .kol-card,     .kol-dialog,     .kol-modal {       color: CanvasText;       background-color: Canvas;       border: 1px solid ButtonBorder;     }          .kol-meter meter {       background-color: Canvas;       border-color: CanvasText;     }     .kol-meter meter::-webkit-meter-bar {       background-color: Canvas;       border-color: CanvasText;     }     .kol-meter meter::-webkit-meter-optimum-value,     .kol-meter meter::-webkit-meter-suboptimum-value,     .kol-meter meter::-webkit-meter-even-less-good-value {       background-color: CanvasText;     }     .kol-meter meter::-moz-meter-bar {       background-color: CanvasText;     }     .kol-pagination__button--selected .kol-button {       opacity: 1;     }     .kol-pagination__button--selected .kol-button__text {       color: SelectedItemText;       background-color: SelectedItem;     }          .kol-button__interactive-element:focus-visible,     .kol-link__interactive-element:focus-visible {       outline: 2px solid Highlight;       outline-offset: 2px;     }   } } @layer kol-global {      :is(a, button) {     background-color: transparent;     width: 100%;     margin: 0;     padding: 0;     border: none;        }      [hidden] {     display: none !important;   }   .badge-text-hint {     color: black;     background-color: white;   } } @layer kol-global {   :host {          max-width: 100%;     font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));   }   * {          box-sizing: border-box;   }   .kol-span {          display: flex;     flex-flow: column;     align-items: center;     justify-content: center;        }   .kol-span__container {     display: flex;     align-items: center;   }   a,   button {     cursor: pointer;   }      button:disabled {     color: unset;   }      .disabled label,   .disabled:focus-within label,   [aria-disabled=true],   [aria-disabled=true]:focus,   [disabled]:where(:not(fieldset)),   [disabled]:where(:not(fieldset)):focus {     outline: none;     cursor: not-allowed;   }   [aria-disabled=true]:focus .kol-span,   [disabled]:focus .kol-span {     outline: none !important;   }   .hastooltip {     z-index: 900 !important;   } } @layer kol-component {   :host {     display: block;   } } @font-face {   font-family: "kolicons";   src: url("kolicons.eot?t=1794998877659");    src: url("kolicons.eot?t=1794998877659#iefix") format("embedded-opentype"), url("kolicons.woff2?t=1794998877659") format("woff2"), url("kolicons.woff?t=1794998877659") format("woff"), url("kolicons.ttf?t=1794998877659") format("truetype"), url("kolicons.svg?t=1794998877659#kolicons") format("svg");  } @layer kol-component {   [class^=kolicon-], [class*=" kolicon-"] {     font-family: "kolicons";     font-style: normal;     font-weight: 400;     line-height: 1em;     -webkit-font-smoothing: antialiased;     -moz-osx-font-smoothing: grayscale;   }   .kolicon-alert-error::before {     content: "\\ea01";   }   .kolicon-alert-info::before {     content: "\\ea02";   }   .kolicon-alert-success::before {     content: "\\ea03";   }   .kolicon-alert-warning::before {     content: "\\ea04";   }   .kolicon-check::before {     content: "\\ea05";   }   .kolicon-chevron-double-left::before {     content: "\\ea06";   }   .kolicon-chevron-double-right::before {     content: "\\ea07";   }   .kolicon-chevron-down::before {     content: "\\ea08";   }   .kolicon-chevron-left::before {     content: "\\ea09";   }   .kolicon-chevron-right::before {     content: "\\ea0a";   }   .kolicon-chevron-up::before {     content: "\\ea0b";   }   .kolicon-cogwheel::before {     content: "\\ea0c";   }   .kolicon-cross::before {     content: "\\ea0d";   }   .kolicon-eye-closed::before {     content: "\\ea0e";   }   .kolicon-eye::before {     content: "\\ea0f";   }   .kolicon-house::before {     content: "\\ea10";   }   .kolicon-kolibri::before {     content: "\\ea11";   }   .kolicon-link-external::before {     content: "\\ea12";   }   .kolicon-link::before {     content: "\\ea13";   }   .kolicon-minus::before {     content: "\\ea14";   }   .kolicon-pin-pinned::before {     content: "\\ea15";   }   .kolicon-pin-unpinned::before {     content: "\\ea16";   }   .kolicon-plus::before {     content: "\\ea17";   }   .kolicon-settings::before {     content: "\\ea18";   }   .kolicon-sort-asc::before {     content: "\\ea19";   }   .kolicon-sort-desc::before {     content: "\\ea1a";   }   .kolicon-sort-neutral::before {     content: "\\ea1b";   }   .kolicon-up::before {     content: "\\ea1c";   }   .kolicon-version::before {     content: "\\ea1d";   } } @layer kol-component {   .kol-icon {     color: inherit;     display: inline-block;     font-size: inherit;     font-weight: inherit;     line-height: inherit;   }   .kol-tooltip {     display: contents;   }   .kol-tooltip__floating {     opacity: 0;     display: none;     position: fixed;          top: 0;     left: 0;          width: var(--kol-tooltip-width, max-content);     min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));     max-width: 90vw;     max-height: 90vh;     animation-direction: normal;          animation-duration: var(--kolibri-tooltip-animation-duration, 250ms);     animation-fill-mode: forwards;     animation-iteration-count: 1;     animation-timing-function: ease-in;   }   .kol-tooltip__floating.hide {     animation-name: hideTooltip;   }   .kol-tooltip__floating.show {     animation-name: showTooltip;   }   .kol-tooltip__arrow {     transform: rotate(45deg);     color: black;     background-color: white;     position: absolute;     z-index: 999;     width: calc(10 * 1rem / var(--kolibri-root-font-size, 16));     height: calc(10 * 1rem / var(--kolibri-root-font-size, 16));   }   .kol-tooltip__content {     color: black;     background-color: white;     position: relative;     z-index: 1000;   }   @keyframes hideTooltip {     0% {       opacity: 1;     }     100% {       opacity: 0;       display: none;     }   }   @keyframes showTooltip {     0% {       opacity: 0;     }     100% {       opacity: 1;     }   } }   @layer kol-component {   .kol-button {     background-color: transparent;     display: inline-block;     width: 100%;     min-width: var(--a11y-min-size);     min-height: var(--a11y-min-size);     margin: 0;     padding: 0;          text-align: center;        }   .kol-button__interactive-element {     border-style: none;     display: block;     border-width: medium;          font-weight: inherit;     font-style: inherit;     text-align: inherit;   }   .kol-button {        }   .kol-button__tooltip {     height: 0;   }   .kol-alert .kol-icon {     color: inherit;     display: inline-block;     font-size: inherit;     font-weight: inherit;     line-height: inherit;   }   .kol-alert :host {     display: inline-block;   }   .kol-alert .kol-button {     display: flex;     height: 100%;     min-height: var(--a11y-min-size);     text-decoration-line: none;        }   .kol-alert .kol-button__interactive-element {     display: flex;     flex: 1;     text-align: left;     text-decoration-line: none;        }   .kol-alert .kol-button__interactive-element::before {     content: "​";   }   .kol-alert .kol-button__text {     flex: 1 0 100%;   }   .kol-alert .kol-button {        }   .kol-alert .kol-button__tooltip {     height: 0;   }   .kol-alert .kol-button--external-link > .kolicon-link-external::before {     content: none;   }   .kol-alert .kol-button--external-link .kol-button__interactive-element > .kolicon-link-external::before {     content: none;   }   .kol-alert {     display: grid;     grid-template-areas: "icon heading close" "icon content close";     grid-template-columns: min-content 1fr min-content;     grid-template-rows: min-content min-content;   }   .kol-alert__icon {     grid-area: icon;   }   .kol-alert__heading {     grid-area: heading;   }   .kol-alert__closer {          outline: transparent solid calc(1 * 1rem / var(--kolibri-root-font-size, 16));     grid-area: close;   }   .kol-alert__content {     grid-area: content;   }   .kol-form-field .kol-popover-button {          display: inline;   }   .kol-form-field .kol-popover-button__popover {     margin: 0;     padding: 0;     border: 0;   }   .kol-form-field .kol-popover-button--open .kol-button__tooltip {     display: none;   }   .kol-form-field .kol-popover-button--inline {     display: inline-block;        }   .kol-form-field .kol-popover-button--inline .kol-button,   .kol-form-field .kol-popover-button--inline .kol-button .kol-button__interactive-element {     min-width: 0;     min-height: 1em;   }   .kol-form-field .kol-popover {     opacity: 0;     transition: 0.2s ease-out opacity;   }   .kol-form-field .kol-popover-button--open .kol-popover-button__popover {     opacity: 1;   }   .kol-form-field {     display: grid;   }   .kol-form-field:not(.kol-form-field--disabled) .kol-form-field__label {     cursor: pointer;   }   .kol-form-field__label {     display: flex;   }   .kol-form-field__label-text {     flex-flow: row;     align-items: flex-start;     justify-content: flex-start;   }   .kol-form-field--required .kol-form-field__label-text:has(.kol-span__slot[hidden]) .kol-span__label::after, .kol-form-field--required:not(:has(.kol-form-field__label--legend)) .kol-form-field__input .kol-tooltip__content .kol-span__label::after {     content: "*"/"";   }   .kol-input-container {     background-color: transparent;     display: grid;     position: relative;     width: 100%;     min-width: var(--a11y-min-size);     min-height: var(--a11y-min-size);     align-items: center;     grid-template-columns: 1fr;   }   .kol-input-container:has(> .kol-input-container__adornment--start) {     grid-template-columns: auto 1fr auto;   }   .kol-input-container__container {     position: relative;     z-index: 1;   }   .kol-input-container__adornment {     display: flex;     align-items: center;   }   .kol-input-container__adornment .kol-icon {     display: grid;     place-items: center;   }   .kol-input {     background-color: transparent;     width: 100%;     min-width: var(--a11y-min-size);   }   .kol-icon {     color: inherit;     display: inline-block;     font-size: inherit;     font-weight: inherit;     line-height: inherit;   }   .kol-input-number input {     appearance: textfield;     text-align: right;   }   .kol-input-number input::-webkit-inner-spin-button {     display: none;   } }`;

const numberBem = bem.forBlock('kol-input-number');
const STEP_BUTTON_CLASS = numberBem('step-button');
const isStepButton = (target) => { var _a; return ((_a = target === null || target === void 0 ? void 0 : target.classList) === null || _a === void 0 ? void 0 : _a.contains(STEP_BUTTON_CLASS)) === true; };
const KolInputNumber = class extends BaseFormFieldWebComponent {
    constructor(hostRef) {
        super();
        if (new.target === KolInputNumber)
            registerInstance(this, hostRef);
        this.id = createUniqueId('input-number');
        this.infoPopoverOpen = false;
        this.inputHasFocus = false;
        this.ctaRef = createCtaRef();
        this.valueType = 'null';
        this.hasValue = false;
        this.propsConfig = inputNumberPropsConfig;
        this._accessKey = undefined;
        this._ariaDetails = undefined;
        this._autoComplete = 'off';
        this._disabled = false;
        this._hideMsg = false;
        this._hideLabel = false;
        this._hint = '';
        this._icons = undefined;
        this._infoPopover = undefined;
        this._max = undefined;
        this._min = undefined;
        this._msg = undefined;
        this._name = undefined;
        this._on = undefined;
        this._placeholder = undefined;
        this._readOnly = false;
        this._required = false;
        this._shortKey = undefined;
        this._smartButton = undefined;
        this._suggestions = undefined;
        this._step = undefined;
        this._syncValueBySelector = undefined;
        this._tooltipAlign = 'top';
        this._touched = false;
        this._value = undefined;
        this._variant = undefined;
        this.handleNumberInput = (event) => {
            this._value = this.readInputValue();
            this.handleInput(event, this._value);
        };
        this.handleNumberChange = (event) => {
            const value = this.readInputValue();
            this.handleChange(event, value);
            this.hasValue = Boolean(value);
        };
        this.handleNumberFocus = (event) => {
            if (!isStepButton(event.relatedTarget)) {
                this.handleFocus(event);
            }
        };
        this.handleNumberBlur = (event) => {
            if (!isStepButton(event.relatedTarget)) {
                this.handleBlur(event);
            }
        };
        this.handleNumberKeyDown = (event) => {
            this.handleKeyDown(event);
            submitFormOnEnter(event, { form: this.host, ref: this.ctaRef.el });
        };
        this.handleStepDown = (event) => {
            this.step(event, 'down');
        };
        this.handleStepUp = (event) => {
            this.step(event, 'up');
        };
        this.initFormAssociation('number', this._name);
    }
    watchAccessKey(value) {
        accessKeyProp.apply(value, (v) => this.setRenderProp('accessKey', v));
        validateAccessAndShortKey(value, this._shortKey);
    }
    watchAriaDetails(value) {
        this.applyAriaDetails(value);
    }
    watchAutoComplete(value) {
        autoCompleteProp.apply(value, (v) => this.setRenderProp('autoComplete', v));
    }
    watchDisabled(value) {
        this.applyDisabled(value);
    }
    watchHideMsg(value) {
        this.applyHideMsg(value);
    }
    watchHideLabel(value) {
        this.applyHideLabel(value);
    }
    watchHint(value) {
        this.applyHint(value);
    }
    watchIcons(value) {
        horizontalIconsProp.apply(value, (v) => this.setRenderProp('icons', v));
    }
    watchInfoPopover(value) {
        this.applyInfoPopover(value);
    }
    watchLabel(value) {
        this.applyLabel(value);
    }
    watchMax(value) {
        inputMaxProp.apply(value, (v) => this.setRenderProp('max', v));
    }
    watchMin(value) {
        inputMinProp.apply(value, (v) => this.setRenderProp('min', v));
    }
    watchMsg(value) {
        this.applyMsg(value);
    }
    watchName(value) {
        this.applyName(value);
    }
    watchOn(value) {
        this.applyOn(value);
    }
    watchPlaceholder(value) {
        placeholderProp.apply(value, (v) => this.setRenderProp('placeholder', v));
    }
    watchReadOnly(value) {
        readOnlyProp.apply(value, (v) => this.setRenderProp('readOnly', v));
    }
    watchRequired(value) {
        requiredProp.apply(value, (v) => this.setRenderProp('required', v));
    }
    watchShortKey(value) {
        shortKeyProp.apply(value, (v) => this.setRenderProp('shortKey', v));
        validateAccessAndShortKey(this._accessKey, value);
    }
    watchSmartButton(value) {
        if (value === undefined || value === null) {
            this.unsetRenderProp('smartButton');
        }
        else {
            smartButtonProp.apply(value, (v) => this.setRenderProp('smartButton', v));
        }
    }
    watchSuggestions(value) {
        suggestionsProp.apply(value, (v) => this.setRenderProp('suggestions', v));
    }
    watchStep(value) {
        stepProp.apply(value, (v) => this.setRenderProp('step', v));
    }
    watchSyncValueBySelector(value) {
        this.applySyncValueBySelector(value);
    }
    watchTooltipAlign(value) {
        this.applyTooltipAlign(value);
    }
    watchTouched(value) {
        this.applyTouched(value);
    }
    watchValue(value) {
        var _a;
        inputNumberValueProp.apply(value, (v) => this.setRenderProp('value', v));
        this.formAssociation.setFormAssociatedValue((_a = this.getRenderProp('value')) !== null && _a !== void 0 ? _a : null);
        if (value !== undefined && value !== null) {
            this.valueType = getNumberValueType(value);
        }
    }
    watchVariant(value) {
        variantProp.apply(value, (v) => this.setRenderProp('variant', v));
    }
    getValue() {
        return Promise.resolve(this.remapValue(this.getRenderProp('value')));
    }
    focus(options) {
        return Promise.resolve();
    }
    async click() {
        return Promise.resolve();
    }
    componentWillLoad() {
        this.unsetRenderProp('smartButton');
        this._touched = this._touched === true;
        this.watchAriaDetails(this._ariaDetails);
        this.watchName(this._name);
        this.watchSyncValueBySelector(this._syncValueBySelector);
        this.watchTouched(this._touched);
        this.watchAccessKey(this._accessKey);
        this.watchMsg(this._msg);
        this.watchDisabled(this._disabled);
        this.watchHideMsg(this._hideMsg);
        this.watchHideLabel(this._hideLabel);
        this.watchHint(this._hint);
        this.watchInfoPopover(this._infoPopover);
        this.watchLabel(this._label);
        this.watchShortKey(this._shortKey);
        this.watchSmartButton(this._smartButton);
        this.watchOn(this._on);
        this.watchTooltipAlign(this._tooltipAlign);
        this.watchVariant(this._variant);
        this.watchIcons(this._icons);
        this.watchAutoComplete(this._autoComplete);
        this.watchMax(this._max);
        this.watchMin(this._min);
        this.watchSuggestions(this._suggestions);
        this.watchPlaceholder(this._placeholder);
        this.watchReadOnly(this._readOnly);
        this.watchRequired(this._required);
        this.watchStep(this._step);
        this.watchValue(this._value);
        this.hasValue = Boolean(this.getRenderProp('value'));
    }
    componentDidRender() {
        this.syncFormField();
    }
    disconnectedCallback() {
        this.destroyFormField();
    }
    remapValue(value) {
        return remapNumberValue(value, this.valueType);
    }
    readInputValue() {
        var _a;
        return this.remapValue(parseInputNumberValue((_a = this.ctaRef.el) === null || _a === void 0 ? void 0 : _a.value));
    }
    step(event, direction) {
        var _a, _b, _c;
        if (direction === 'up') {
            (_a = this.ctaRef.el) === null || _a === void 0 ? void 0 : _a.stepUp();
        }
        else {
            (_b = this.ctaRef.el) === null || _b === void 0 ? void 0 : _b.stepDown();
        }
        this._value = this.readInputValue();
        this.handleInput(event, this._value);
        this.handleChange(event, this._value);
        this.hasValue = Boolean(this._value);
        (_c = this.ctaRef.el) === null || _c === void 0 ? void 0 : _c.focus();
    }
    renderStepButton(direction) {
        if (this._disabled || this._readOnly || X('inputNumberButtons', this.host) === 'hide') {
            return null;
        }
        return (h("button", { type: "button", "aria-hidden": "true", tabIndex: -1, class: `${STEP_BUTTON_CLASS} ${STEP_BUTTON_CLASS}-${direction} kol-input-container__smart-button`, onClick: direction === 'up' ? this.handleStepUp : this.handleStepDown, disabled: this._disabled || this._readOnly }, h(IconFC, { icons: direction === 'up' ? 'kolicon-plus' : 'kolicon-minus', label: "" })));
    }
    getInputProps() {
        var _a, _b, _c, _d;
        const id = this.id;
        const accessKey = this.getRenderProp('accessKey');
        const placeholder = this.getRenderProp('placeholder');
        const shortKey = this.getRenderProp('shortKey');
        const suggestions = this.getRenderProp('suggestions');
        const { ariaDescribedBy, hasError } = this.getAria();
        return Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({ id, hideLabel: this.getRenderProp('hideLabel'), label: this.getRenderProp('label'), disabled: this.getRenderProp('disabled'), name: this.getRenderProp('name') || undefined }, (accessKey ? { accessKey } : {})), { value: (_a = this.getRenderProp('value')) !== null && _a !== void 0 ? _a : null, required: this.getRenderProp('required') }), (placeholder !== undefined ? { placeholder } : {})), { autoComplete: this.getRenderProp('autoComplete'), readonly: this.getRenderProp('readOnly'), min: (_b = this.getRenderProp('min')) !== null && _b !== void 0 ? _b : null, max: (_c = this.getRenderProp('max')) !== null && _c !== void 0 ? _c : null, step: (_d = this.getRenderProp('step')) !== null && _d !== void 0 ? _d : null, touched: this.getRenderProp('touched'), msg: this.getRenderProp('msg') }), (shortKey ? { 'aria-keyshortcuts': shortKey } : {})), (suggestions.length > 0 ? { suggestions: (h(SuggestionsFC, { id: id, suggestions: suggestions })) } : {})), { ref: this.ctaRef, type: 'number', onBlur: this.handleNumberBlur, onChange: this.handleNumberChange, onClick: this.handleClick, onFocus: this.handleNumberFocus, onInput: this.handleNumberInput, onKeyDown: this.handleNumberKeyDown, ariaDescribedBy, 'aria-invalid': hasError ? 'true' : undefined });
    }
    render() {
        const disabled = this.getRenderProp('disabled');
        const { startAdornment, endAdornment } = getInputAdornments({
            icons: this.getRenderProp('icons'),
            smartButton: this.getSmartButtonFcProps(this.getRenderProp('smartButton'), disabled),
            startAdornment: this.renderStepButton('down'),
            endAdornment: this.renderStepButton('up'),
        });
        return (h(Host, { key: '633d71799f0a2fde9a6e3d702450fc26e23c9942' }, h(FormFieldFC, Object.assign({ key: '8f5fa79cbf292b1630e1b7e03f768defab06bf77' }, this.getFormFieldProps({
            class: clsx(numberBem(), 'number', {
                'has-value': this.hasValue,
            }),
            accessKey: this.getRenderProp('accessKey') || undefined,
            shortKey: this.getRenderProp('shortKey') || undefined,
            variant: this.getRenderProp('variant'),
            required: this.getRenderProp('required'),
            readOnly: this.getRenderProp('readOnly'),
        })), h(InputContainerFC, { key: 'ea95d533f0c32b837aaa8ba8db3a7be67badef3c', disabled: disabled, msg: this.getRenderProp('msg'), touched: this.getRenderProp('touched'), startAdornment: startAdornment, endAdornment: endAdornment }, h(InputFC, Object.assign({ key: '525ed0013a2d8cb020f2d99198a0989609382bae' }, this.getInputProps()))))));
    }
    get host() { return getElement(this); }
    static get watchers() { return {
        "_accessKey": [{
                "watchAccessKey": 0
            }],
        "_ariaDetails": [{
                "watchAriaDetails": 0
            }],
        "_autoComplete": [{
                "watchAutoComplete": 0
            }],
        "_disabled": [{
                "watchDisabled": 0
            }],
        "_hideMsg": [{
                "watchHideMsg": 0
            }],
        "_hideLabel": [{
                "watchHideLabel": 0
            }],
        "_hint": [{
                "watchHint": 0
            }],
        "_icons": [{
                "watchIcons": 0
            }],
        "_infoPopover": [{
                "watchInfoPopover": 0
            }],
        "_label": [{
                "watchLabel": 0
            }],
        "_max": [{
                "watchMax": 0
            }],
        "_min": [{
                "watchMin": 0
            }],
        "_msg": [{
                "watchMsg": 0
            }],
        "_name": [{
                "watchName": 0
            }],
        "_on": [{
                "watchOn": 0
            }],
        "_placeholder": [{
                "watchPlaceholder": 0
            }],
        "_readOnly": [{
                "watchReadOnly": 0
            }],
        "_required": [{
                "watchRequired": 0
            }],
        "_shortKey": [{
                "watchShortKey": 0
            }],
        "_smartButton": [{
                "watchSmartButton": 0
            }],
        "_suggestions": [{
                "watchSuggestions": 0
            }],
        "_step": [{
                "watchStep": 0
            }],
        "_syncValueBySelector": [{
                "watchSyncValueBySelector": 0
            }],
        "_tooltipAlign": [{
                "watchTooltipAlign": 0
            }],
        "_touched": [{
                "watchTouched": 0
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
], KolInputNumber.prototype, "focus", null);
__decorate([
    delegateClick('ctaRef')
], KolInputNumber.prototype, "click", null);
KolInputNumber.style = {
    default: defaultStyleCss()
};

export { KolInputNumber as kol_input_number };
