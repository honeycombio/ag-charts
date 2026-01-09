import {
    DEFAULT_FINANCIAL_CHARTS_ANNOTATION_BACKGROUND_FILL,
    DEFAULT_FINANCIAL_CHARTS_ANNOTATION_COLOR,
    getSequentialColors,
} from 'ag-charts-core';

import { DarkTheme } from './darkTheme';

const RAINBOW_DARK_FILLS = {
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

const RAINBOW_DARK_STROKES = {
    RED: '#ff6b6b',
    ORANGE: '#ffab4d',
    YELLOW: '#ffd97d',
    GREEN: '#4dcfbf',
    CYAN: '#4dd4ec',
    BLUE: '#6ba3ff',
    VIOLET: '#a66bff',
    MAGENTA: '#ff4d94',
    BROWN: '#c08b65',
    GRAY: '#8b959e',
};

export class RainbowDark extends DarkTheme {
    override getDefaultColors() {
        return {
            fills: RAINBOW_DARK_FILLS,
            fillsFallback: Object.values(RAINBOW_DARK_FILLS),
            strokes: RAINBOW_DARK_STROKES,
            sequentialColors: getSequentialColors(RAINBOW_DARK_FILLS),
            divergingColors: [RAINBOW_DARK_FILLS.RED, RAINBOW_DARK_FILLS.YELLOW, RAINBOW_DARK_FILLS.GREEN],
            hierarchyColors: [],
            secondSequentialColors: [
                '#3a86ff',
                '#3479e6',
                '#2e6bcc',
                '#285eb3',
                '#225099',
                '#1c4380',
                '#163566',
                '#10284d',
            ],
            secondDivergingColors: [RAINBOW_DARK_FILLS.GREEN, RAINBOW_DARK_FILLS.YELLOW, RAINBOW_DARK_FILLS.RED],
            secondHierarchyColors: [],
            up: { fill: RAINBOW_DARK_FILLS.GREEN, stroke: RAINBOW_DARK_STROKES.GREEN },
            down: { fill: RAINBOW_DARK_FILLS.RED, stroke: RAINBOW_DARK_STROKES.RED },
            neutral: { fill: RAINBOW_DARK_FILLS.GRAY, stroke: RAINBOW_DARK_STROKES.GRAY },
            altUp: { fill: RAINBOW_DARK_FILLS.BLUE, stroke: RAINBOW_DARK_STROKES.BLUE },
            altDown: { fill: RAINBOW_DARK_FILLS.ORANGE, stroke: RAINBOW_DARK_STROKES.ORANGE },
            altNeutral: { fill: RAINBOW_DARK_FILLS.GRAY, stroke: RAINBOW_DARK_STROKES.GRAY },
        };
    }

    override getTemplateParameters() {
        const params = super.getTemplateParameters();

        params.set(DEFAULT_FINANCIAL_CHARTS_ANNOTATION_COLOR, RAINBOW_DARK_FILLS.BLUE);
        params.set(DEFAULT_FINANCIAL_CHARTS_ANNOTATION_BACKGROUND_FILL, RAINBOW_DARK_FILLS.BLUE);

        return params;
    }
}
