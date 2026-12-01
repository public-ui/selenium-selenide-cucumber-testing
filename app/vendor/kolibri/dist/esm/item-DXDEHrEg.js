/*!
 * KoliBri - The accessible HTML-Standard
 */
import { o as onLocationChange } from './ariaCurrentService-YoLNpD5S.js';
import { s as setEventTarget } from './common-BdSzSIXg.js';
import { n as nonce } from './dev.utils-B0t4rcBV.js';
import { c as createCtaRef } from './element-interaction-sGYdEpmv.js';
import { d as dispatchDomEvent, K as KolEvent } from './events-CRHxtwup.js';
import { B as BaseWebComponent } from './base-web-component-CYPdDdRn.js';
import { T as TooltipBehavior } from './behavior-B6y5Gofe.js';
import { r as resolveLinkProps } from './resolve-props-CL8wxjtP.js';

const createLinkItem = (requestRender) => {
    const tooltipBehavior = new TooltipBehavior(BaseWebComponent.stateLess);
    const ctaRef = createCtaRef();
    const ariaDescriptionId = nonce();
    let resolved;
    let ariaCurrent = '';
    let rootElement;
    let unsubscribe;
    let subscribing = false;
    const getHref = () => (typeof (resolved === null || resolved === void 0 ? void 0 : resolved.href) === 'string' ? resolved.href : '');
    const getTooltipLabel = () => {
        const label = resolved === null || resolved === void 0 ? void 0 : resolved.label;
        return typeof label === 'string' && label.length > 0 ? label : getHref();
    };
    const handleLocationChange = (location) => {
        const next = location === (resolved === null || resolved === void 0 ? void 0 : resolved.href) ? resolved.ariaCurrentValue : '';
        if (ariaCurrent !== next) {
            ariaCurrent = next;
            if (!subscribing) {
                requestRender();
            }
        }
    };
    const handleAnchorClick = (event) => {
        tooltipBehavior.hideTooltip();
        if ((resolved === null || resolved === void 0 ? void 0 : resolved.disabled) === true) {
            event.preventDefault();
            return;
        }
        const href = getHref();
        const on = resolved === null || resolved === void 0 ? void 0 : resolved.on;
        if (typeof (on === null || on === void 0 ? void 0 : on.onClick) === 'function') {
            setEventTarget(event, ctaRef.el);
            on.onClick(event, href);
        }
        if (rootElement) {
            dispatchDomEvent(rootElement, KolEvent.click, href);
        }
    };
    const refRoot = (element) => {
        if (element) {
            rootElement = element;
        }
    };
    return {
        getFcProps: (props, rootAttributes) => {
            resolved = resolveLinkProps(props);
            if (!unsubscribe) {
                subscribing = true;
                unsubscribe = onLocationChange(handleLocationChange);
                subscribing = false;
            }
            tooltipBehavior.componentWillLoad({
                label: getTooltipLabel(),
                align: resolved.tooltipAlign,
            });
            return Object.assign(Object.assign(Object.assign({}, resolved), rootAttributes), { ariaCurrent,
                ariaDescriptionId, expertSlot: props._label === '', handleAnchorClick, ref: refRoot, refAnchor: ctaRef, refTooltip: tooltipBehavior.setTooltipElementRef });
        },
        syncListeners: () => {
            if (ctaRef.el) {
                tooltipBehavior.syncListeners(undefined, ctaRef.el, true);
            }
        },
        destroy: () => {
            unsubscribe === null || unsubscribe === void 0 ? void 0 : unsubscribe();
            unsubscribe = undefined;
            tooltipBehavior.destroy();
        },
    };
};

export { createLinkItem as c };
