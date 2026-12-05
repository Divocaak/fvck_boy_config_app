// @ts-nocheck
import { GRID_CONFIG } from "$lib/config/defaults.js";

export const initialSelection = { grid: "main", led: 0, leds: [0] };

export function clickSelection(sel, grid, index, shift) {
    if (sel.grid !== grid || !shift) {
        return { grid, led: index, leds: [index] };
    }

    let leds = sel.leds.includes(index)
        ? sel.leds.filter((i) => i !== index)
        : [...sel.leds, index];

    if (leds.length === 0) leds = [index];
    return { grid, led: index, leds };
}

// axis: "row" | "column" — selects the full line through the current LED
export function lineSelection(sel, grid, axis) {
    const { columns, rows } = GRID_CONFIG[grid];
    const index = sel.grid === grid ? sel.led : 0;

    if (axis === "row") {
        const start = Math.floor(index / columns) * columns;
        return {
            grid,
            led: start,
            leds: Array.from({ length: columns }, (_, i) => start + i),
        };
    }

    const column = index % columns;
    return {
        grid,
        led: column,
        leds: Array.from({ length: rows }, (_, i) => i * columns + column),
    };
}
