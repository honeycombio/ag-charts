import {
    DEFAULT_FINANCIAL_CHARTS_ANNOTATION_BACKGROUND_FILL,
    DEFAULT_FINANCIAL_CHARTS_ANNOTATION_COLOR,
    getSequentialColors,
} from 'ag-charts-core';

import { ChartTheme } from './chartTheme';

const RAINBOW_FILLS = {
    RED: '#e63946',
    ORANGE: '#f77f00',
    YELLOW: '#fcbf49',
    GREEN: '#2a9d8f',
    CYAN: '#00b4d8',
    BLUE: '#3a86ff',
    VIOLET: '#8338ec',
    MAGENTA: '#ff006e',
    BROWN: '#9c6644',
    GRAY: '#6c757d',
};

const RAINBOW_STROKES = {
    RED: '#b82d38',
    ORANGE: '#c66600',
    YELLOW: '#ca993a',
    GREEN: '#227d72',
    CYAN: '#0090ad',
    BLUE: '#2e6bcc',
    VIOLET: '#6929bd',
    MAGENTA: '#cc0058',
    BROWN: '#7d5136',
    GRAY: '#565e64',
};

export class RainbowLight extends ChartTheme {
    override getDefaultColors() {
        return {
            ...super.getDefaultColors(),
            fills: RAINBOW_FILLS,
            fillsFallback: Object.values(RAINBOW_FILLS),
            strokes: RAINBOW_STROKES,
            sequentialColors: getSequentialColors(RAINBOW_FILLS),
            divergingColors: [RAINBOW_FILLS.RED, RAINBOW_FILLS.YELLOW, RAINBOW_FILLS.GREEN],
            hierarchyColors: [],
            secondSequentialColors: [
                '#3a86ff',
                '#4d92ff',
                '#609eff',
                '#73aaff',
                '#86b6ff',
                '#99c2ff',
                '#acceff',
                '#bfdaff',
            ],
            secondDivergingColors: [RAINBOW_FILLS.GREEN, RAINBOW_FILLS.YELLOW, RAINBOW_FILLS.RED],
            secondHierarchyColors: [],
            up: { fill: RAINBOW_FILLS.GREEN, stroke: RAINBOW_STROKES.GREEN },
            down: { fill: RAINBOW_FILLS.RED, stroke: RAINBOW_STROKES.RED },
            neutral: { fill: RAINBOW_FILLS.GRAY, stroke: RAINBOW_STROKES.GRAY },
            altUp: { fill: RAINBOW_FILLS.BLUE, stroke: RAINBOW_STROKES.BLUE },
            altDown: { fill: RAINBOW_FILLS.ORANGE, stroke: RAINBOW_STROKES.ORANGE },
            altNeutral: { fill: RAINBOW_FILLS.GRAY, stroke: RAINBOW_STROKES.GRAY },
        };
    }

    override getTemplateParameters() {
        const params = super.getTemplateParameters();

        params.set(DEFAULT_FINANCIAL_CHARTS_ANNOTATION_COLOR, RAINBOW_FILLS.BLUE);
        params.set(DEFAULT_FINANCIAL_CHARTS_ANNOTATION_BACKGROUND_FILL, RAINBOW_FILLS.BLUE);

        return params;
    }
}
