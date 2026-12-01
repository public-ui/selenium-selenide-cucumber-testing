/*!
 * KoliBri - The accessible HTML-Standard
 */
import './common-BdSzSIXg.js';
import { a as accessKeyProp, d as shortKeyProp, v as variantProp } from './component-DEwcJKDA.js';
import { a as autoCompleteProp, S as SuggestionsFC } from './suggestions-BsiiaAxK.js';
import { h as horizontalIconsProp, g as getInputAdornments } from './input-container-zXl_6y52.js';
import { c as createPropDefinition, b as normalizeString, e as clsx } from './props-from-config-BOUcpF7e.js';
import { p as placeholderProp } from './placeholder-DlHbiVjz.js';
import { r as readOnlyProp } from './read-only-DSBWEPED.js';
import { r as requiredProp } from './required-xw5BBPvV.js';
import { s as smartButtonProp } from './smart-button-CQps8AlL.js';
import { s as stringValueProp } from './value-string-Dy8zJxlP.js';
import { f as formFieldBasePropsConfig, B as BaseFormFieldWebComponent } from './api-D0RNr-zh.js';
import { h } from './index-Bbr6Os1b.js';
import { s as submitFormOnEnter } from './controller-CZcQ57AP.js';
import { v as validateAccessAndShortKey } from './access-and-short-key-ijzCZfHm.js';
import { c as createCtaRef } from './element-interaction-sGYdEpmv.js';
import { B as BaseWebComponent } from './base-web-component-CYPdDdRn.js';
import { C as CounterBehavior } from './behavior-BJR8CKBx.js';

const patternProp = createPropDefinition('pattern', undefined, normalizeString);

const textInputBasePropsConfig = {
    required: [...formFieldBasePropsConfig.required],
    optional: [
        ...formFieldBasePropsConfig.optional,
        accessKeyProp,
        autoCompleteProp,
        horizontalIconsProp,
        patternProp,
        placeholderProp,
        readOnlyProp,
        requiredProp,
        shortKeyProp,
        smartButtonProp,
        stringValueProp,
        variantProp,
    ],
};

class BaseTextInputWebComponent extends BaseFormFieldWebComponent {
    constructor() {
        super(...arguments);
        this.ctaRef = createCtaRef();
        this.counter = new CounterBehavior(BaseWebComponent.stateLess);
        this.needsImmediateCounterUpdate = false;
        this.hasValue = false;
        this.handleTextInput = (event) => {
            this._value = event.target.value;
            this.handleInput(event);
        };
        this.handleTextChange = (event, value) => {
            this.handleChange(event, value);
        };
        this.handleTextFocus = (event) => {
            var _a, _b;
            this.handleFocus(event);
            this.counter.retriggerAria((_b = (_a = this._value) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0);
        };
        this.handleTextKeyDown = (event) => {
            var _a, _b;
            this.handleKeyDown(event);
            this.counter.handleKeyDown(event, (_b = (_a = this.ctaRef.el) === null || _a === void 0 ? void 0 : _a.value.length) !== null && _b !== void 0 ? _b : 0);
            submitFormOnEnter(event, { form: this.host, ref: this.ctaRef.el });
        };
    }
    get textShared() {
        return this;
    }
    initHasValue() {
        this.hasValue = Boolean(this.textShared.getRenderProp('value'));
    }
    didLoadTextInput() {
        var _a, _b;
        this.needsImmediateCounterUpdate = false;
        if (this.counter.hasCounter() || this.counter.hasSoftLimit()) {
            this.counter.updateImmediate((_b = (_a = this._value) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0);
        }
    }
    didUpdateTextInput() {
        var _a, _b;
        if (this.needsImmediateCounterUpdate) {
            this.needsImmediateCounterUpdate = false;
            if (this.counter.hasCounter() || this.counter.hasSoftLimit()) {
                this.counter.updateImmediate((_b = (_a = this._value) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0);
            }
        }
    }
    destroyTextInput() {
        this.destroyFormField();
        this.counter.destroy();
    }
    applyAccessKey(value) {
        accessKeyProp.apply(value, (v) => this.textShared.setRenderProp('accessKey', v));
        validateAccessAndShortKey(value, this._shortKey);
    }
    applyAutoComplete(value) {
        autoCompleteProp.apply(value, (v) => this.textShared.setRenderProp('autoComplete', v));
    }
    applyIcons(value) {
        horizontalIconsProp.apply(value, (v) => this.textShared.setRenderProp('icons', v));
    }
    applyPattern(value) {
        patternProp.apply(value, (v) => this.textShared.setRenderProp('pattern', v));
    }
    applyPlaceholder(value) {
        placeholderProp.apply(value, (v) => this.textShared.setRenderProp('placeholder', v));
    }
    applyReadOnly(value) {
        readOnlyProp.apply(value, (v) => this.textShared.setRenderProp('readOnly', v));
    }
    applyRequired(value) {
        requiredProp.apply(value, (v) => this.textShared.setRenderProp('required', v));
    }
    applyShortKey(value) {
        shortKeyProp.apply(value, (v) => this.textShared.setRenderProp('shortKey', v));
        validateAccessAndShortKey(this._accessKey, value);
    }
    applySmartButton(value) {
        if (value === undefined || value === null) {
            this.textShared.unsetRenderProp('smartButton');
        }
        else {
            smartButtonProp.apply(value, (v) => this.textShared.setRenderProp('smartButton', v));
        }
    }
    applyValue(value) {
        var _a;
        this.initValue(value);
        this.hasValue = Boolean(this.textShared.getRenderProp('value'));
        this.counter.update((_a = value === null || value === void 0 ? void 0 : value.length) !== null && _a !== void 0 ? _a : 0);
    }
    initValue(value) {
        stringValueProp.apply(value, (v) => this.textShared.setRenderProp('value', v));
        this.formAssociation.setFormAssociatedValue(this.textShared.getRenderProp('value'));
    }
    initMaxLength(value) {
        this.counter.watchMaxLength(value);
    }
    applyVariant(value) {
        variantProp.apply(value, (v) => this.textShared.setRenderProp('variant', v));
    }
    applyHasCounter(value) {
        this.counter.watchHasCounter(value);
        this.needsImmediateCounterUpdate = true;
    }
    applyMaxLength(value) {
        var _a, _b;
        this.counter.watchMaxLength(value);
        this.counter.updateImmediate((_b = (_a = this._value) === null || _a === void 0 ? void 0 : _a.length) !== null && _b !== void 0 ? _b : 0);
    }
    applyMaxLengthBehavior(value) {
        this.counter.watchMaxLengthBehavior(value);
        this.needsImmediateCounterUpdate = true;
    }
    getTextFormFieldProps(classNames) {
        const shared = this.textShared;
        return this.getFormFieldProps({
            class: clsx(classNames, {
                'has-value': this.hasValue,
                'kol-form-field--has-counter': this.counter.hasSoftLimit() || this.counter.hasCounter(),
            }),
            accessKey: shared.getRenderProp('accessKey') || undefined,
            shortKey: shared.getRenderProp('shortKey') || undefined,
            variant: shared.getRenderProp('variant'),
            required: shared.getRenderProp('required'),
            readOnly: shared.getRenderProp('readOnly'),
            maxLength: this.counter.getRenderProp('maxLength'),
            counter: this.counter.getCounterProps(),
        });
    }
    getTextInputAdornments(endAdornment) {
        return getInputAdornments({
            icons: this.textShared.getRenderProp('icons'),
            smartButton: this.getSmartButtonFcProps(this.textShared.getRenderProp('smartButton'), this.textShared.getRenderProp('disabled')),
            endAdornment,
        });
    }
    getTextInputProps({ type, spellcheck, multiple, suggestions }, overrides = {}) {
        const shared = this.textShared;
        const id = shared.getState('id');
        const accessKey = shared.getRenderProp('accessKey');
        const shortKey = shared.getRenderProp('shortKey');
        const placeholder = shared.getRenderProp('placeholder');
        const pattern = shared.getRenderProp('pattern');
        const maxLength = this.counter.getMaxLengthAttribute();
        const characterLimitHintId = this.counter.getCharacterLimitHintId(id);
        const { ariaDescribedBy, hasError } = this.getAria();
        return Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign(Object.assign({ id, hideLabel: shared.getRenderProp('hideLabel'), label: shared.getRenderProp('label'), disabled: shared.getRenderProp('disabled'), name: shared.getRenderProp('name') || undefined }, (accessKey ? { accessKey } : {})), (type !== undefined ? { type } : {})), { value: shared.getRenderProp('value'), required: shared.getRenderProp('required') }), (maxLength !== undefined ? { maxlength: maxLength } : {})), (placeholder !== undefined ? { placeholder } : {})), { autoComplete: shared.getRenderProp('autoComplete') }), (spellcheck !== undefined ? { spellcheck } : {})), (pattern !== undefined ? { pattern } : {})), { readonly: shared.getRenderProp('readOnly') }), (multiple !== undefined ? { multiple } : {})), { touched: shared.getRenderProp('touched'), msg: shared.getRenderProp('msg') }), (shortKey ? { 'aria-keyshortcuts': shortKey } : {})), (suggestions && suggestions.length > 0 ? { suggestions: (h(SuggestionsFC, { id: id, suggestions: suggestions })) } : {})), { ref: this.ctaRef, onBlur: this.handleBlur, onChange: this.handleTextChange, onClick: this.handleClick, onFocus: this.handleTextFocus, onInput: this.handleTextInput, onKeyDown: this.handleTextKeyDown }), overrides), { ariaDescribedBy: characterLimitHintId ? [...ariaDescribedBy, characterLimitHintId] : ariaDescribedBy, 'aria-invalid': hasError ? 'true' : undefined });
    }
}

export { BaseTextInputWebComponent as B, textInputBasePropsConfig as t };
