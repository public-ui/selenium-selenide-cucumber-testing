/*!
 * KoliBri - The accessible HTML-Standard
 */
import './common-BdSzSIXg.js';
import { l as levelProp } from './level-BVXGgbSM.js';
import { a as createCallbacksPropDefinition, g as getBlockBem, e as clsx, B as BemRootNodeFC } from './props-from-config-BOUcpF7e.js';
import { d as disabledProp } from './disabled-B2o4Ctgy.js';
import { l as labelLangSegmentsProp } from './label-lang-segment-C5LYGOHt.js';
import { o as openProp } from './open-DPP79Urq.js';
import { h } from './index-Bbr6Os1b.js';
import { K as KolHeadingFc } from './Heading-BubZbykM.js';
import { p as preventFocus } from './element-interaction-sGYdEpmv.js';
import { S as SpanFC } from './component-hiabKVP3.js';
import { d as dispatchDomEvent, K as KolEvent } from './events-CRHxtwup.js';

const collapsibleCallbacksProp = createCallbacksPropDefinition();

const collapsiblePropsConfig = {
    optional: [collapsibleCallbacksProp, disabledProp, levelProp, openProp],
    required: [labelLangSegmentsProp],
};

const CollapsibleFC = ({ block, contentClass, controlId, detailsOpen, disabled, expanded, handleToggle, headingId, icons, label, level, refHeadingButton, transitionMs }, children) => {
    const blockBem = getBlockBem(block);
    return (h(BemRootNodeFC, { component: "details", block: block, modifiers: {
            disabled: disabled === true,
            open: expanded === true,
        }, open: detailsOpen === true, style: { '--collapsible-transition-duration': `${transitionMs}ms` } }, h("summary", { "aria-controls": controlId, "aria-disabled": disabled === true ? 'true' : undefined, class: blockBem('heading'), id: headingId, onClick: handleToggle, onMouseDown: disabled === true ? preventFocus : undefined, ref: refHeadingButton, tabIndex: disabled === true ? -1 : undefined }, h(KolHeadingFc, { level: level !== null && level !== void 0 ? level : 0 }, h(SpanFC, { icons: icons, label: label }))), h("div", { class: blockBem('wrapper') }, h("div", { class: blockBem('wrapper-animation') }, h("div", { "aria-hidden": expanded === false ? 'true' : undefined, "aria-labelledby": headingId, class: clsx(blockBem('content'), contentClass), id: controlId, role: "region" }, children)))));
};

const DEFAULT_COLLAPSIBLE_TRANSITION_MS = 300;
function onNextFrame(callback) {
    if (typeof requestAnimationFrame === 'function') {
        const handle = requestAnimationFrame(callback);
        return () => cancelAnimationFrame(handle);
    }
    const handle = setTimeout(callback, 0);
    return () => clearTimeout(handle);
}
function createCollapsibleOpenAnimation({ getTransitionMs, setDetailsOpen, setExpanded }) {
    let cancelPendingFrame;
    let collapseTimeout;
    const clearPending = () => {
        cancelPendingFrame === null || cancelPendingFrame === void 0 ? void 0 : cancelPendingFrame();
        cancelPendingFrame = undefined;
        clearTimeout(collapseTimeout);
        collapseTimeout = undefined;
    };
    return {
        syncOpen(open, animate) {
            clearPending();
            if (open) {
                setDetailsOpen(true);
                if (animate) {
                    cancelPendingFrame = onNextFrame(() => setExpanded(true));
                }
                else {
                    setExpanded(true);
                }
                return;
            }
            setExpanded(false);
            if (animate) {
                collapseTimeout = setTimeout(() => setDetailsOpen(false), getTransitionMs());
            }
            else {
                setDetailsOpen(false);
            }
        },
        dispose: clearPending,
    };
}

const ANNOUNCE_DELAY_MS = 25;
function createCollapsibleToggleHandler({ getHost, getOn, isDisabled, isOpen, setOpen }) {
    return (event) => {
        event.preventDefault();
        if (isDisabled()) {
            return;
        }
        const open = !isOpen();
        setOpen(open);
        setTimeout(() => {
            var _a, _b;
            const host = getHost();
            if (host) {
                dispatchDomEvent(host, KolEvent.click, open);
                dispatchDomEvent(host, KolEvent.toggle, open);
            }
            const on = getOn();
            (_a = on.onClick) === null || _a === void 0 ? void 0 : _a.call(on, event, open);
            (_b = on.onToggle) === null || _b === void 0 ? void 0 : _b.call(on, event, open);
        }, ANNOUNCE_DELAY_MS);
    };
}

export { CollapsibleFC as C, DEFAULT_COLLAPSIBLE_TRANSITION_MS as D, createCollapsibleToggleHandler as a, collapsiblePropsConfig as b, createCollapsibleOpenAnimation as c, collapsibleCallbacksProp as d };
