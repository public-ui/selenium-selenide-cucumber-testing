/*!
 * KoliBri - The accessible HTML-Standard
 */
import { h, r as registerInstance, H as Host, g as getElement } from './index-Bbr6Os1b.js';
import { _ as __decorate } from './tslib.es6-QNbPBOk5.js';
import { v as validateAccessAndShortKey } from './access-and-short-key-ijzCZfHm.js';
import { h as horizontalIconsProp, g as getInputAdornments, I as InputContainerFC } from './input-container-zXl_6y52.js';
import { f as formFieldBasePropsConfig, B as BaseFormFieldWebComponent, F as FormFieldFC } from './api-D0RNr-zh.js';
import { I as InputFC } from './input-C1YsxnDL.js';
import { i as inputMaxProp, a as inputMinProp, b as inputNumberValueProp, g as getNumberValueType, c as clampRangeValue, r as remapNumberValue } from './number-value-DmOl1z7z.js';
import { a as autoCompleteProp, S as SuggestionsFC } from './suggestions-BsiiaAxK.js';
import './common-BdSzSIXg.js';
import { a as accessKeyProp, d as shortKeyProp, v as variantProp } from './component-DEwcJKDA.js';
import './props-from-config-BOUcpF7e.js';
import { s as stepProp } from './step-CopA0_m7.js';
import { s as suggestionsProp } from './suggestions-CY8BJMOa.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { c as createUniqueId, a as createRelatedUniqueId } from './dev.utils-B0t4rcBV.js';
import { d as delegateFocus, a as delegateClick, c as createCtaRef } from './element-interaction-sGYdEpmv.js';
import { s as submitFormOnEnter } from './controller-CZcQ57AP.js';
import './component-CNgECeRi.js';
import './component-hiabKVP3.js';
import './component-bIIx1x7q.js';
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

const inputRangePropsConfig = {
    required: [...formFieldBasePropsConfig.required],
    optional: [
        ...formFieldBasePropsConfig.optional,
        accessKeyProp,
        autoCompleteProp,
        horizontalIconsProp,
        inputMaxProp,
        inputMinProp,
        inputNumberValueProp,
        shortKeyProp,
        stepProp,
        suggestionsProp,
        variantProp,
    ],
};

const inputRangeBem = bem.forBlock('kol-input-range');
const BEM_CLASS_INPUT_RANGE__INPUT_NUMBER = inputRangeBem('input', { number: true });
const BEM_CLASS_INPUT_RANGE__INPUT_RANGE = inputRangeBem('input', { range: true });
const BEM_CLASS_INPUT_RANGE__INPUTS_WRAPPER = inputRangeBem('inputs-wrapper');
const InputRangeInputsFC = ({ max, min }, children) => (h("div", { class: BEM_CLASS_INPUT_RANGE__INPUTS_WRAPPER, style: { '--kolibri-input-range--input-number--width': `calc(${Math.max(String(max !== null && max !== void 0 ? max : 100).length, String(min !== null && min !== void 0 ? min : 0).length, 4)}ch + 2em)` } }, children));

const defaultStyleCss = () => `@charset "UTF-8";  @layer kol-a11y, kol-global, kol-component, kol-theme-global, kol-theme-component, kol-forced-colors, kol-theme-forced-colors;     @layer kol-a11y {   :host {          --a11y-min-size: max(calc(44 * 1rem / var(--kolibri-root-font-size, 16)), 44px);          --kol-a11y-font-color: black;     --kol-a11y-background-color: white;     color: var(--kol-a11y-font-color);     background-color: var(--kol-a11y-background-color);          --kol-a11y-font-family: Verdana;     font-family: var(--kol-a11y-font-family);          letter-spacing: inherit;          word-spacing: inherit;          text-align: left;   }   * {          hyphens: auto;          word-break: break-word;   }                  button,   .kol-input .input {     min-width: var(--a11y-min-size);     min-height: var(--a11y-min-size);   }      a,   button,   h1,   h2,   h3,   h4,   h5,   h6,   input,   option,   select,   textarea {          color: inherit;          font-family: inherit;          font-size: inherit;          letter-spacing: inherit;          word-spacing: inherit;   }      .visually-hidden {          position: fixed !important;     top: 0;     left: 0;     width: 1px;     height: 1px;     margin: 0 !important;     padding: 0 !important;     overflow: hidden;     white-space: nowrap;     border: 0;     clip-path: inset(50%);   } }  @layer kol-forced-colors {   @media (forced-colors: active) {     .kol-button__text {       color: ButtonText;       background-color: ButtonFace;       border: 2px solid ButtonBorder;     }     .kol-button--disabled .kol-button__text {       color: GrayText;       border-color: GrayText;     }          .kol-link__interactive-element[aria-disabled=true],     .kol-accordion__heading[aria-disabled=true],     .kol-details__heading[aria-disabled=true] {       color: GrayText;     }     .kol-link__interactive-element[aria-disabled=true] .kol-icon,     .kol-link__interactive-element[aria-disabled=true] .kol-span__label,     .kol-accordion__heading[aria-disabled=true] .kol-icon,     .kol-accordion__heading[aria-disabled=true] .kol-span__label,     .kol-details__heading[aria-disabled=true] .kol-icon,     .kol-details__heading[aria-disabled=true] .kol-span__label {       color: GrayText;     }     input:disabled,     select:disabled,     textarea:disabled {       color: GrayText;       border-color: GrayText;     }     .kol-card,     .kol-dialog,     .kol-modal {       color: CanvasText;       background-color: Canvas;       border: 1px solid ButtonBorder;     }          .kol-meter meter {       background-color: Canvas;       border-color: CanvasText;     }     .kol-meter meter::-webkit-meter-bar {       background-color: Canvas;       border-color: CanvasText;     }     .kol-meter meter::-webkit-meter-optimum-value,     .kol-meter meter::-webkit-meter-suboptimum-value,     .kol-meter meter::-webkit-meter-even-less-good-value {       background-color: CanvasText;     }     .kol-meter meter::-moz-meter-bar {       background-color: CanvasText;     }     .kol-pagination__button--selected .kol-button {       opacity: 1;     }     .kol-pagination__button--selected .kol-button__text {       color: SelectedItemText;       background-color: SelectedItem;     }          .kol-button__interactive-element:focus-visible,     .kol-link__interactive-element:focus-visible {       outline: 2px solid Highlight;       outline-offset: 2px;     }   } } @layer kol-global {      :is(a, button) {     background-color: transparent;     width: 100%;     margin: 0;     padding: 0;     border: none;        }      [hidden] {     display: none !important;   }   .badge-text-hint {     color: black;     background-color: white;   } } @layer kol-global {   :host {          max-width: 100%;     font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));   }   * {          box-sizing: border-box;   }   .kol-span {          display: flex;     flex-flow: column;     align-items: center;     justify-content: center;        }   .kol-span__container {     display: flex;     align-items: center;   }   a,   button {     cursor: pointer;   }      button:disabled {     color: unset;   }      .disabled label,   .disabled:focus-within label,   [aria-disabled=true],   [aria-disabled=true]:focus,   [disabled]:where(:not(fieldset)),   [disabled]:where(:not(fieldset)):focus {     outline: none;     cursor: not-allowed;   }   [aria-disabled=true]:focus .kol-span,   [disabled]:focus .kol-span {     outline: none !important;   }   .hastooltip {     z-index: 900 !important;   } } @layer kol-component {   :host {     display: block;   } } @font-face {   font-family: "kolicons";   src: url("kolicons.eot?t=1794998877659");    src: url("kolicons.eot?t=1794998877659#iefix") format("embedded-opentype"), url("kolicons.woff2?t=1794998877659") format("woff2"), url("kolicons.woff?t=1794998877659") format("woff"), url("kolicons.ttf?t=1794998877659") format("truetype"), url("kolicons.svg?t=1794998877659#kolicons") format("svg");  } @layer kol-component {   [class^=kolicon-], [class*=" kolicon-"] {     font-family: "kolicons";     font-style: normal;     font-weight: 400;     line-height: 1em;     -webkit-font-smoothing: antialiased;     -moz-osx-font-smoothing: grayscale;   }   .kolicon-alert-error::before {     content: "\\ea01";   }   .kolicon-alert-info::before {     content: "\\ea02";   }   .kolicon-alert-success::before {     content: "\\ea03";   }   .kolicon-alert-warning::before {     content: "\\ea04";   }   .kolicon-check::before {     content: "\\ea05";   }   .kolicon-chevron-double-left::before {     content: "\\ea06";   }   .kolicon-chevron-double-right::before {     content: "\\ea07";   }   .kolicon-chevron-down::before {     content: "\\ea08";   }   .kolicon-chevron-left::before {     content: "\\ea09";   }   .kolicon-chevron-right::before {     content: "\\ea0a";   }   .kolicon-chevron-up::before {     content: "\\ea0b";   }   .kolicon-cogwheel::before {     content: "\\ea0c";   }   .kolicon-cross::before {     content: "\\ea0d";   }   .kolicon-eye-closed::before {     content: "\\ea0e";   }   .kolicon-eye::before {     content: "\\ea0f";   }   .kolicon-house::before {     content: "\\ea10";   }   .kolicon-kolibri::before {     content: "\\ea11";   }   .kolicon-link-external::before {     content: "\\ea12";   }   .kolicon-link::before {     content: "\\ea13";   }   .kolicon-minus::before {     content: "\\ea14";   }   .kolicon-pin-pinned::before {     content: "\\ea15";   }   .kolicon-pin-unpinned::before {     content: "\\ea16";   }   .kolicon-plus::before {     content: "\\ea17";   }   .kolicon-settings::before {     content: "\\ea18";   }   .kolicon-sort-asc::before {     content: "\\ea19";   }   .kolicon-sort-desc::before {     content: "\\ea1a";   }   .kolicon-sort-neutral::before {     content: "\\ea1b";   }   .kolicon-up::before {     content: "\\ea1c";   }   .kolicon-version::before {     content: "\\ea1d";   } } @layer kol-component {   .kol-icon {     color: inherit;     display: inline-block;     font-size: inherit;     font-weight: inherit;     line-height: inherit;   }   .kol-tooltip {     display: contents;   }   .kol-tooltip__floating {     opacity: 0;     display: none;     position: fixed;          top: 0;     left: 0;          width: var(--kol-tooltip-width, max-content);     min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));     max-width: 90vw;     max-height: 90vh;     animation-direction: normal;          animation-duration: var(--kolibri-tooltip-animation-duration, 250ms);     animation-fill-mode: forwards;     animation-iteration-count: 1;     animation-timing-function: ease-in;   }   .kol-tooltip__floating.hide {     animation-name: hideTooltip;   }   .kol-tooltip__floating.show {     animation-name: showTooltip;   }   .kol-tooltip__arrow {     transform: rotate(45deg);     color: black;     background-color: white;     position: absolute;     z-index: 999;     width: calc(10 * 1rem / var(--kolibri-root-font-size, 16));     height: calc(10 * 1rem / var(--kolibri-root-font-size, 16));   }   .kol-tooltip__content {     color: black;     background-color: white;     position: relative;     z-index: 1000;   }   @keyframes hideTooltip {     0% {       opacity: 1;     }     100% {       opacity: 0;       display: none;     }   }   @keyframes showTooltip {     0% {       opacity: 0;     }     100% {       opacity: 1;     }   } }   @layer kol-component {   .kol-button {     background-color: transparent;     display: inline-block;     width: 100%;     min-width: var(--a11y-min-size);     min-height: var(--a11y-min-size);     margin: 0;     padding: 0;          text-align: center;        }   .kol-button__interactive-element {     border-style: none;     display: block;     border-width: medium;          font-weight: inherit;     font-style: inherit;     text-align: inherit;   }   .kol-button {        }   .kol-button__tooltip {     height: 0;   }   .kol-alert .kol-icon {     color: inherit;     display: inline-block;     font-size: inherit;     font-weight: inherit;     line-height: inherit;   }   .kol-alert :host {     display: inline-block;   }   .kol-alert .kol-button {     display: flex;     height: 100%;     min-height: var(--a11y-min-size);     text-decoration-line: none;        }   .kol-alert .kol-button__interactive-element {     display: flex;     flex: 1;     text-align: left;     text-decoration-line: none;        }   .kol-alert .kol-button__interactive-element::before {     content: "​";   }   .kol-alert .kol-button__text {     flex: 1 0 100%;   }   .kol-alert .kol-button {        }   .kol-alert .kol-button__tooltip {     height: 0;   }   .kol-alert .kol-button--external-link > .kolicon-link-external::before {     content: none;   }   .kol-alert .kol-button--external-link .kol-button__interactive-element > .kolicon-link-external::before {     content: none;   }   .kol-alert {     display: grid;     grid-template-areas: "icon heading close" "icon content close";     grid-template-columns: min-content 1fr min-content;     grid-template-rows: min-content min-content;   }   .kol-alert__icon {     grid-area: icon;   }   .kol-alert__heading {     grid-area: heading;   }   .kol-alert__closer {          outline: transparent solid calc(1 * 1rem / var(--kolibri-root-font-size, 16));     grid-area: close;   }   .kol-alert__content {     grid-area: content;   }   .kol-form-field .kol-popover-button {          display: inline;   }   .kol-form-field .kol-popover-button__popover {     margin: 0;     padding: 0;     border: 0;   }   .kol-form-field .kol-popover-button--open .kol-button__tooltip {     display: none;   }   .kol-form-field .kol-popover-button--inline {     display: inline-block;        }   .kol-form-field .kol-popover-button--inline .kol-button,   .kol-form-field .kol-popover-button--inline .kol-button .kol-button__interactive-element {     min-width: 0;     min-height: 1em;   }   .kol-form-field .kol-popover {     opacity: 0;     transition: 0.2s ease-out opacity;   }   .kol-form-field .kol-popover-button--open .kol-popover-button__popover {     opacity: 1;   }   .kol-form-field {     display: grid;   }   .kol-form-field:not(.kol-form-field--disabled) .kol-form-field__label {     cursor: pointer;   }   .kol-form-field__label {     display: flex;   }   .kol-form-field__label-text {     flex-flow: row;     align-items: flex-start;     justify-content: flex-start;   }   .kol-form-field--required .kol-form-field__label-text:has(.kol-span__slot[hidden]) .kol-span__label::after, .kol-form-field--required:not(:has(.kol-form-field__label--legend)) .kol-form-field__input .kol-tooltip__content .kol-span__label::after {     content: "*"/"";   }   .kol-input-container {     background-color: transparent;     display: grid;     position: relative;     width: 100%;     min-width: var(--a11y-min-size);     min-height: var(--a11y-min-size);     align-items: center;     grid-template-columns: 1fr;   }   .kol-input-container:has(> .kol-input-container__adornment--start) {     grid-template-columns: auto 1fr auto;   }   .kol-input-container__container {     position: relative;     z-index: 1;   }   .kol-input-container__adornment {     display: flex;     align-items: center;   }   .kol-input-container__adornment .kol-icon {     display: grid;     place-items: center;   }   .kol-input {     background-color: transparent;     width: 100%;     min-width: var(--a11y-min-size);   }   .kol-input-range__inputs-wrapper {     display: flex;     flex-grow: 1;     flex-direction: row;     flex-wrap: wrap;     align-items: center;   }   .kol-input-range__input--number {     width: var(--kolibri-input-range--input-number--width);     text-align: right;   }   .kol-input-range__input--range {     background-color: white;     display: inline-block;          width: 0;     min-width: calc(128 * 1rem / var(--kolibri-root-font-size, 16));     height: calc(8 * 1rem / var(--kolibri-root-font-size, 16));     margin: 0;     padding: 0;     flex-grow: 1;     line-height: 1.5;     appearance: none;     border: 1px solid black;   }   .kol-input-range__input:not(:disabled).kol-input-range__input--range::-webkit-slider-thumb {     cursor: pointer;   }   .kol-input-range__input--range::-webkit-slider-thumb {     background-color: black;     border-radius: 20px;     width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));     height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));     -webkit-appearance: none;   }   @media (prefers-contrast: more) or (forced-colors: active) {     .kol-input-range__input--range::-webkit-slider-thumb {       outline: 1px solid currentColor;     }   }   .kol-input-range__input:not(:disabled).kol-input-range__input--range::-moz-range-thumb {     cursor: pointer;   }   .kol-input-range__input--range::-moz-range-thumb {     background-color: black;     border-radius: 20px;     width: calc(20 * 1rem / var(--kolibri-root-font-size, 16));     height: calc(20 * 1rem / var(--kolibri-root-font-size, 16));     -moz-appearance: none;   } }`;

const KolInputRange = class extends BaseFormFieldWebComponent {
    constructor(hostRef) {
        super();
        if (new.target === KolInputRange)
            registerInstance(this, hostRef);
        this.id = createUniqueId('input-range');
        this.infoPopoverOpen = false;
        this.inputHasFocus = false;
        this.ctaRef = createCtaRef();
        this.valueIsNumberString = false;
        this.propsConfig = inputRangePropsConfig;
        this._accessKey = undefined;
        this._ariaDetails = undefined;
        this._autoComplete = 'off';
        this._disabled = false;
        this._hideMsg = false;
        this._hideLabel = false;
        this._hint = '';
        this._icons = undefined;
        this._infoPopover = undefined;
        this._max = 100;
        this._min = 0;
        this._msg = undefined;
        this._name = undefined;
        this._on = undefined;
        this._shortKey = undefined;
        this._step = undefined;
        this._suggestions = undefined;
        this._syncValueBySelector = undefined;
        this._tooltipAlign = 'top';
        this._touched = false;
        this._value = undefined;
        this._variant = undefined;
        this.handleRangeInput = (event) => {
            const target = event.target;
            const value = this.readValue(target.value);
            if (target === this.rangeRef) {
                this._value = value;
            }
            else if (this.rangeRef && Number.isFinite(Number(value))) {
                this.rangeRef.value = String(value);
            }
            this.handleInput(event, value);
        };
        this.handleRangeChange = (event) => {
            const value = this.readValue(event.target.value);
            this._value = value;
            this.handleChange(event, value);
        };
        this.handleNumberKeyDown = (event) => {
            this.handleKeyDown(event);
            submitFormOnEnter(event, { form: this.host, ref: this.ctaRef.el });
        };
        this.setRangeRef = (element) => {
            if (element) {
                this.rangeRef = element;
            }
        };
        this.initFormAssociation('range', this._name);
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
    watchShortKey(value) {
        shortKeyProp.apply(value, (v) => this.setRenderProp('shortKey', v));
        validateAccessAndShortKey(this._accessKey, value);
    }
    watchStep(value) {
        stepProp.apply(value, (v) => this.setRenderProp('step', v));
    }
    watchSuggestions(value) {
        suggestionsProp.apply(value, (v) => this.setRenderProp('suggestions', v));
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
        if (value !== undefined) {
            this.valueIsNumberString = getNumberValueType(value) === 'NumberString';
        }
    }
    watchVariant(value) {
        variantProp.apply(value, (v) => this.setRenderProp('variant', v));
    }
    getValue() {
        if (this.ctaRef.el !== undefined) {
            return Promise.resolve(this.readValue(this.ctaRef.el.value));
        }
        return Promise.resolve(undefined);
    }
    focus(options) {
        return Promise.resolve();
    }
    click() {
        return Promise.resolve();
    }
    componentWillLoad() {
        this.setRenderProp('min', 0);
        this.setRenderProp('max', 100);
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
        this.watchOn(this._on);
        this.watchTooltipAlign(this._tooltipAlign);
        this.watchVariant(this._variant);
        this.watchIcons(this._icons);
        this.watchAutoComplete(this._autoComplete);
        this.watchMax(this._max);
        this.watchMin(this._min);
        this.watchStep(this._step);
        this.watchSuggestions(this._suggestions);
        this.watchValue(this._value);
    }
    componentDidLoad() {
        var _a;
        if (!this._value && ((_a = this.rangeRef) === null || _a === void 0 ? void 0 : _a.value)) {
            this._value = parseFloat(this.rangeRef.value);
        }
    }
    componentDidRender() {
        this.syncFormField();
    }
    disconnectedCallback() {
        this.destroyFormField();
    }
    readValue(raw) {
        var _a;
        const value = clampRangeValue(raw, this.getRenderProp('min'), this.getRenderProp('max'));
        return (_a = remapNumberValue(value, this.valueIsNumberString ? 'NumberString' : 'number')) !== null && _a !== void 0 ? _a : value;
    }
    getSharedInputProps() {
        var _a, _b, _c, _d;
        const accessKey = this.getRenderProp('accessKey');
        const shortKey = this.getRenderProp('shortKey');
        return Object.assign(Object.assign(Object.assign(Object.assign({ id: this.id, hideLabel: this.getRenderProp('hideLabel'), label: this.getRenderProp('label'), disabled: this.getRenderProp('disabled'), name: undefined }, (accessKey ? { accessKey } : {})), { value: (_a = this.getRenderProp('value')) !== null && _a !== void 0 ? _a : null, autoComplete: this.getRenderProp('autoComplete'), min: (_b = this.getRenderProp('min')) !== null && _b !== void 0 ? _b : null, max: (_c = this.getRenderProp('max')) !== null && _c !== void 0 ? _c : null, step: (_d = this.getRenderProp('step')) !== null && _d !== void 0 ? _d : null, touched: this.getRenderProp('touched'), msg: this.getRenderProp('msg') }), (shortKey ? { 'aria-keyshortcuts': shortKey } : {})), { onBlur: this.handleBlur, onChange: this.handleRangeChange, onClick: this.handleClick, onFocus: this.handleFocus, onInput: this.handleRangeInput, onKeyDown: this.handleKeyDown });
    }
    render() {
        const disabled = this.getRenderProp('disabled');
        const name = this.getRenderProp('name');
        const min = this.getRenderProp('min');
        const max = this.getRenderProp('max');
        const suggestions = this.getRenderProp('suggestions');
        const hasSuggestions = suggestions.length > 0;
        const list = hasSuggestions ? createRelatedUniqueId(this.id, 'list') : undefined;
        const shared = this.getSharedInputProps();
        const { ariaDescribedBy, hasError } = this.getAria();
        const ariaInvalid = hasError ? 'true' : undefined;
        const { startAdornment, endAdornment } = getInputAdornments({ icons: this.getRenderProp('icons') });
        return (h(Host, { key: '33ca7883c15dd0f3f586e86ffd7dc37a935a5f55' }, h(FormFieldFC, Object.assign({ key: '54f2bf977693fcab734c72869173cae429634352' }, this.getFormFieldProps({
            class: 'kol-input-range range',
            accessKey: this.getRenderProp('accessKey') || undefined,
            shortKey: this.getRenderProp('shortKey') || undefined,
            variant: this.getRenderProp('variant'),
        })), h(InputContainerFC, { key: '8d6325bb3aae8b11bf039659e79fd3408251550b', disabled: disabled, msg: this.getRenderProp('msg'), touched: this.getRenderProp('touched'), startAdornment: startAdornment, endAdornment: endAdornment }, h(InputRangeInputsFC, { key: '79f44d08ab2bf23009a193fa45bed001cbe02d40', max: max, min: min }, h(InputFC, Object.assign({ key: '322eb34d3d5235fcc95aad49f3e9bcd3ae1155d3' }, shared, { class: BEM_CLASS_INPUT_RANGE__INPUT_RANGE, name: name ? `${name}-range` : undefined, list: list, type: "range", tabIndex: -1, id: undefined, accessKey: undefined, "aria-hidden": "true", ref: this.setRangeRef, ariaDescribedBy: ariaDescribedBy, "aria-invalid": ariaInvalid })), h(InputFC, Object.assign({ key: 'c2aef5eb5883a1e71f4663e36a074e76464d3d35' }, shared, { class: BEM_CLASS_INPUT_RANGE__INPUT_NUMBER, name: name ? `${name}-number` : undefined, list: list, type: "number", ref: this.ctaRef, onKeyDown: this.handleNumberKeyDown, ariaDescribedBy: ariaDescribedBy, "aria-invalid": ariaInvalid }))), hasSuggestions && h(SuggestionsFC, { key: '0c8cd329f52708c644cf72b1db36dc2848b50e49', id: this.id, suggestions: suggestions })))));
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
        "_shortKey": [{
                "watchShortKey": 0
            }],
        "_step": [{
                "watchStep": 0
            }],
        "_suggestions": [{
                "watchSuggestions": 0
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
], KolInputRange.prototype, "focus", null);
__decorate([
    delegateClick('ctaRef')
], KolInputRange.prototype, "click", null);
KolInputRange.style = {
    default: defaultStyleCss()
};

export { KolInputRange as kol_input_range };
