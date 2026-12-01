/*!
 * KoliBri - The accessible HTML-Standard
 */
import { r as registerInstance, h, H as Host, g as getElement } from './index-Bbr6Os1b.js';
import { _ as __decorate } from './tslib.es6-QNbPBOk5.js';
import { t as translate } from './i18n-BLkzMf6D.js';
import { B as ButtonFC } from './component-CNgECeRi.js';
import { c as createButtonItem } from './item-hsQoejqZ.js';
import { F as FormFieldFC } from './api-D0RNr-zh.js';
import { I as InputFC } from './input-C1YsxnDL.js';
import { I as InputContainerFC } from './input-container-zXl_6y52.js';
import './common-BdSzSIXg.js';
import { c as createPropDefinition, b as normalizeString, i as isEnumOption, e as clsx } from './props-from-config-BOUcpF7e.js';
import { s as spellCheckProp } from './spell-check-hy6xFhmT.js';
import { s as suggestionsProp } from './suggestions-CY8BJMOa.js';
import { t as textInputBasePropsConfig, B as BaseTextInputWebComponent } from './base-web-component-DP9_OPgV.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { c as createUniqueId } from './dev.utils-B0t4rcBV.js';
import { d as delegateFocus, a as delegateClick } from './element-interaction-sGYdEpmv.js';
import { c as createEventWithTarget, K as KolEvent } from './events-CRHxtwup.js';
import './i18n-BRgvVqCf.js';
import './component-DEwcJKDA.js';
import './validators-BgDmq-Qt.js';
import './component-B8UMedaK.js';
import './component-hiabKVP3.js';
import './component-bIIx1x7q.js';
import './disabled-B2o4Ctgy.js';
import './id-Bh4FF8c0.js';
import './label-with-expert-slot-D1tpX9DI.js';
import './label-hints-CZGo9ZD5.js';
import './controller-CZcQ57AP.js';
import './component-names-Dhbtt0mX.js';
import './base-web-component-CYPdDdRn.js';
import './behavior-B6y5Gofe.js';
import './tooltip-open-tracking-D3tCiiGP.js';
import './label-lang-segment-C5LYGOHt.js';
import './resolve-props-DAVb5BM3.js';
import './aria-labelledby-DqJY_4G-.js';
import './behavior-DlH8byIw.js';
import './bootstrap-Bp7i4RJQ.js';
import './item-Dms_59sU.js';
import './component-CSsUaL_h.js';
import './component-ZdHnXLLI.js';
import './Heading-BubZbykM.js';
import './suggestions-BsiiaAxK.js';
import './placeholder-DlHbiVjz.js';
import './read-only-DSBWEPED.js';
import './required-xw5BBPvV.js';
import './smart-button-CQps8AlL.js';
import './value-string-Dy8zJxlP.js';
import './access-and-short-key-ijzCZfHm.js';
import './behavior-BJR8CKBx.js';
import './element-focus-BIRmGg5W.js';

const inputTextTypeOptions = ['text', 'search', 'url', 'tel'];

function normalizeInputTextType(value) {
    const str = normalizeString(value);
    if (isEnumOption(str, inputTextTypeOptions)) {
        return str;
    }
    throw new Error(`Invalid input text type: ${str}`);
}
const inputTextTypeProp = createPropDefinition('type', 'text', normalizeInputTextType);

const inputTextPropsConfig = {
    required: [...textInputBasePropsConfig.required],
    optional: [...textInputBasePropsConfig.optional, inputTextTypeProp, spellCheckProp, suggestionsProp],
};

const defaultStyleCss = () => `@charset "UTF-8";  @layer kol-a11y, kol-global, kol-component, kol-theme-global, kol-theme-component, kol-forced-colors, kol-theme-forced-colors;     @layer kol-a11y {   :host {          --a11y-min-size: max(calc(44 * 1rem / var(--kolibri-root-font-size, 16)), 44px);          --kol-a11y-font-color: black;     --kol-a11y-background-color: white;     color: var(--kol-a11y-font-color);     background-color: var(--kol-a11y-background-color);          --kol-a11y-font-family: Verdana;     font-family: var(--kol-a11y-font-family);          letter-spacing: inherit;          word-spacing: inherit;          text-align: left;   }   * {          hyphens: auto;          word-break: break-word;   }                  button,   .kol-input .input {     min-width: var(--a11y-min-size);     min-height: var(--a11y-min-size);   }      a,   button,   h1,   h2,   h3,   h4,   h5,   h6,   input,   option,   select,   textarea {          color: inherit;          font-family: inherit;          font-size: inherit;          letter-spacing: inherit;          word-spacing: inherit;   }      .visually-hidden {          position: fixed !important;     top: 0;     left: 0;     width: 1px;     height: 1px;     margin: 0 !important;     padding: 0 !important;     overflow: hidden;     white-space: nowrap;     border: 0;     clip-path: inset(50%);   } }  @layer kol-forced-colors {   @media (forced-colors: active) {     .kol-button__text {       color: ButtonText;       background-color: ButtonFace;       border: 2px solid ButtonBorder;     }     .kol-button--disabled .kol-button__text {       color: GrayText;       border-color: GrayText;     }          .kol-link__interactive-element[aria-disabled=true],     .kol-accordion__heading[aria-disabled=true],     .kol-details__heading[aria-disabled=true] {       color: GrayText;     }     .kol-link__interactive-element[aria-disabled=true] .kol-icon,     .kol-link__interactive-element[aria-disabled=true] .kol-span__label,     .kol-accordion__heading[aria-disabled=true] .kol-icon,     .kol-accordion__heading[aria-disabled=true] .kol-span__label,     .kol-details__heading[aria-disabled=true] .kol-icon,     .kol-details__heading[aria-disabled=true] .kol-span__label {       color: GrayText;     }     input:disabled,     select:disabled,     textarea:disabled {       color: GrayText;       border-color: GrayText;     }     .kol-card,     .kol-dialog,     .kol-modal {       color: CanvasText;       background-color: Canvas;       border: 1px solid ButtonBorder;     }          .kol-meter meter {       background-color: Canvas;       border-color: CanvasText;     }     .kol-meter meter::-webkit-meter-bar {       background-color: Canvas;       border-color: CanvasText;     }     .kol-meter meter::-webkit-meter-optimum-value,     .kol-meter meter::-webkit-meter-suboptimum-value,     .kol-meter meter::-webkit-meter-even-less-good-value {       background-color: CanvasText;     }     .kol-meter meter::-moz-meter-bar {       background-color: CanvasText;     }     .kol-pagination__button--selected .kol-button {       opacity: 1;     }     .kol-pagination__button--selected .kol-button__text {       color: SelectedItemText;       background-color: SelectedItem;     }          .kol-button__interactive-element:focus-visible,     .kol-link__interactive-element:focus-visible {       outline: 2px solid Highlight;       outline-offset: 2px;     }   } } @layer kol-global {      :is(a, button) {     background-color: transparent;     width: 100%;     margin: 0;     padding: 0;     border: none;        }      [hidden] {     display: none !important;   }   .badge-text-hint {     color: black;     background-color: white;   } } @layer kol-global {   :host {          max-width: 100%;     font-size: calc(16 * 1rem / var(--kolibri-root-font-size, 16));   }   * {          box-sizing: border-box;   }   .kol-span {          display: flex;     flex-flow: column;     align-items: center;     justify-content: center;        }   .kol-span__container {     display: flex;     align-items: center;   }   a,   button {     cursor: pointer;   }      button:disabled {     color: unset;   }      .disabled label,   .disabled:focus-within label,   [aria-disabled=true],   [aria-disabled=true]:focus,   [disabled]:where(:not(fieldset)),   [disabled]:where(:not(fieldset)):focus {     outline: none;     cursor: not-allowed;   }   [aria-disabled=true]:focus .kol-span,   [disabled]:focus .kol-span {     outline: none !important;   }   .hastooltip {     z-index: 900 !important;   } } @layer kol-component {   :host {     display: block;   } } @font-face {   font-family: "kolicons";   src: url("kolicons.eot?t=1794998877659");    src: url("kolicons.eot?t=1794998877659#iefix") format("embedded-opentype"), url("kolicons.woff2?t=1794998877659") format("woff2"), url("kolicons.woff?t=1794998877659") format("woff"), url("kolicons.ttf?t=1794998877659") format("truetype"), url("kolicons.svg?t=1794998877659#kolicons") format("svg");  } @layer kol-component {   [class^=kolicon-], [class*=" kolicon-"] {     font-family: "kolicons";     font-style: normal;     font-weight: 400;     line-height: 1em;     -webkit-font-smoothing: antialiased;     -moz-osx-font-smoothing: grayscale;   }   .kolicon-alert-error::before {     content: "\\ea01";   }   .kolicon-alert-info::before {     content: "\\ea02";   }   .kolicon-alert-success::before {     content: "\\ea03";   }   .kolicon-alert-warning::before {     content: "\\ea04";   }   .kolicon-check::before {     content: "\\ea05";   }   .kolicon-chevron-double-left::before {     content: "\\ea06";   }   .kolicon-chevron-double-right::before {     content: "\\ea07";   }   .kolicon-chevron-down::before {     content: "\\ea08";   }   .kolicon-chevron-left::before {     content: "\\ea09";   }   .kolicon-chevron-right::before {     content: "\\ea0a";   }   .kolicon-chevron-up::before {     content: "\\ea0b";   }   .kolicon-cogwheel::before {     content: "\\ea0c";   }   .kolicon-cross::before {     content: "\\ea0d";   }   .kolicon-eye-closed::before {     content: "\\ea0e";   }   .kolicon-eye::before {     content: "\\ea0f";   }   .kolicon-house::before {     content: "\\ea10";   }   .kolicon-kolibri::before {     content: "\\ea11";   }   .kolicon-link-external::before {     content: "\\ea12";   }   .kolicon-link::before {     content: "\\ea13";   }   .kolicon-minus::before {     content: "\\ea14";   }   .kolicon-pin-pinned::before {     content: "\\ea15";   }   .kolicon-pin-unpinned::before {     content: "\\ea16";   }   .kolicon-plus::before {     content: "\\ea17";   }   .kolicon-settings::before {     content: "\\ea18";   }   .kolicon-sort-asc::before {     content: "\\ea19";   }   .kolicon-sort-desc::before {     content: "\\ea1a";   }   .kolicon-sort-neutral::before {     content: "\\ea1b";   }   .kolicon-up::before {     content: "\\ea1c";   }   .kolicon-version::before {     content: "\\ea1d";   } } @layer kol-component {   .kol-icon {     color: inherit;     display: inline-block;     font-size: inherit;     font-weight: inherit;     line-height: inherit;   }   .kol-tooltip {     display: contents;   }   .kol-tooltip__floating {     opacity: 0;     display: none;     position: fixed;          top: 0;     left: 0;          width: var(--kol-tooltip-width, max-content);     min-width: calc(8 * 1rem / var(--kolibri-root-font-size, 16));     max-width: 90vw;     max-height: 90vh;     animation-direction: normal;          animation-duration: var(--kolibri-tooltip-animation-duration, 250ms);     animation-fill-mode: forwards;     animation-iteration-count: 1;     animation-timing-function: ease-in;   }   .kol-tooltip__floating.hide {     animation-name: hideTooltip;   }   .kol-tooltip__floating.show {     animation-name: showTooltip;   }   .kol-tooltip__arrow {     transform: rotate(45deg);     color: black;     background-color: white;     position: absolute;     z-index: 999;     width: calc(10 * 1rem / var(--kolibri-root-font-size, 16));     height: calc(10 * 1rem / var(--kolibri-root-font-size, 16));   }   .kol-tooltip__content {     color: black;     background-color: white;     position: relative;     z-index: 1000;   }   @keyframes hideTooltip {     0% {       opacity: 1;     }     100% {       opacity: 0;       display: none;     }   }   @keyframes showTooltip {     0% {       opacity: 0;     }     100% {       opacity: 1;     }   } }   @layer kol-component {   .kol-button {     background-color: transparent;     display: inline-block;     width: 100%;     min-width: var(--a11y-min-size);     min-height: var(--a11y-min-size);     margin: 0;     padding: 0;          text-align: center;        }   .kol-button__interactive-element {     border-style: none;     display: block;     border-width: medium;          font-weight: inherit;     font-style: inherit;     text-align: inherit;   }   .kol-button {        }   .kol-button__tooltip {     height: 0;   }   .kol-alert .kol-icon {     color: inherit;     display: inline-block;     font-size: inherit;     font-weight: inherit;     line-height: inherit;   }   .kol-alert :host {     display: inline-block;   }   .kol-alert .kol-button {     display: flex;     height: 100%;     min-height: var(--a11y-min-size);     text-decoration-line: none;        }   .kol-alert .kol-button__interactive-element {     display: flex;     flex: 1;     text-align: left;     text-decoration-line: none;        }   .kol-alert .kol-button__interactive-element::before {     content: "​";   }   .kol-alert .kol-button__text {     flex: 1 0 100%;   }   .kol-alert .kol-button {        }   .kol-alert .kol-button__tooltip {     height: 0;   }   .kol-alert .kol-button--external-link > .kolicon-link-external::before {     content: none;   }   .kol-alert .kol-button--external-link .kol-button__interactive-element > .kolicon-link-external::before {     content: none;   }   .kol-alert {     display: grid;     grid-template-areas: "icon heading close" "icon content close";     grid-template-columns: min-content 1fr min-content;     grid-template-rows: min-content min-content;   }   .kol-alert__icon {     grid-area: icon;   }   .kol-alert__heading {     grid-area: heading;   }   .kol-alert__closer {          outline: transparent solid calc(1 * 1rem / var(--kolibri-root-font-size, 16));     grid-area: close;   }   .kol-alert__content {     grid-area: content;   }   .kol-form-field .kol-popover-button {          display: inline;   }   .kol-form-field .kol-popover-button__popover {     margin: 0;     padding: 0;     border: 0;   }   .kol-form-field .kol-popover-button--open .kol-button__tooltip {     display: none;   }   .kol-form-field .kol-popover-button--inline {     display: inline-block;        }   .kol-form-field .kol-popover-button--inline .kol-button,   .kol-form-field .kol-popover-button--inline .kol-button .kol-button__interactive-element {     min-width: 0;     min-height: 1em;   }   .kol-form-field .kol-popover {     opacity: 0;     transition: 0.2s ease-out opacity;   }   .kol-form-field .kol-popover-button--open .kol-popover-button__popover {     opacity: 1;   }   .kol-form-field {     display: grid;   }   .kol-form-field:not(.kol-form-field--disabled) .kol-form-field__label {     cursor: pointer;   }   .kol-form-field__label {     display: flex;   }   .kol-form-field__label-text {     flex-flow: row;     align-items: flex-start;     justify-content: flex-start;   }   .kol-form-field--required .kol-form-field__label-text:has(.kol-span__slot[hidden]) .kol-span__label::after, .kol-form-field--required:not(:has(.kol-form-field__label--legend)) .kol-form-field__input .kol-tooltip__content .kol-span__label::after {     content: "*"/"";   }   .kol-input-container {     background-color: transparent;     display: grid;     position: relative;     width: 100%;     min-width: var(--a11y-min-size);     min-height: var(--a11y-min-size);     align-items: center;     grid-template-columns: 1fr;   }   .kol-input-container:has(> .kol-input-container__adornment--start) {     grid-template-columns: auto 1fr auto;   }   .kol-input-container__container {     position: relative;     z-index: 1;   }   .kol-input-container__adornment {     display: flex;     align-items: center;   }   .kol-input-container__adornment .kol-icon {     display: grid;     place-items: center;   }   .kol-input {     background-color: transparent;     width: 100%;     min-width: var(--a11y-min-size);   }   input[type=search]::-webkit-search-cancel-button {     display: none;   }   .kol-input-text__clear-button--hidden {     display: none;   } }`;

const textBem = bem.forBlock('kol-input-text');
const KolInputText = class extends BaseTextInputWebComponent {
    constructor(hostRef) {
        super();
        if (new.target === KolInputText)
            registerInstance(this, hostRef);
        this.id = createUniqueId('input-text');
        this.infoPopoverOpen = false;
        this.inputHasFocus = false;
        this.clearButton = createButtonItem(() => this.host);
        this.translateClearSearch = translate('kol-clear-search');
        this.propsConfig = inputTextPropsConfig;
        this._accessKey = undefined;
        this._autoComplete = 'off';
        this._ariaDetails = undefined;
        this._hasCounter = false;
        this._maxLengthBehavior = 'hard';
        this._disabled = false;
        this._hideMsg = false;
        this._hideLabel = false;
        this._hint = '';
        this._icons = undefined;
        this._infoPopover = undefined;
        this._maxLength = undefined;
        this._msg = undefined;
        this._name = undefined;
        this._on = undefined;
        this._pattern = undefined;
        this._placeholder = undefined;
        this._readOnly = false;
        this._required = false;
        this._shortKey = undefined;
        this._spellCheck = undefined;
        this._suggestions = undefined;
        this._smartButton = undefined;
        this._syncValueBySelector = undefined;
        this._tooltipAlign = 'top';
        this._touched = false;
        this._type = 'text';
        this._value = undefined;
        this._variant = undefined;
        this.handleClearButtonClick = () => {
            var _a;
            if (this._disabled || this._readOnly || !this.hasValue) {
                return;
            }
            const value = '';
            const detail = { name: this.getRenderProp('name'), value };
            this._value = value;
            if (this.ctaRef.el) {
                this.ctaRef.el.value = value;
            }
            this.handleInput(createEventWithTarget(KolEvent.input, detail, this.ctaRef.el), value);
            this.handleTextChange(createEventWithTarget(KolEvent.change, detail, this.ctaRef.el), value);
            (_a = this.ctaRef.el) === null || _a === void 0 ? void 0 : _a.focus();
        };
        this.initFormAssociation('text', this._name);
    }
    watchAccessKey(value) {
        this.applyAccessKey(value);
    }
    watchAutoComplete(value) {
        this.applyAutoComplete(value);
    }
    watchAriaDetails(value) {
        this.applyAriaDetails(value);
    }
    watchHasCounter(value) {
        this.applyHasCounter(value);
    }
    watchMaxLengthBehavior(value) {
        this.applyMaxLengthBehavior(value);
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
        this.applyIcons(value);
    }
    watchInfoPopover(value) {
        this.applyInfoPopover(value);
    }
    watchLabel(value) {
        this.applyLabel(value);
    }
    watchMaxLength(value) {
        this.applyMaxLength(value);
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
    watchPattern(value) {
        this.applyPattern(value);
    }
    watchPlaceholder(value) {
        this.applyPlaceholder(value);
    }
    watchReadOnly(value) {
        this.applyReadOnly(value);
    }
    watchRequired(value) {
        this.applyRequired(value);
    }
    watchShortKey(value) {
        this.applyShortKey(value);
    }
    watchSpellCheck(value) {
        spellCheckProp.apply(value, (v) => this.setRenderProp('spellCheck', v));
    }
    watchSuggestions(value) {
        suggestionsProp.apply(value, (v) => this.setRenderProp('suggestions', v));
    }
    watchSmartButton(value) {
        this.applySmartButton(value);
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
    watchType(value) {
        inputTextTypeProp.apply(value, (v) => this.setRenderProp('type', v));
    }
    watchValue(value) {
        this.applyValue(value);
    }
    watchVariant(value) {
        this.applyVariant(value);
    }
    getValue() {
        var _a;
        return Promise.resolve((_a = this.ctaRef.el) === null || _a === void 0 ? void 0 : _a.value);
    }
    focus(options) {
        return Promise.resolve();
    }
    async click() {
        return Promise.resolve();
    }
    async selectionStart() {
        var _a;
        return Promise.resolve((_a = this.ctaRef.el) === null || _a === void 0 ? void 0 : _a.selectionStart);
    }
    async selectionEnd() {
        var _a;
        return Promise.resolve((_a = this.ctaRef.el) === null || _a === void 0 ? void 0 : _a.selectionEnd);
    }
    setSelectionRange(selectionStart, selectionEnd, selectionDirection) {
        var _a;
        (_a = this.ctaRef.el) === null || _a === void 0 ? void 0 : _a.setSelectionRange(selectionStart, selectionEnd, selectionDirection);
        return Promise.resolve();
    }
    setSelectionStart(selectionStart) {
        var _a;
        (_a = this.ctaRef.el) === null || _a === void 0 ? void 0 : _a.setSelectionRange(selectionStart, selectionStart);
        return Promise.resolve();
    }
    setRangeText(replacement, selectionStart, selectionEnd, selectMode) {
        var _a, _b;
        if (selectionStart !== undefined && selectionEnd !== undefined) {
            (_a = this.ctaRef.el) === null || _a === void 0 ? void 0 : _a.setRangeText(replacement, selectionStart, selectionEnd, selectMode);
        }
        else {
            (_b = this.ctaRef.el) === null || _b === void 0 ? void 0 : _b.setRangeText(replacement);
        }
        return Promise.resolve();
    }
    connectedCallback() {
        super.connectedCallback();
        this.clearButton.syncListeners();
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
        this.watchHasCounter(this._hasCounter);
        this.watchMaxLengthBehavior(this._maxLengthBehavior);
        this.initMaxLength(this._maxLength);
        this.watchPattern(this._pattern);
        this.watchPlaceholder(this._placeholder);
        this.watchReadOnly(this._readOnly);
        this.watchRequired(this._required);
        this.watchSuggestions(this._suggestions);
        this.watchSpellCheck(this._spellCheck);
        this.watchType(this._type);
        this.initValue(this._value);
        this.initHasValue();
    }
    componentDidLoad() {
        this.didLoadTextInput();
    }
    componentDidUpdate() {
        this.didUpdateTextInput();
    }
    componentDidRender() {
        this.syncFormField();
        this.clearButton.syncListeners();
    }
    disconnectedCallback() {
        this.clearButton.destroy();
        this.destroyTextInput();
    }
    getClearButton() {
        if (this._disabled || this.getRenderProp('readOnly') || this.getRenderProp('type') !== 'search') {
            return null;
        }
        const canClear = this.hasValue;
        return (h(ButtonFC, Object.assign({}, this.clearButton.getFcProps({
            _label: this.translateClearSearch,
            _icons: 'kolicon-cross',
            _hideLabel: true,
            _disabled: !canClear,
            _on: { onClick: this.handleClearButtonClick },
        }, {
            class: clsx(textBem('clear-button'), 'kol-input-container__smart-button', {
                'kol-input-text__clear-button--hidden': !canClear,
            }),
        }))));
    }
    render() {
        const type = this.getRenderProp('type');
        const { startAdornment, endAdornment } = this.getTextInputAdornments(this.getClearButton());
        return (h(Host, { key: '8f47f3614e05168876af0fbb715a100d15dc8726' }, h(FormFieldFC, Object.assign({ key: '63189af4da580af1388e09ff7c8b06b97e2b0316' }, this.getTextFormFieldProps(clsx(textBem(), type))), h(InputContainerFC, { key: '886ad800fac64cc2b134c78f27b62d2df70f5392', disabled: this.getRenderProp('disabled'), msg: this.getRenderProp('msg'), touched: this.getRenderProp('touched'), startAdornment: startAdornment, endAdornment: endAdornment }, h(InputFC, Object.assign({ key: '0e904996613b5b5a6bb140b151c98f85c164688e' }, this.getTextInputProps({ type, spellcheck: this.getRenderProp('spellCheck'), suggestions: this.getRenderProp('suggestions') })))))));
    }
    get host() { return getElement(this); }
    static get watchers() { return {
        "_accessKey": [{
                "watchAccessKey": 0
            }],
        "_autoComplete": [{
                "watchAutoComplete": 0
            }],
        "_ariaDetails": [{
                "watchAriaDetails": 0
            }],
        "_hasCounter": [{
                "watchHasCounter": 0
            }],
        "_maxLengthBehavior": [{
                "watchMaxLengthBehavior": 0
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
        "_maxLength": [{
                "watchMaxLength": 0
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
        "_pattern": [{
                "watchPattern": 0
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
        "_spellCheck": [{
                "watchSpellCheck": 0
            }],
        "_suggestions": [{
                "watchSuggestions": 0
            }],
        "_smartButton": [{
                "watchSmartButton": 0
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
], KolInputText.prototype, "focus", null);
__decorate([
    delegateClick('ctaRef')
], KolInputText.prototype, "click", null);
KolInputText.style = {
    default: defaultStyleCss()
};

export { KolInputText as kol_input_text };
