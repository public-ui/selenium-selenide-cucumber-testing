/*!
 * KoliBri - The accessible HTML-Standard
 */
import { p as propagateSubmitEventToForm, a as propagateResetEventToForm } from './controller-CZcQ57AP.js';
import { s as setEventTarget } from './common-BdSzSIXg.js';
import { n as nonce } from './dev.utils-B0t4rcBV.js';
import { c as createCtaRef } from './element-interaction-sGYdEpmv.js';
import { d as dispatchDomEvent, K as KolEvent } from './events-CRHxtwup.js';
import { B as BaseWebComponent } from './base-web-component-CYPdDdRn.js';
import { T as TooltipBehavior } from './behavior-B6y5Gofe.js';
import { r as resolveButtonProps } from './resolve-props-DAVb5BM3.js';

const createButtonItem = (getFlagHost) => {
    const tooltipBehavior = new TooltipBehavior(BaseWebComponent.stateLess);
    const ctaRef = createCtaRef();
    const ariaDescriptionId = nonce();
    let resolved;
    let value;
    let rootElement;
    const dispatch = (event, detail) => {
        if (rootElement) {
            dispatchDomEvent(rootElement, event, detail);
        }
    };
    const handleClick = (event) => {
        event.stopPropagation();
        tooltipBehavior.hideTooltip();
        if ((resolved === null || resolved === void 0 ? void 0 : resolved.type) === 'submit') {
            propagateSubmitEventToForm({ form: rootElement});
        }
        else if ((resolved === null || resolved === void 0 ? void 0 : resolved.type) === 'reset') {
            propagateResetEventToForm({ form: rootElement});
        }
        else {
            const onClick = resolved === null || resolved === void 0 ? void 0 : resolved.on.onClick;
            if (typeof onClick === 'function') {
                setEventTarget(event, ctaRef.el);
                onClick(event, value);
            }
        }
        dispatch(KolEvent.click, value);
    };
    const handleMouseDown = (event) => {
        var _a, _b;
        (_b = resolved === null || resolved === void 0 ? void 0 : (_a = resolved.on).onMouseDown) === null || _b === void 0 ? void 0 : _b.call(_a, event);
        dispatch(KolEvent.mousedown);
    };
    const handleFocus = (event) => {
        var _a, _b;
        (_b = resolved === null || resolved === void 0 ? void 0 : (_a = resolved.on).onFocus) === null || _b === void 0 ? void 0 : _b.call(_a, event);
        dispatch(KolEvent.focus);
    };
    const handleBlur = (event) => {
        var _a, _b;
        (_b = resolved === null || resolved === void 0 ? void 0 : (_a = resolved.on).onBlur) === null || _b === void 0 ? void 0 : _b.call(_a, event);
        dispatch(KolEvent.blur);
    };
    const refRoot = (element) => {
        if (element) {
            rootElement = element;
        }
    };
    return {
        getFcProps: (props, rootAttributes) => {
            resolved = resolveButtonProps(props, getFlagHost());
            value = props._value;
            tooltipBehavior.componentWillLoad({
                label: resolved.label,
                align: resolved.tooltipAlign,
            });
            return Object.assign(Object.assign(Object.assign({}, resolved), rootAttributes), { ariaDescriptionId,
                handleBlur,
                handleClick,
                handleFocus,
                handleMouseDown, ref: refRoot, refButton: ctaRef, refTooltip: tooltipBehavior.setTooltipElementRef });
        },
        getElement: () => ctaRef.el,
        getRootElement: () => rootElement,
        syncListeners: () => {
            if (ctaRef.el) {
                tooltipBehavior.syncListeners(undefined, ctaRef.el, true);
            }
        },
        destroy: () => {
            tooltipBehavior.destroy();
        },
    };
};

export { createButtonItem as c };
