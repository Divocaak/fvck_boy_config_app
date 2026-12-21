// @ts-nocheck
import { LED_INTENSITY_LIMITS } from "$lib/config/defaults.js";

export const cloneConfig = (config) => JSON.parse(JSON.stringify(config));

export function hasLedOverride(config, grid, index, layer, state) {
    return !!config.leds[grid]?.[index]?.layers?.[layer]?.states?.[state];
}

export function setColor(config, { scope, layer, state, grid, leds }, color) {
    const next = cloneConfig(config);

    if (scope === "layer") {
        next.layers[layer].states[state] = color;
        return next;
    }

    for (const index of leds) {
        const led = (next.leds[grid][index] ??= { layers: {} });
        led.layers ??= {};
        led.layers[layer] ??= { states: {} };
        led.layers[layer].states[state] = color;
    }
    return next;
}

export function clearOverride(config, { layer, state, grid, leds }) {
    const next = cloneConfig(config);

    for (const index of leds) {
        const led = next.leds[grid][index];
        const states = led?.layers?.[layer]?.states;
        if (!states) continue;

        delete states[state];
        if (!Object.keys(states).length) delete led.layers[layer];
        if (!Object.keys(led.layers).length) delete led.layers;
        if (!Object.keys(led).length) delete next.leds[grid][index];
    }
    return next;
}

// configEdit.js
export function flattenConfig(config, { limit = false } = {}) {
    const states = (s) => (limit ? limitStates(s) : { ...s });

    const leds = {};
    for (const [grid, entries] of Object.entries(config.leds)) {
        leds[grid] = {};
        for (const [index, led] of Object.entries(entries)) {
            leds[grid][index] = Object.fromEntries(
                Object.entries(led.layers ?? {}).map(([layer, { states: s }]) => [
                    layer,
                    states(s),
                ]),
            );
        }
    }

    const layers = Object.fromEntries(
        Object.entries(config.layers).map(([layer, { states: s }]) => [
            layer,
            { states: states(s) },
        ]),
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
                    Object.entries(layers).map(([layer, states]) => [layer, { states }]),
                ),
            };
        }
    }

    return { ...flat, leds };
}

export function limitColor(hex, limit) {
    const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
    const max = Math.max(...rgb);
    if (max <= limit) return hex;

    const k = limit / max;
    return (
        "#" +
        rgb.map((c) => Math.round(c * k).toString(16).padStart(2, "0")).join("")
    );
}

const limitStates = (states) =>
    Object.fromEntries(
        Object.entries(states).map(([state, color]) => [
            state,
            limitColor(color, LED_INTENSITY_LIMITS[state]),
        ]),
    );