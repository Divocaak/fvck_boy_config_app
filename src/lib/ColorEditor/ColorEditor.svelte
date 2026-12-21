<script>
    // @ts-nocheck

    import { LED_STATES, GRID_CONFIG } from "$lib/config/defaults.js";
    import { getLedColor } from "$lib/config/config.js";
    import {
        setColor,
        clearOverride,
        hasLedOverride,
        flattenConfig,
    } from "./configEdit.js";
    import {
        initialSelection,
        clickSelection,
        lineSelection,
    } from "./selection.js";

    import Section from "./Section.svelte";
    import SegmentedControl from "./SegmentedControl.svelte";
    import StatePicker from "./StatePicker.svelte";
    import LedGrid from "./LedGrid.svelte";
    import ColorPanel from "./ColorPanel.svelte";

    const SCOPES = [
        { value: "layer", label: "Layer defaults" },
        { value: "led", label: "Individual LED" },
    ];
    const LAYERS = [
        { value: "A", label: "Layer A" },
        { value: "B", label: "Layer B" },
    ];
    const GRIDS = [
        { key: "main", name: "Main", compact: false },
        { key: "secondary", name: "Secondary", compact: true },
    ];

    let { config, onChange } = $props();

    let scope = $state("layer");
    let layer = $state("A");
    let ledState = $state("IDLE");
    let selection = $state(initialSelection);

    const isLayerScope = $derived(scope === "layer");
    const target = $derived({
        scope,
        layer,
        state: ledState,
        grid: selection.grid,
        leds: selection.leds,
    });

    const layerColor = (state) => config.layers[layer].states[state];
    const ledColor = (grid, index, state = ledState) =>
        getLedColor(config, grid, index, layer, state);
    const overridden = (grid, index) =>
        hasLedOverride(config, grid, index, layer, ledState);

    const colorFor = (state) =>
        isLayerScope
            ? layerColor(state)
            : ledColor(selection.grid, selection.led, state);

    const canReset = $derived(
        !isLayerScope &&
            selection.leds.some((i) => overridden(selection.grid, i)),
    );

    function select(next) {
        selection = next;
        scope = "led";
    }

    function reset() {
        if (!isLayerScope) onChange(clearOverride(config, target));
    }

    function sendToHW() {
        const json = JSON.stringify(
            flattenConfig(config, { limit: true }),
            null,
            4,
        );
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "controller-config.json";
        link.click();

        URL.revokeObjectURL(url);
    }

    function saveProjectFile() {
        const json = JSON.stringify(flattenConfig(config), null, 4);
        const blob = new Blob([json], { type: "application/json" });
        const url = URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.download = "controller-config-project.json";
        link.click();

        URL.revokeObjectURL(url);
    }
</script>

<div class="editor">
    <Section>
        <div class="toolbar">
            <SegmentedControl
                label="Editing scope"
                options={SCOPES}
                bind:value={scope}
            />
            <SegmentedControl
                label="MIDI layer"
                options={LAYERS}
                bind:value={layer}
            />

            <button class="send-button" onclick={sendToHW}> Send to HW </button>
            <button class="send-button" onclick={saveProjectFile}>
                Save project file (full data)
            </button>
        </div>
    </Section>

    <StatePicker states={LED_STATES} bind:value={ledState} {layer} {colorFor} />

    <div class="workspace">
        <Section
            title="Controller layout"
            subtitle="Select an LED to edit its color."
        >
            <div class="grid-container">
                {#each GRIDS as { key, name, compact }}
                    <LedGrid
                        {name}
                        {compact}
                        gridConfig={GRID_CONFIG[key]}
                        selected={selection.grid === key ? selection.leds : []}
                        colorOf={(i) => ledColor(key, i)}
                        isOverridden={(i) => overridden(key, i)}
                        onSelect={(i, e) =>
                            select(
                                clickSelection(selection, key, i, e.shiftKey),
                            )}
                        onSelectRow={() =>
                            select(lineSelection(selection, key, "row"))}
                        onSelectColumn={() =>
                            select(lineSelection(selection, key, "column"))}
                    />
                {/each}
            </div>

            <div class="legend">
                <span><i></i> Inherited color</span>
                <span><i class="custom"></i> Individual override</span>
                <span><i class="selected"></i> Selected LED</span>
            </div>
        </Section>

        <ColorPanel
            {scope}
            {layer}
            gridConfig={GRID_CONFIG[selection.grid]}
            led={selection.led}
            color={colorFor(ledState)}
            inherited={layerColor(ledState)}
            {canReset}
            onColor={(color) => onChange(setColor(config, target, color))}
            onReset={reset}
        />
    </div>
</div>

<style>
    .editor {
        display: flex;
        flex-direction: column;
        gap: 18px;
        color: #eee;
    }

    .toolbar {
        display: flex;
        justify-content: space-between;
        gap: 24px;
        flex-wrap: wrap;
    }

    .workspace {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 260px;
        gap: 18px;
        align-items: start;
    }

    .grid-container {
        display: flex;
        align-items: flex-start;
        justify-content: space-around;
        flex-wrap: wrap;
        gap: 40px;
        padding: 20px 0;
    }

    .legend {
        display: flex;
        gap: 20px;
        flex-wrap: wrap;
        color: #888;
        font-size: 11px;
        margin-top: 15px;
    }

    .legend i {
        display: inline-block;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        margin-right: 6px;
        background: #555;
    }

    .legend .custom {
        outline: 1px solid white;
        outline-offset: 2px;
    }

    .legend .selected {
        border: 1px solid white;
        background: transparent;
    }

    @media (max-width: 1100px) {
        .workspace {
            grid-template-columns: 1fr;
        }
    }

    .send-button {
        align-self: flex-end;
        padding: 10px 18px;
        border: 1px solid #444;
        border-radius: 7px;
        color: white;
        background: #303030;
        font: inherit;
        font-size: 12px;
        cursor: pointer;
        transition: background 0.2s;
    }

    .send-button:hover {
        background: #454545;
    }
</style>
