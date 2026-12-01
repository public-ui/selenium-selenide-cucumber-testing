/*!
 * KoliBri - The accessible HTML-Standard
 */
import { a as __rest } from './tslib.es6-QNbPBOk5.js';
import { p as parseJson, j as isObject, D as isString } from './common-BdSzSIXg.js';
import { S as SpanFC, b as buildBadgeTextString, s as showExpertSlot } from './component-hiabKVP3.js';
import { r as resolveTargets } from './aria-labelledby-DqJY_4G-.js';
import { c as createPropDefinition, b as normalizeString, n as normalizeBoolean, a as createCallbacksPropDefinition, e as clsx, B as BemRootNodeFC, t as trimLabel } from './props-from-config-BOUcpF7e.js';
import { a as createRelatedUniqueId, c as createUniqueId, n as nonce } from './dev.utils-B0t4rcBV.js';
import { K as KolEvent, d as dispatchDomEvent } from './events-CRHxtwup.js';
import { d as disabledProp } from './disabled-B2o4Ctgy.js';
import { j as classNameFromVariant, h as hideLabelProp, e as tooltipAlignProp } from './component-DEwcJKDA.js';
import { l as labelWithExpertSlotProp } from './label-with-expert-slot-D1tpX9DI.js';
import { n as nameProp } from './component-CNgECeRi.js';
import { B as BaseWebComponent } from './base-web-component-CYPdDdRn.js';
import { c as createButtonItem } from './item-hsQoejqZ.js';
import { F as FormAssociationBehavior } from './behavior-DlH8byIw.js';
import { c as createPopoverButtonItem } from './item-Dms_59sU.js';
import { T as TooltipBehavior } from './behavior-B6y5Gofe.js';
import { h } from './index-Bbr6Os1b.js';
import { t as translate } from './i18n-BLkzMf6D.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { T as TooltipFC } from './component-B8UMedaK.js';
import { P as PopoverButtonFC } from './component-CSsUaL_h.js';
import { A as AlertFC } from './component-ZdHnXLLI.js';

function isMsgDefinedAndInputTouched(msg, touched) {
    return Boolean(msg) && touched === true;
}
function normalizeMsg$1(msg) {
    if (typeof msg === 'string') {
        try {
            return parseJson(msg);
        }
        catch (_a) {
            return { _description: msg, _type: 'error' };
        }
    }
    if (msg && typeof msg === 'object' && !('_type' in msg)) {
        return Object.assign(Object.assign({}, msg), { _type: 'error' });
    }
    return msg;
}
function getMsgType(msg) {
    var _a;
    if (typeof msg === 'string') {
        return 'error';
    }
    return (_a = msg === null || msg === void 0 ? void 0 : msg._type) !== null && _a !== void 0 ? _a : 'error';
}

const ariaDetailsProp = createPropDefinition('ariaDetails', '', normalizeString);

const hideMsgProp = createPropDefinition('hideMsg', false, normalizeBoolean);

const hintProp = createPropDefinition('hint', '', normalizeString);

function normalizeInfoPopover(value) {
    if (typeof value === 'object' && value !== null) {
        return value;
    }
    throw new Error(`Invalid info popover: ${typeof value}`);
}
const infoPopoverProp = createPropDefinition('infoPopover', undefined, normalizeInfoPopover);

const inputCallbacksProp = createCallbacksPropDefinition();

function normalizeMsg(value) {
    if (typeof value === 'string') {
        try {
            return parseJson(value);
        }
        catch (_a) {
            return value;
        }
    }
    return value;
}
function validateMsg(value) {
    if (value === undefined) {
        return true;
    }
    if (typeof value === 'string') {
        return value.length > 0;
    }
    return isObject(value) && isString(value._description, 1);
}
const msgProp = createPropDefinition('msg', undefined, normalizeMsg, validateMsg);

const touchedProp = createPropDefinition('touched', false, normalizeBoolean);

const getFormFieldAria = ({ id, msg, hint, touched }) => {
    const description = typeof msg === 'string' ? msg : msg === null || msg === void 0 ? void 0 : msg._description;
    const hasMessage = Boolean(description && description.length > 0);
    const hasError = getMsgType(msg) === 'error' && hasMessage && touched === true;
    const hasHint = typeof hint === 'string' && hint.length > 0;
    const ariaDescribedBy = [];
    if (hasMessage && touched === true) {
        ariaDescribedBy.push(createRelatedUniqueId(id, 'msg'));
    }
    if (hasHint) {
        ariaDescribedBy.push(createRelatedUniqueId(id, 'hint'));
    }
    return { hasError, hasHint, ariaDescribedBy };
};

const FormFieldHintFC = (_a) => {
    var { id, class: classNames, hint, baseClassName = 'kol-form-field' } = _a, other = __rest(_a, ["id", "class", "hint", "baseClassName"]);
    if (!hint) {
        return null;
    }
    return (h("span", Object.assign({ class: clsx(`${baseClassName}__hint`, classNames), id: createRelatedUniqueId(id || '', 'hint') }, other), hint));
};

const FormFieldLabelFC = (_a) => {
    var { component: Component = 'label', id, baseClassName = 'kol-form-field', class: classNames, accessKey, shortKey, label, hideLabel, hasExpertSlot, omitId, showBadge = true, readOnly, infoPopover } = _a, other = __rest(_a, ["component", "id", "baseClassName", "class", "accessKey", "shortKey", "label", "hideLabel", "hasExpertSlot", "omitId", "showBadge", "readOnly", "infoPopover"]);
    const useTooltipInsteadOfLabel = !hasExpertSlot && hideLabel;
    const badgeText = showBadge === false ? undefined : buildBadgeTextString(accessKey, shortKey);
    return (h(Component, Object.assign({}, other, { class: clsx(`${baseClassName}__label`, classNames), id: !useTooltipInsteadOfLabel && !omitId ? createRelatedUniqueId(id, 'label') : undefined, hidden: useTooltipInsteadOfLabel, htmlFor: Component === 'legend' ? undefined : id }), h(SpanFC, { class: `${baseClassName}__label-text`, label: hasExpertSlot ? '' : (label !== null && label !== void 0 ? label : ''), badgeText: badgeText }, h("slot", { name: "expert" })), !hasExpertSlot && readOnly && (h("span", { class: `${baseClassName}__label__read-only`, "aria-hidden": "true" }, "(", translate('kol-readonly'), ")")), !hasExpertSlot && infoPopover && (h("span", null, h(PopoverButtonFC, Object.assign({}, infoPopover.popoverButton), h("div", { class: "kol-popover-button__popover--styled" }, infoPopover.content))))));
};

const FormFieldMsgFC = (_a) => {
    var _b, _c;
    var { alert, hideMsg, msg, id, class: classNames } = _a, other = __rest(_a, ["alert", "hideMsg", "msg", "id", "class"]);
    const message = normalizeMsg$1(msg);
    return (h(AlertFC, Object.assign({ alert: hideMsg ? false : ((_b = message === null || message === void 0 ? void 0 : message._alert) !== null && _b !== void 0 ? _b : alert === true), class: clsx('kol-form-field__msg', hideMsg && 'visually-hidden', classNames), closerAriaDescriptionId: nonce(), handleCloserClick: () => undefined, hasCloser: false, headingId: createUniqueId('alert-heading'), id: createRelatedUniqueId(id, 'msg'), label: "", level: 0, refCloserButton: () => undefined, refCloserTooltip: () => undefined, type: (_c = message === null || message === void 0 ? void 0 : message._type) !== null && _c !== void 0 ? _c : 'error', variant: "msg" }, other), (message === null || message === void 0 ? void 0 : message._description) || undefined));
};

const formFieldBem = bem.forBlock('kol-form-field');
const isLabelShownAsTooltip = ({ hideLabel, label, renderNoTooltip }) => !renderNoTooltip && !showExpertSlot(label) && hideLabel === true;
const getMsgTypeModifiers = (msg) => {
    const msgType = getMsgType(msg);
    return { [msgType]: true, [`msg-type-${msgType}`]: true };
};
const FormFieldFC = (props, children) => {
    const { renderNoLabel, renderNoTooltip, renderNoHint, id, required, alert, disabled, class: classNames, msg, hideMsg, hideLabel, label, infoPopover, hint, accessKey, shortKey, counter, readOnly, touched, maxLength, ariaDescribedBy, showBadge, tooltipAlign, variant, component = 'div', orientation, refInput, refTooltip } = props, other = __rest(props, ["renderNoLabel", "renderNoTooltip", "renderNoHint", "id", "required", "alert", "disabled", "class", "msg", "hideMsg", "hideLabel", "label", "infoPopover", "hint", "accessKey", "shortKey", "counter", "readOnly", "touched", "maxLength", "ariaDescribedBy", "showBadge", "tooltipAlign", "variant", "component", "orientation", "refInput", "refTooltip"]);
    const hasExpertSlot = showExpertSlot(label);
    const showMsg = isMsgDefinedAndInputTouched(msg, touched);
    const badgeText = buildBadgeTextString(accessKey, shortKey);
    const showTooltip = isLabelShownAsTooltip({ hideLabel, label, renderNoTooltip });
    const isFieldset = component === 'fieldset';
    return (h(BemRootNodeFC, Object.assign({ component: component, block: "kol-form-field", modifiers: Object.assign({ disabled: Boolean(disabled), required: Boolean(required), touched: Boolean(touched), 'hide-label': Boolean(hideLabel), 'read-only': Boolean(readOnly), 'hidden-msg': Boolean(hideMsg) }, (showMsg ? getMsgTypeModifiers(msg) : {})), class: clsx(variant && classNameFromVariant(variant, 'form-field'), classNames), disabled: isFieldset && disabled ? true : undefined, "aria-describedby": ariaDescribedBy }, other), !renderNoLabel && (h(FormFieldLabelFC, { component: isFieldset ? 'legend' : 'label', class: isFieldset ? 'kol-form-field__label--legend' : undefined, id: id, hasExpertSlot: hasExpertSlot, hideLabel: hideLabel, label: label, accessKey: accessKey, shortKey: shortKey, readOnly: readOnly, showBadge: showBadge, infoPopover: infoPopover })), h("div", { class: formFieldBem('input', {
            'orientation-horizontal': orientation === 'horizontal',
            'orientation-vertical': orientation === 'vertical',
        }), ref: refInput }, children, showTooltip && (h("div", { class: formFieldBem('tooltip') }, h(TooltipFC, { badgeText: badgeText || '', label: label, align: tooltipAlign, id: createRelatedUniqueId(id, 'label'), refFloating: refTooltip })))), counter && !(counter.maxLengthBehavior === 'soft' && typeof counter.maxLength !== 'number') && (h("div", { class: formFieldBem('counter') }, h("span", { "aria-hidden": "true", class: formFieldBem('counter'), ref: counter.visualRef }), h("span", { "aria-live": "polite", class: "visually-hidden", id: createRelatedUniqueId(id, 'counter'), ref: counter.ariaRef }))), showMsg && h(FormFieldMsgFC, { id: id, alert: alert, hideMsg: hideMsg, msg: msg }), !renderNoHint && h(FormFieldHintFC, { id: id, hint: hint }), typeof maxLength === 'number' && !counter && (h("span", { id: createRelatedUniqueId(id, 'character-limit-hint'), class: "visually-hidden" }, translate('kol-character-limit-hint', { placeholders: { limit: String(maxLength) } })))));
};

class BaseFormFieldWebComponent extends BaseWebComponent {
    constructor() {
        super(...arguments);
        this.tooltipBehavior = new TooltipBehavior(BaseWebComponent.stateLess);
        this.smartButton = createButtonItem(() => this.host);
        this.infoPopover = createPopoverButtonItem({
            getFlagHost: () => this.host,
            getOpen: () => this.infoPopoverOpen === true,
            setOpen: (open) => {
                this.infoPopoverOpen = open;
            },
        });
        this.focusEventSent = false;
        this.handleChange = (event, value) => {
            var _a, _b;
            event.stopPropagation();
            if (typeof value === 'undefined') {
                value = event.target.value;
            }
            this.emit(KolEvent.change, value);
            (_b = (_a = this._on) === null || _a === void 0 ? void 0 : _a.onChange) === null || _b === void 0 ? void 0 : _b.call(_a, event, value);
        };
        this.handleInput = (event, value) => {
            var _a, _b;
            event.stopPropagation();
            if (typeof value === 'undefined') {
                value = event.target.value;
            }
            this.emit(KolEvent.input, value);
            this.formAssociation.setFormAssociatedValue(value);
            (_b = (_a = this._on) === null || _a === void 0 ? void 0 : _a.onInput) === null || _b === void 0 ? void 0 : _b.call(_a, event, value);
        };
        this.handleClick = (event) => {
            var _a, _b;
            this.emit(KolEvent.click);
            (_b = (_a = this._on) === null || _a === void 0 ? void 0 : _a.onClick) === null || _b === void 0 ? void 0 : _b.call(_a, event);
        };
        this.handleFocus = (event) => {
            var _a, _b;
            if (!this.focusEventSent) {
                this.emit(KolEvent.focus);
                (_b = (_a = this._on) === null || _a === void 0 ? void 0 : _a.onFocus) === null || _b === void 0 ? void 0 : _b.call(_a, event);
                this.focusEventSent = true;
            }
            this.shared.setState('inputHasFocus', true);
        };
        this.handleBlur = (event) => {
            this.handleFocusLeave(event);
            this.shared.setState('inputHasFocus', false);
        };
        this.handleKeyDown = (event) => {
            var _a, _b;
            this.emit(KolEvent.keydown);
            (_b = (_a = this._on) === null || _a === void 0 ? void 0 : _a.onKeyDown) === null || _b === void 0 ? void 0 : _b.call(_a, event);
        };
        this.setInputRef = (el) => {
            this.tooltipAnchor = el;
            if (el && this.isTooltipShown()) {
                this.tooltipBehavior.initContext(el);
                this.tooltipBehavior.syncListeners(undefined, el, true);
            }
        };
        this.setTooltipRef = (el) => {
            this.tooltipBehavior.setTooltipElementRef(el);
        };
    }
    get shared() {
        return this;
    }
    initFormAssociation(type, name) {
        this.formAssociation = new FormAssociationBehavior(BaseWebComponent.stateLess, { host: this.host, type, name });
    }
    syncFormField() {
        this.smartButton.syncListeners();
        this.infoPopover.syncListeners();
        this.syncAriaDetails();
    }
    destroyFormField() {
        this.tooltipBehavior.destroy();
        this.smartButton.destroy();
        this.infoPopover.destroy();
    }
    connectedCallback() {
        this.syncFormField();
        if (this.tooltipAnchor && this.isTooltipShown()) {
            this.tooltipBehavior.initContext(this.tooltipAnchor);
            this.tooltipBehavior.syncListeners(undefined, this.tooltipAnchor, true);
        }
    }
    getInfoPopover() {
        const infoPopover = this.shared.getRenderProp('infoPopover');
        if (!infoPopover) {
            return undefined;
        }
        const { _content } = infoPopover, popoverButton = __rest(infoPopover, ["_content"]);
        return {
            popoverButton: this.infoPopover.getFcProps(Object.assign(Object.assign({ _variant: 'ghost' }, popoverButton), { _hideLabel: true, _inline: true })),
            content: _content,
        };
    }
    getSmartButtonFcProps(smartButton, disabled) {
        if (typeof smartButton !== 'object' || smartButton === null) {
            return undefined;
        }
        return this.smartButton.getFcProps(Object.assign({ _hideLabel: true, _disabled: disabled }, smartButton), { class: 'kol-input-container__smart-button' });
    }
    applyAriaDetails(value) {
        ariaDetailsProp.apply(value, (v) => this.shared.setRenderProp('ariaDetails', v));
        this.syncAriaDetails();
    }
    syncAriaDetails() {
        var _a, _b, _c, _d;
        const target = (_b = (_a = this.host) === null || _a === void 0 ? void 0 : _a.shadowRoot) === null || _b === void 0 ? void 0 : _b.querySelector('input, select, textarea');
        if (!target || !('ariaDetailsElements' in target)) {
            return;
        }
        const elements = resolveTargets(this.host, this.shared.getRenderProp('ariaDetails'));
        const pushed = this.pushedDetailsElements;
        const changed = target !== this.ariaDetailsTarget ||
            ((_c = pushed === null || pushed === void 0 ? void 0 : pushed.length) !== null && _c !== void 0 ? _c : 0) !== elements.length ||
            ((_d = pushed === null || pushed === void 0 ? void 0 : pushed.some((element, index) => element !== elements[index])) !== null && _d !== void 0 ? _d : false);
        if (!changed) {
            return;
        }
        this.ariaDetailsTarget = target;
        this.pushedDetailsElements = elements;
        target.ariaDetailsElements = elements.length ? elements : null;
    }
    applyDisabled(value) {
        disabledProp.apply(value, (v) => this.shared.setRenderProp('disabled', v));
    }
    applyHideLabel(value) {
        hideLabelProp.apply(value, (v) => this.shared.setRenderProp('hideLabel', v));
    }
    applyHideMsg(value) {
        hideMsgProp.apply(value, (v) => this.shared.setRenderProp('hideMsg', v));
    }
    applyHint(value) {
        hintProp.apply(value, (v) => this.shared.setRenderProp('hint', v));
    }
    applyInfoPopover(value) {
        infoPopoverProp.apply(value, (v) => this.shared.setRenderProp('infoPopover', v));
    }
    applyLabel(value) {
        labelWithExpertSlotProp.apply(value, (v) => this.shared.setRenderProp('label', v), this.isRequired('label'));
    }
    applyMsg(value) {
        msgProp.apply(value, (v) => this.shared.setRenderProp('msg', v));
    }
    applyName(value) {
        nameProp.apply(value, (v) => this.shared.setRenderProp('name', v));
        this.formAssociation.watchName(value);
    }
    applyOn(value) {
        inputCallbacksProp.apply(value, (v) => this.shared.setRenderProp('on', v));
    }
    applySyncValueBySelector(value) {
        this.formAssociation.watchSyncValueBySelector(value);
    }
    applyTooltipAlign(value) {
        tooltipAlignProp.apply(value !== null && value !== void 0 ? value : 'top', (v) => this.shared.setRenderProp('tooltipAlign', v));
    }
    applyTouched(value) {
        touchedProp.apply(value, (v) => this.shared.setRenderProp('touched', v));
    }
    get eventHost() {
        var _a, _b;
        return (_b = (_a = this.formAssociation) === null || _a === void 0 ? void 0 : _a.host) !== null && _b !== void 0 ? _b : this.host;
    }
    emit(type, value) {
        if (this.eventHost) {
            dispatchDomEvent(this.eventHost, type, value);
        }
    }
    handleFocusLeave(event) {
        var _a, _b;
        if (this._disabled) {
            return;
        }
        const host = this.eventHost;
        const root = (host === null || host === void 0 ? void 0 : host.shadowRoot) || host;
        const isFocusInside = (root === null || root === void 0 ? void 0 : root.contains(event.relatedTarget)) || host === event.relatedTarget;
        if (this.focusEventSent && !isFocusInside) {
            this._touched = true;
            this.emit(KolEvent.blur);
            (_b = (_a = this._on) === null || _a === void 0 ? void 0 : _a.onBlur) === null || _b === void 0 ? void 0 : _b.call(_a, event);
            this.focusEventSent = false;
        }
    }
    getAria() {
        const shared = this.shared;
        return getFormFieldAria({
            id: shared.getState('id'),
            msg: shared.getRenderProp('msg'),
            hint: shared.getRenderProp('hint'),
            touched: shared.getRenderProp('touched'),
        });
    }
    showAsAlert() {
        return Boolean(this.shared.getRenderProp('touched')) && !this.shared.getState('inputHasFocus');
    }
    isTooltipShown() {
        const shared = this.shared;
        return isLabelShownAsTooltip({ hideLabel: shared.getRenderProp('hideLabel'), label: trimLabel(shared.getRenderProp('label')) });
    }
    getLabelTooltipRefs() {
        return { refInput: this.setInputRef, refTooltip: this.setTooltipRef };
    }
    getFormFieldProps({ class: classNames, accessKey, shortKey, variant, counter, maxLength, readOnly, renderNoLabel, renderNoTooltip, required, }) {
        const shared = this.shared;
        const id = shared.getState('id');
        const label = shared.getRenderProp('label');
        const tooltipAlign = shared.getRenderProp('tooltipAlign');
        if (this.isTooltipShown()) {
            this.tooltipBehavior.watchAlign(tooltipAlign);
            this.tooltipBehavior.watchBadgeText(buildBadgeTextString(accessKey, shortKey) || '');
            this.tooltipBehavior.watchId(createRelatedUniqueId(id, 'label'));
            this.tooltipBehavior.watchLabel(label);
        }
        else {
            this.tooltipBehavior.destroy();
        }
        return {
            id,
            disabled: shared.getRenderProp('disabled'),
            msg: shared.getRenderProp('msg'),
            hint: shared.getRenderProp('hint'),
            label,
            hideLabel: shared.getRenderProp('hideLabel'),
            hideMsg: shared.getRenderProp('hideMsg'),
            touched: shared.getRenderProp('touched'),
            showBadge: Boolean(accessKey) || Boolean(shortKey),
            required,
            readOnly,
            accessKey,
            shortKey,
            maxLength,
            counter,
            variant,
            class: classNames,
            tooltipAlign,
            alert: this.showAsAlert(),
            infoPopover: this.getInfoPopover(),
            renderNoLabel,
            renderNoTooltip,
            refInput: renderNoTooltip ? undefined : this.setInputRef,
            refTooltip: this.setTooltipRef,
        };
    }
}

function getDefaultInputProps({ ariaDescribedBy, hideLabel, label, }) {
    return {
        title: '',
        autoCapitalize: 'off',
        autoCorrect: 'off',
        'aria-describedby': (ariaDescribedBy === null || ariaDescribedBy === void 0 ? void 0 : ariaDescribedBy.length) ? ariaDescribedBy.join(' ') : undefined,
        'aria-label': hideLabel && label ? trimLabel(label) : undefined,
    };
}

const formFieldBasePropsConfig = {
    required: [labelWithExpertSlotProp],
    optional: [
        ariaDetailsProp,
        disabledProp,
        hideLabelProp,
        hideMsgProp,
        hintProp,
        infoPopoverProp,
        inputCallbacksProp,
        msgProp,
        nameProp,
        tooltipAlignProp,
        touchedProp,
    ],
};

export { BaseFormFieldWebComponent as B, FormFieldFC as F, FormFieldHintFC as a, FormFieldLabelFC as b, getDefaultInputProps as c, formFieldBasePropsConfig as f, getMsgType as g, isMsgDefinedAndInputTouched as i };
