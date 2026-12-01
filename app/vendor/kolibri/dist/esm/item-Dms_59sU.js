/*!
 * KoliBri - The accessible HTML-Standard
 */
import { X } from './common-BdSzSIXg.js';
import { n as nonce, c as createUniqueId } from './dev.utils-B0t4rcBV.js';
import { c as createCtaRef } from './element-interaction-sGYdEpmv.js';
import { d as dispatchDomEvent, K as KolEvent } from './events-CRHxtwup.js';
import { e as ariaHasPopupProp, a as ariaSelectedProp, c as buttonCallbacksProp, d as buttonTypeProp, n as nameProp } from './component-CNgECeRi.js';
import { d as disabledProp } from './disabled-B2o4Ctgy.js';
import { a as accessKeyProp, c as ariaDescriptionProp, g as customClassProp, h as hideLabelProp, i as inlineProp, l as linkRoleProp, d as shortKeyProp, s as spanIconsProp, t as tabIndexProp, e as tooltipAlignProp, v as variantProp } from './component-DEwcJKDA.js';
import { d as buildDefaultPropsFromConfig } from './props-from-config-BOUcpF7e.js';
import { l as labelWithExpertSlotProp } from './label-with-expert-slot-D1tpX9DI.js';
import { p as popoverAlignProp, a as PopoverBehavior } from './component-CSsUaL_h.js';
import { B as BaseWebComponent } from './base-web-component-CYPdDdRn.js';
import { r as resolveButtonProps } from './resolve-props-DAVb5BM3.js';
import { T as TooltipBehavior } from './behavior-B6y5Gofe.js';
import { i as idProp } from './id-Bh4FF8c0.js';

const popoverButtonPropsConfig = {
    required: [labelWithExpertSlotProp],
    optional: [
        accessKeyProp,
        ariaDescriptionProp,
        ariaHasPopupProp,
        ariaSelectedProp,
        buttonCallbacksProp,
        buttonTypeProp,
        customClassProp,
        disabledProp,
        hideLabelProp,
        idProp,
        inlineProp,
        linkRoleProp,
        nameProp,
        popoverAlignProp,
        shortKeyProp,
        spanIconsProp,
        tabIndexProp,
        tooltipAlignProp,
        variantProp,
    ],
};

const createPopoverButtonItem = (options) => {
    var _a;
    const popoverBehavior = new PopoverBehavior(BaseWebComponent.stateLess);
    const tooltipBehavior = new TooltipBehavior(BaseWebComponent.stateLess);
    const ctaRef = createCtaRef();
    let popoverElement;
    let rootElement;
    const props = buildDefaultPropsFromConfig(popoverButtonPropsConfig);
    delete props.tabIndex;
    const applyDisabled = (value) => {
        disabledProp.apply(value, (v) => {
            props.disabled = v;
        });
    };
    applyDisabled(options.disabled);
    hideLabelProp.apply(options.hideLabel, (v) => {
        props.hideLabel = v;
    });
    spanIconsProp.apply(options.icons, (v) => {
        props.icons = v;
    });
    inlineProp.apply(false, (v) => {
        props.inline = v;
    });
    tooltipAlignProp.apply('top', (v) => {
        props.tooltipAlign = v;
    });
    buttonTypeProp.apply('button', (v) => {
        props.type = v;
    });
    labelWithExpertSlotProp.apply(options.label, (v) => {
        props.label = v;
    });
    let popoverAlign = popoverAlignProp.getDefaultValue();
    popoverAlignProp.apply(options.popoverAlign, (v) => {
        popoverAlign = v;
    });
    props.popoverAlign = popoverAlign;
    popoverBehavior.componentWillLoad({ align: popoverAlign });
    variantProp.apply((_a = X('buttonVariantDefault', options.getFlagHost())) !== null && _a !== void 0 ? _a : 'normal', (v) => {
        props.variant = v;
    });
    props.ariaDescriptionId = nonce();
    props.popoverId = createUniqueId('popover');
    const dispatch = (event) => {
        const target = options.getEventTarget ? options.getEventTarget() : rootElement;
        if (target) {
            dispatchDomEvent(target, event);
        }
    };
    const handleToggle = (event) => {
        options.setOpen(event.newState === 'open');
    };
    props.handleClick = (event) => {
        event.stopPropagation();
        tooltipBehavior.hideTooltip();
        popoverBehavior.setShow(!options.getOpen());
        dispatch(KolEvent.click);
    };
    props.handleMouseDown = () => dispatch(KolEvent.mousedown);
    props.handleFocus = () => dispatch(KolEvent.focus);
    props.handleBlur = () => dispatch(KolEvent.blur);
    props.refButton = (element) => {
        ctaRef(element);
        popoverBehavior.setTriggerElement(element);
    };
    props.refPopover = (element) => {
        popoverElement = element;
        popoverBehavior.setPopoverElementRef(element);
    };
    props.refTooltip = tooltipBehavior.setTooltipElementRef;
    const refRoot = (element) => {
        rootElement = element;
    };
    const loadTooltip = () => {
        tooltipBehavior.componentWillLoad({
            label: props.label,
            align: props.tooltipAlign,
        });
    };
    const applyPopoverButtonProps = (popoverButtonProps) => {
        var _a, _b;
        const resolved = resolveButtonProps(Object.assign(Object.assign({}, popoverButtonProps), { _on: undefined, _variant: (_a = popoverButtonProps._variant) !== null && _a !== void 0 ? _a : 'normal' }), options.getFlagHost());
        props.accessKey = resolved.accessKey;
        props.ariaDescription = resolved.ariaDescription;
        props.customClass = resolved.customClass;
        props.disabled = resolved.disabled;
        props.hideLabel = resolved.hideLabel;
        props.icons = resolved.icons;
        props.id = resolved.id;
        props.inline = resolved.inline;
        props.label = resolved.label;
        props.name = resolved.name;
        props.shortKey = resolved.shortKey;
        props.tabIndex = resolved.tabIndex;
        props.tooltipAlign = resolved.tooltipAlign;
        props.type = resolved.type;
        props.variant = resolved.variant;
        popoverAlignProp.apply((_b = popoverButtonProps._popoverAlign) !== null && _b !== void 0 ? _b : 'bottom', (v) => {
            props.popoverAlign = v;
            popoverBehavior.watchAlign(v);
        });
        loadTooltip();
    };
    loadTooltip();
    return {
        getFcProps: (popoverButtonProps) => {
            if (popoverButtonProps) {
                applyPopoverButtonProps(popoverButtonProps);
            }
            return Object.assign(Object.assign({}, props), { popoverOpen: options.getOpen(), ref: refRoot });
        },
        hide: () => popoverBehavior.setShow(false),
        setDisabled: applyDisabled,
        syncListeners: () => {
            if (ctaRef.el) {
                tooltipBehavior.syncListeners(undefined, ctaRef.el, true);
            }
            popoverElement === null || popoverElement === void 0 ? void 0 : popoverElement.addEventListener('toggle', handleToggle);
        },
        destroy: () => {
            tooltipBehavior.destroy();
            if (popoverElement) {
                popoverElement.removeEventListener('toggle', handleToggle);
                popoverElement = undefined;
            }
            popoverBehavior.destroy();
        },
    };
};

export { createPopoverButtonItem as c };
