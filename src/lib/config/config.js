// @ts-nocheck

import {
    DEFAULT_CONFIG,
    CONFIG_VERSION,
    LED_STATES,
    GRID_CONFIG
} from './defaults.js';

const isColor = (value) =>
    typeof value === 'string' &&
    /^#[0-9A-Fa-f]{6}$/.test(value);

function validateStateColors(states, required = false) {
    if (!states || typeof states !== 'object' || Array.isArray(states)) {
        throw new Error('Invalid state colors');
    }

    for (const [state, color] of Object.entries(states)) {
        if (!LED_STATES.some(item => item.id === state)) {
            throw new Error(`Unknown LED state: ${state}`);
        }

        if (!isColor(color)) {
            throw new Error(`Invalid color for ${state}`);
        }
    }

    if (required) {
        for (const state of LED_STATES) {
            if (!isColor(states[state.id])) {
                throw new Error(`Missing color: ${state.id}`);
            }
        }
    }
}

export function createDefaultConfig() {
    return structuredClone(DEFAULT_CONFIG);
}

export function validateConfig(config) {
    if (!config || typeof config !== 'object') {
        throw new Error('Invalid configuration');
    }

    if (config.version !== CONFIG_VERSION) {
        throw new Error('Unsupported configuration version');
    }

    for (const layer of ['A', 'B']) {
        validateStateColors(config.layers?.[layer]?.states, true);
    }

    for (const grid of Object.keys(GRID_CONFIG)) {
        const leds = config.leds?.[grid];

        if (!leds || typeof leds !== 'object' || Array.isArray(leds)) {
            throw new Error(`Invalid LED collection: ${grid}`);
        }

        for (const [id, led] of Object.entries(leds)) {
            const index = Number(id);

            if (
                !Number.isInteger(index) ||
                index < 0 ||
                index >= GRID_CONFIG[grid].count
            ) {
                throw new Error(`Invalid LED index: ${grid}/${id}`);
            }

            for (const layer of ['A', 'B']) {
                validateStateColors(led?.layers?.[layer]?.states ?? {});
            }
        }
    }

    return true;
}

export function getLedColor(config, grid, index, layer, state) {
    return (
        config.leds?.[grid]?.[index]?.layers?.[layer]?.states?.[state] ??
        config.layers?.[layer]?.states?.[state]
    );
}

export function serializeConfig(config) {
    validateConfig(config);
    return JSON.stringify(config, null, 2);
}

export function parseConfig(json) {
    const config = JSON.parse(json);
    validateConfig(config);
    return config;
}