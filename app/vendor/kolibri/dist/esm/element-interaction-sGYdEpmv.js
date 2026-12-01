/*!
 * KoliBri - The accessible HTML-Standard
 */
import { w as waitForThemed, s as setFocus, d as delegateFocus$1 } from './element-focus-BIRmGg5W.js';

const MAX_CLICK_ATTEMPTS = 3;
async function delegateClick$1(host, callback) {
    try {
        if (!host.hasAttribute('data-themed')) {
            await waitForThemed(host);
        }
        await callback();
    }
    catch (_a) {
        throw new Error(`The interactive element inside the KoliBri web component could not be clicked. Try calling the click method on the web component after a short delay again.`);
    }
}
function isElementVisible(element) {
    if (!element)
        return false;
    const rect = element.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
}
async function setClick(element) {
    let attempts = 0;
    do {
        if (element) {
            element.click();
        }
        await new Promise((r) => requestAnimationFrame(r));
        attempts++;
    } while (!isElementVisible(element) && attempts < MAX_CLICK_ATTEMPTS);
}

function createCtaRef(isInactive) {
    let element;
    const ref = ((el) => {
        element = el;
    });
    Object.defineProperty(ref, 'el', {
        get: () => ((isInactive === null || isInactive === void 0 ? void 0 : isInactive()) === true ? undefined : element),
        set: (el) => {
            element = el;
        },
    });
    return ref;
}
const preventFocus = (event) => event.preventDefault();
function makeMethodDecorator(fn) {
    return (_target, _key, descriptor) => {
        descriptor.value = async function () {
            return fn(this);
        };
        return descriptor;
    };
}
function makeFocusDecorator(fn) {
    return (_target, _key, descriptor) => {
        descriptor.value = async function (options) {
            return fn(this, options);
        };
        return descriptor;
    };
}
function directFocus(refPropName) {
    return makeFocusDecorator((self, options) => {
        var _a;
        const element = (_a = self[refPropName]) === null || _a === void 0 ? void 0 : _a.el;
        return element ? setFocus(element, options) : Promise.resolve();
    });
}
function delegateFocus(refPropName) {
    return makeFocusDecorator((self, options) => {
        const host = self['host'];
        if (!host)
            return Promise.resolve();
        return delegateFocus$1(host, () => {
            var _a;
            const element = (_a = self[refPropName]) === null || _a === void 0 ? void 0 : _a.el;
            return element ? setFocus(element, options) : Promise.resolve();
        });
    });
}
function delegateClick(refPropName) {
    return makeMethodDecorator((self) => delegateClick$1(self['host'], () => {
        const element = self[refPropName].el;
        return element ? setClick(element) : Promise.resolve();
    }));
}

export { delegateClick as a, delegateClick$1 as b, createCtaRef as c, delegateFocus as d, directFocus as e, preventFocus as p, setClick as s };
