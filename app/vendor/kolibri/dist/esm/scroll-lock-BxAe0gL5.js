/*!
 * KoliBri - The accessible HTML-Standard
 */
import { h } from './index-Bbr6Os1b.js';
import { b as bem } from './bem-registry-SKACeCny.js';
import { e as clsx, B as BemRootNodeFC } from './props-from-config-BOUcpF7e.js';

const dialogBem = bem.forBlock('kol-dialog');
const modalBem = bem.forBlock('kol-modal');
const DialogFC = (props, children) => {
    const { class: hostClass, elementClass, handleCancel, handleClose, label, labelledBy, modal, refDialog, variant, width } = props;
    if (variant !== undefined) {
        return (h(BemRootNodeFC, { component: "dialog", "aria-label": labelledBy ? undefined : label, "aria-labelledby": labelledBy, "aria-modal": modal ? 'true' : 'false', block: "kol-dialog", class: clsx(modalBem(), dialogBem(variant), modalBem(variant), hostClass), onCancel: handleCancel, onClose: handleClose, ref: refDialog, style: width ? { width } : undefined }, children));
    }
    return (h("dialog", { "aria-label": labelledBy ? undefined : label, "aria-labelledby": labelledBy, "aria-modal": modal ? 'true' : 'false', class: clsx(elementClass, hostClass), onCancel: handleCancel, onClose: handleClose, ref: refDialog, style: width ? { width } : undefined }, children));
};

const SCROLL_LOCK_OWNERS = new Set();
let previousOverflow = null;
let previousPaddingRight = null;
function lockScroll(owner) {
    if (typeof document === 'undefined' || typeof window === 'undefined') {
        return;
    }
    if (SCROLL_LOCK_OWNERS.has(owner)) {
        return;
    }
    if (SCROLL_LOCK_OWNERS.size === 0) {
        const docEl = document.documentElement;
        previousOverflow = docEl.style.getPropertyValue('overflow');
        previousPaddingRight = docEl.style.getPropertyValue('padding-right');
        const scrollbarWidth = window.innerWidth - docEl.clientWidth;
        if (scrollbarWidth > 0) {
            const currentPaddingRight = Number.parseFloat(window.getComputedStyle(docEl).paddingRight) || 0;
            docEl.style.setProperty('padding-right', `${currentPaddingRight + scrollbarWidth}px`);
        }
        docEl.style.setProperty('overflow', 'hidden');
    }
    SCROLL_LOCK_OWNERS.add(owner);
}
function unlockScroll(owner) {
    if (typeof document === 'undefined' || typeof window === 'undefined') {
        return;
    }
    if (!SCROLL_LOCK_OWNERS.delete(owner)) {
        return;
    }
    if (SCROLL_LOCK_OWNERS.size === 0) {
        const docEl = document.documentElement;
        if (previousOverflow) {
            docEl.style.setProperty('overflow', previousOverflow);
        }
        else {
            docEl.style.removeProperty('overflow');
        }
        if (previousPaddingRight) {
            docEl.style.setProperty('padding-right', previousPaddingRight);
        }
        else {
            docEl.style.removeProperty('padding-right');
        }
        previousOverflow = null;
        previousPaddingRight = null;
    }
}

export { DialogFC as D, lockScroll as l, unlockScroll as u };
