/*!
 * KoliBri - The accessible HTML-Standard
 */
import { h } from './index-Bbr6Os1b.js';
import { s as setEventTarget, X } from './common-BdSzSIXg.js';
import { B as BaseWebComponent } from './base-web-component-CYPdDdRn.js';
import { b as buttonPropsConfig, e as ariaHasPopupProp, a as ariaSelectedProp, n as nameProp, c as buttonCallbacksProp, d as buttonTypeProp, B as ButtonFC } from './component-CNgECeRi.js';
import { F as FormAssociationBehavior } from './behavior-DlH8byIw.js';
import { T as TooltipBehavior } from './behavior-B6y5Gofe.js';
import { a as accessKeyProp, b as ariaControlsProp, c as ariaDescriptionProp, f as ariaExpandedProp, g as customClassProp, h as hideLabelProp, s as spanIconsProp, i as inlineProp, l as linkRoleProp, d as shortKeyProp, t as tabIndexProp, e as tooltipAlignProp, v as variantProp } from './component-DEwcJKDA.js';
import { d as disabledProp } from './disabled-B2o4Ctgy.js';
import { i as idProp } from './id-Bh4FF8c0.js';
import './props-from-config-BOUcpF7e.js';
import { l as labelWithExpertSlotProp } from './label-with-expert-slot-D1tpX9DI.js';
import { v as validateAccessAndShortKey } from './access-and-short-key-ijzCZfHm.js';
import { c as createCtaRef } from './element-interaction-sGYdEpmv.js';
import { d as dispatchDomEvent, K as KolEvent } from './events-CRHxtwup.js';
import { p as propagateSubmitEventToForm, a as propagateResetEventToForm } from './controller-CZcQ57AP.js';

class BaseButtonWebComponent extends BaseWebComponent {
    constructor() {
        super(...arguments);
        this.ctaRef = createCtaRef();
        this.propsConfig = buttonPropsConfig;
        this.tooltipBehavior = new TooltipBehavior(this.stateAccess);
        this.handleClick = (event) => {
            event.stopPropagation();
            this.tooltipBehavior.hideTooltip();
            const type = this.getRenderProp('type');
            if (type === 'submit') {
                propagateSubmitEventToForm({ form: this.host});
            }
            else if (type === 'reset') {
                propagateResetEventToForm({ form: this.host});
            }
            else {
                this.formAssociation.setFormAssociatedValue(this.formValue);
                const onClick = this.getRenderProp('on').onClick;
                if (typeof onClick === 'function') {
                    setEventTarget(event, this.ctaRef.el);
                    onClick(event, this.formValue);
                }
            }
            if (this.host) {
                dispatchDomEvent(this.host, KolEvent.click, this.formValue);
            }
        };
        this.handleMouseDown = (event) => {
            var _a, _b;
            (_b = (_a = this.getRenderProp('on')).onMouseDown) === null || _b === void 0 ? void 0 : _b.call(_a, event);
            if (this.host) {
                dispatchDomEvent(this.host, KolEvent.mousedown);
            }
        };
        this.handleFocus = (event) => {
            var _a, _b;
            (_b = (_a = this.getRenderProp('on')).onFocus) === null || _b === void 0 ? void 0 : _b.call(_a, event);
            if (this.host) {
                dispatchDomEvent(this.host, KolEvent.focus);
            }
        };
        this.handleBlur = (event) => {
            var _a, _b;
            (_b = (_a = this.getRenderProp('on')).onBlur) === null || _b === void 0 ? void 0 : _b.call(_a, event);
            if (this.host) {
                dispatchDomEvent(this.host, KolEvent.blur);
            }
        };
    }
    initFormAssociation() {
        this.formAssociation = new FormAssociationBehavior(BaseWebComponent.stateLess, { host: this.host, type: 'button' });
    }
    unsetButtonTabIndex() {
        this.unsetRenderProp('tabIndex');
    }
    initTooltipBehavior() {
        this.tooltipBehavior.componentWillLoad({
            label: this.getRenderProp('label'),
            align: this.getRenderProp('tooltipAlign'),
        });
    }
    syncTooltipListeners() {
        if (this.ctaRef.el) {
            this.tooltipBehavior.syncListeners(undefined, this.ctaRef.el, true);
        }
    }
    destroyTooltipBehavior() {
        this.tooltipBehavior.destroy();
    }
    applyAccessKey(value, shortKey) {
        accessKeyProp.apply(value, (v) => this.setRenderProp('accessKey', v));
        validateAccessAndShortKey(value, shortKey);
    }
    applyAriaControls(value) {
        ariaControlsProp.apply(value, (v) => this.setRenderProp('ariaControls', v));
    }
    applyAriaDescription(value) {
        ariaDescriptionProp.apply(value, (v) => this.setRenderProp('ariaDescription', v));
    }
    applyAriaExpanded(value) {
        ariaExpandedProp.apply(value, (v) => this.setRenderProp('ariaExpanded', v));
    }
    applyAriaHasPopup(value) {
        ariaHasPopupProp.apply(value, (v) => this.setRenderProp('ariaHasPopup', v));
    }
    applyAriaSelected(value) {
        ariaSelectedProp.apply(value, (v) => this.setRenderProp('ariaSelected', v));
    }
    applyCustomClass(value) {
        customClassProp.apply(value, (v) => this.setRenderProp('customClass', v));
    }
    applyDisabled(value) {
        disabledProp.apply(value, (v) => this.setRenderProp('disabled', v));
    }
    applyHideLabel(value) {
        hideLabelProp.apply(value, (v) => this.setRenderProp('hideLabel', v));
    }
    applyIcons(value) {
        spanIconsProp.apply(value, (v) => this.setRenderProp('icons', v));
    }
    applyId(value) {
        idProp.apply(value, (v) => this.setRenderProp('id', v));
    }
    applyInline(value) {
        inlineProp.apply(value, (v) => this.setRenderProp('inline', v));
    }
    applyLabel(value) {
        labelWithExpertSlotProp.apply(value, (v) => {
            this.setRenderProp('label', v);
            this.tooltipBehavior.watchLabel(v);
        }, this.isRequired('label'));
    }
    applyName(value) {
        nameProp.apply(value, (v) => this.setRenderProp('name', v));
        this.formAssociation.watchName(value);
    }
    applyOn(value) {
        buttonCallbacksProp.apply(value, (v) => this.setRenderProp('on', v));
    }
    applyRole(value) {
        linkRoleProp.apply(value, (v) => this.setRenderProp('role', v));
    }
    applyShortKey(value, accessKey) {
        shortKeyProp.apply(value, (v) => this.setRenderProp('shortKey', v));
        validateAccessAndShortKey(accessKey, value);
    }
    applySyncValueBySelector(value) {
        this.formAssociation.watchSyncValueBySelector(value);
    }
    applyTabIndex(value) {
        if (typeof value === 'number') {
            tabIndexProp.apply(value, (v) => this.setRenderProp('tabIndex', v));
        }
        else {
            this.unsetRenderProp('tabIndex');
        }
    }
    applyTooltipAlign(value) {
        tooltipAlignProp.apply(value !== null && value !== void 0 ? value : 'top', (v) => {
            this.setRenderProp('tooltipAlign', v);
            this.tooltipBehavior.watchAlign(v);
        });
    }
    applyType(value) {
        buttonTypeProp.apply(value, (v) => this.setRenderProp('type', v));
    }
    applyValue(value) {
        this.formValue = value;
        this.formAssociation.setFormAssociatedValue(value);
    }
    applyVariant(value) {
        var _a;
        variantProp.apply((_a = value !== null && value !== void 0 ? value : X('buttonVariantDefault', this.host)) !== null && _a !== void 0 ? _a : 'normal', (v) => this.setRenderProp('variant', v));
    }
    getButtonFCProps() {
        return {
            accessKey: this.getRenderProp('accessKey'),
            ariaControls: this.getRenderProp('ariaControls'),
            ariaDescription: this.getRenderProp('ariaDescription'),
            ariaDescriptionId: this.getState('ariaDescriptionId'),
            ariaExpanded: this.getRenderProp('ariaExpanded'),
            ariaHasPopup: this.getRenderProp('ariaHasPopup'),
            ariaSelected: this.getRenderProp('ariaSelected'),
            customClass: this.getRenderProp('customClass'),
            disabled: this.getRenderProp('disabled'),
            handleBlur: this.handleBlur,
            handleClick: this.handleClick,
            handleFocus: this.handleFocus,
            handleMouseDown: this.handleMouseDown,
            hideLabel: this.getRenderProp('hideLabel'),
            icons: this.getRenderProp('icons'),
            id: this.getRenderProp('id'),
            inline: this.getRenderProp('inline'),
            label: this.getRenderProp('label'),
            name: this.getRenderProp('name'),
            on: this.getRenderProp('on'),
            refButton: this.ctaRef,
            refTooltip: this.tooltipBehavior.setTooltipElementRef,
            role: this.getRenderProp('role'),
            shortKey: this.getRenderProp('shortKey'),
            tabIndex: this.getRenderProp('tabIndex'),
            tooltipAlign: this.getRenderProp('tooltipAlign'),
            type: this.getRenderProp('type'),
            variant: this.getRenderProp('variant'),
        };
    }
    renderButtonFC() {
        return h(ButtonFC, Object.assign({}, this.getButtonFCProps()));
    }
}

export { BaseButtonWebComponent as B };
