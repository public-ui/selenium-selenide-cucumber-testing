/*!
 * KoliBri - The accessible HTML-Standard
 */
import { r as registerInstance } from './index-Bbr6Os1b.js';
import './common-BdSzSIXg.js';

const TestComponent = class {
    constructor(hostRef) {
        if (new.target === TestComponent)
            registerInstance(this, hostRef);
    }
};

export { TestComponent as test_component };
