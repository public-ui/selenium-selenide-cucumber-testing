/*!
 * KoliBri - The accessible HTML-Standard
 */
import { z as rgba$1, A as s } from './common-BdSzSIXg.js';
import { A as rgba } from './props-from-config-BOUcpF7e.js';

const getContrastYIQ = (r, g, b) => {
    const yiq = (r * 299 + g * 587 + b * 114) / 1000;
    return yiq >= 128 ? -1 : 1;
};
const calcColorContrast = (baseColor, contrastColor, ratio, dir = 1) => {
    const color = [
        Math.max(Math.min(Math.round(contrastColor[0] + dir * Math.max(1, contrastColor[0] / 100)), 255), 0),
        Math.max(Math.min(Math.round(contrastColor[1] + dir * Math.max(1, contrastColor[1] / 100)), 255), 0),
        Math.max(Math.min(Math.round(contrastColor[2] + dir * Math.max(1, contrastColor[2] / 100)), 255), 0),
    ];
    const contrast = s(rgba$1.hex(`rgba(${baseColor.join(',')},1)`), rgba$1.hex(`rgba(${color.join(',')},1)`));
    const summe = color[0] + color[1] + color[2];
    if (summe === 0 || summe === 765 || contrast > ratio) {
        return {
            background: baseColor,
            foreground: color,
            contrast,
        };
    }
    else {
        return calcColorContrast(baseColor, color, ratio, dir);
    }
};
const chooseColorContrast = (baseColor, contrastColor, ratio) => {
    const dir = getContrastYIQ(baseColor[0], baseColor[1], baseColor[2]);
    const suggested = calcColorContrast(baseColor, contrastColor, ratio, dir);
    if (suggested.contrast >= ratio) {
        return suggested;
    }
    const opposite = calcColorContrast(baseColor, contrastColor, ratio, -dir);
    return opposite.contrast > suggested.contrast ? opposite : suggested;
};
const createContrastColorPair = (color, contrastRatio = 7) => {
    let baseColor = [0, 0, 0, 1];
    let contrastColor = [255, 255, 255, 1];
    if (typeof color === 'string') {
        baseColor = rgba(color);
        contrastColor = baseColor;
    }
    else if (typeof color === 'object' && color !== null && typeof color.background === 'string' && typeof color.foreground === 'string') {
        baseColor = rgba(color.background);
        if (typeof color.foreground === 'string') {
            contrastColor = rgba(color.foreground);
        }
        else {
            contrastColor = baseColor;
        }
    }
    const colorContrast = chooseColorContrast([baseColor[0], baseColor[1], baseColor[2]], [contrastColor[0], contrastColor[1], contrastColor[2]], contrastRatio);
    contrastColor = [...colorContrast.foreground, 1];
    return {
        background: rgba$1.hex(`rgba(${baseColor.join(',')})`),
        foreground: rgba$1.hex(`rgba(${contrastColor.join(',')})`),
        contrast: colorContrast.contrast,
    };
};

export { createContrastColorPair as c };
