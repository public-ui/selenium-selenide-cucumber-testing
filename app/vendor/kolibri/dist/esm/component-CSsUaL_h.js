/*!
 * KoliBri - The accessible HTML-Standard
 */
import { c as createAlignPropDefinition } from './component-B8UMedaK.js';
import { a as alignProp, B as BaseBehavior, b as alignFloatingElements, c as autoUpdate } from './behavior-B6y5Gofe.js';
import './common-BdSzSIXg.js';
import { e as clsx, B as BemRootNodeFC } from './props-from-config-BOUcpF7e.js';
import { h } from './index-Bbr6Os1b.js';
import { B as ButtonFC } from './component-CNgECeRi.js';
import { a as __rest } from './tslib.es6-QNbPBOk5.js';
import { b as bem } from './bem-registry-SKACeCny.js';

const popoverAlignProp = createAlignPropDefinition('popoverAlign', 'bottom');

const popoverPropsConfig = {
    optional: [alignProp],
};

class PopoverBehavior extends BaseBehavior {
    constructor(stateAccess) {
        super(stateAccess, popoverPropsConfig);
        this.show = false;
        this.setPopoverElementRef = (element) => {
            this.popoverElement = element;
            this.arrowElement = element === null || element === void 0 ? void 0 : element.querySelector('.kol-popover__arrow');
        };
        this.setTriggerElement = (element) => {
            this.triggerElement = element;
        };
        this.alignPopover = async () => {
            if (!this.popoverElement || !this.triggerElement) {
                return;
            }
            await alignFloatingElements({
                align: this.getRenderProp('align'),
                referenceElement: this.triggerElement,
                arrowElement: this.arrowElement,
                floatingElement: this.popoverElement,
            });
        };
        this.setupAutoUpdate = () => {
            if (!this.popoverElement || !this.triggerElement || this.cleanupAutoUpdate) {
                return;
            }
            this.cleanupAutoUpdate = autoUpdate(this.triggerElement, this.popoverElement, () => {
                void this.alignPopover();
            });
        };
    }
    componentWillLoad(props) {
        this.watchAlign(props.align);
    }
    watchAlign(value) {
        alignProp.apply(value, (v) => {
            this.setRenderProp('align', v);
        });
    }
    setShow(value) {
        this.show = value;
        if (!this.popoverElement) {
            return;
        }
        if (this.popoverElement.isConnected) {
            this.toggleVisibility();
        }
        else {
            requestAnimationFrame(() => {
                this.toggleVisibility();
            });
        }
    }
    destroy() {
        var _a;
        (_a = this.cleanupAutoUpdate) === null || _a === void 0 ? void 0 : _a.call(this);
        this.cleanupAutoUpdate = undefined;
        this.popoverElement = undefined;
        this.arrowElement = undefined;
        this.triggerElement = undefined;
    }
    toggleVisibility() {
        var _a;
        if (!this.popoverElement) {
            return;
        }
        const isOpen = this.popoverElement.matches(':popover-open');
        if (this.show) {
            if (!isOpen) {
                try {
                    this.popoverElement.showPopover();
                    this.setupAutoUpdate();
                    void this.alignPopover();
                }
                catch (_b) {
                }
            }
        }
        else if (isOpen) {
            try {
                this.popoverElement.hidePopover();
                (_a = this.cleanupAutoUpdate) === null || _a === void 0 ? void 0 : _a.call(this);
                this.cleanupAutoUpdate = undefined;
            }
            catch (_c) {
            }
        }
    }
}

const popoverBem = bem.forBlock('kol-popover');
const PopoverFC = (props, children) => {
    const { align = 'bottom', popoverRef, arrowRef, class: classNames } = props, rest = __rest(props, ["align", "popoverRef", "arrowRef", "class"]);
    return (h("div", Object.assign({}, rest, { class: clsx(popoverBem(), classNames), ref: popoverRef, popover: "auto" }), h("div", { class: clsx(popoverBem('arrow'), popoverBem('arrow', { [align]: true })), ref: arrowRef }), children.length > 0 ? children : h("slot", null)));
};

const PopoverButtonFC = (props, children) => {
    const { accessKey, ariaDescription, ariaDescriptionId, ariaHasPopup, ariaSelected, customClass, disabled, handleBlur, handleClick, handleFocus, handleMouseDown, hideLabel, icons, id, inline, label, name, on, popoverAlign, popoverOpen, popoverId, ref, refButton, refPopover, refTooltip, role, shortKey, tabIndex, tooltipAlign, type, variant, } = props;
    return (h(BemRootNodeFC, { block: "kol-popover-button", class: props.class, ref: ref, modifiers: {
            open: popoverOpen,
            inline: inline === true,
        } }, h(ButtonFC, { accessKey: accessKey, ariaControls: popoverId, ariaDescription: ariaDescription, ariaDescriptionId: ariaDescriptionId, ariaExpanded: popoverOpen ? 'true' : 'false', ariaHasPopup: ariaHasPopup, ariaSelected: ariaSelected, customClass: customClass, disabled: disabled, handleBlur: handleBlur, handleClick: handleClick, handleFocus: handleFocus, handleMouseDown: handleMouseDown, hideLabel: hideLabel, icons: icons, id: id, inline: inline, label: label, name: name, on: on, refButton: refButton, refTooltip: refTooltip, role: role, shortKey: shortKey, tabIndex: tabIndex, tooltipAlign: tooltipAlign, type: type, variant: variant }), h(PopoverFC, { align: popoverAlign, class: "kol-popover-button__popover", id: popoverId, popoverRef: refPopover }, children)));
};

export { PopoverButtonFC as P, PopoverBehavior as a, popoverAlignProp as p };
