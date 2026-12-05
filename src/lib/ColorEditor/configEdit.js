// @ts-nocheck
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

export function flattenConfig(config) {
    const leds = {};

    for (const [grid, entries] of Object.entries(config.leds)) {
        leds[grid] = {};

        for (const [index, led] of Object.entries(entries)) {
            leds[grid][index] = Object.fromEntries(
                Object.entries(led.layers ?? {}).map(([layer, { states }]) => [
                    layer,
                    { ...states },
                ]),
            );
        }
    }

    return { ...config, leds };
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