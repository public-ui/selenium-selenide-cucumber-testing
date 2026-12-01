/*!
 * KoliBri - The accessible HTML-Standard
 */
import { L as Log, d as de, w } from './common-BdSzSIXg.js';
import { a as setMode } from './index-Bbr6Os1b.js';

var script = () => {
    setMode((elm) => {
        try {
            if (elm.shadowRoot instanceof ShadowRoot) {
                de(elm, w(elm));
            }
        }
        catch (_a) {
        }
        return 'default';
    });
    import('./devtools-DuJRc6wJ.js')
        .then((devTools) => {
        if (typeof devTools === 'object' && devTools !== null && typeof devTools.initialize === 'function') {
            devTools.initialize();
        }
    })
        .catch((error) => {
        Log.error(error);
    });
};

const appGlobalScript = script || (() => {});
const globalScripts = appGlobalScript;

export { globalScripts as g };
