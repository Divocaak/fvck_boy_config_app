
// @ts-nocheck

import { limitColor } from "$lib/ColorEditor/configEdit.js";
import { GRID_CONFIG, LED_INTENSITY_LIMITS } from "./defaults.js";

export const generateHardwareConfig = (config) =>
    flattenConfig(config, { limit: true, firmwareIndices: true });

export const generateProjectConfig = (config) =>
    flattenConfig(config);

export const serializeConfig = (config, pretty = true) =>
    JSON.stringify(config, null, pretty ? 4 : 0);

const limitStates = (states) =>
    Object.fromEntries(
        Object.entries(states).map(([state, color]) => [
            state,
            limitColor(color, LED_INTENSITY_LIMITS[state]),
        ])
    );

// Convert row-major, zero-based index to column-major, one-based index.
function toFirmwareIndex(index, grid) {
    const { rows, columns } = GRID_CONFIG[grid];

    const row = Math.floor(index / columns);
    const column = index % columns;

    return column * rows + row;
}

export function flattenConfig(
    config,
    { limit = false, firmwareIndices = false } = {}
) {
    const states = (s) => (limit ? limitStates(s) : { ...s });

    const leds = {};

    for (const [grid, entries] of Object.entries(config.leds)) {
        leds[grid] = {};

        for (const [index, led] of Object.entries(entries)) {
            const outputIndex = firmwareIndices
                ? toFirmwareIndex(Number(index), grid)
                : Number(index);

            leds[grid][outputIndex] = Object.fromEntries(
                Object.entries(led.layers ?? {}).map(
                    ([layer, { states: s }]) => [layer, states(s)]
                )
            );
        }
    }

    const layers = Object.fromEntries(
        Object.entries(config.layers).map(
            ([layer, { states: s }]) => [layer, { states: states(s) }]
        )
    );

    return { ...config, layers, leds };
}

export function unflattenConfig(flat) {
    const leds = {};

    for (const [grid, entries] of Object.entries(flat.leds)) {
        leds[grid] = {};

        for (const [index, layers] of Object.entries(entries)) {
            leds[grid][index] = {
                layers: Object.fromEntries(
                    Object.entries(layers).map(
                        ([layer, states]) => [layer, { states }]
                    )
                ),
            };
        }
    }

    return { ...flat, leds };
}
