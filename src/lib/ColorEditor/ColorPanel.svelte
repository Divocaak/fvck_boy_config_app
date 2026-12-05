<script>
    // @ts-nocheck

    import Section from "$lib/ColorEditor/Section.svelte";

    let {
        scope,
        layer,
        gridConfig,
        led,
        color,
        inherited,
        canReset,
        onColor,
        onReset,
    } = $props();

    const isLayer = $derived(scope === "layer");
</script>

<Section title="Color editor">
    <div class="scope-description">
        {isLayer ? `Layer ${layer} defaults` : gridConfig.label}
        <p>
            {isLayer
                ? "Default colors for all LEDs in this layer."
                : `LED ${gridConfig.offset + led} · Layer ${layer}`}
        </p>
    </div>

    <label class="color-label">
        Color
        <input
            type="color"
            value={color}
            oninput={(e) => onColor(e.currentTarget.value)}
        />
    </label>

    <div class="row">
        <span>HEX</span>
        <code>{color}</code>
    </div>

    {#if !isLayer}
        <div class="row">
            <span>Inherited color</span>
            <span class="inherited-swatch" style:background={inherited}></span>
            <code>{inherited}</code>
        </div>
    {/if}

    <button class="reset-button" onclick={onReset} disabled={!canReset}>
        {isLayer ? "Restore default color" : "Reset to inherited color"}
    </button>
</Section>

<style>
    .scope-description {
        color: #ddd;
        font-size: 13px;
    }

    .scope-description p {
        color: #888;
        font-size: 12px;
        margin: 6px 0 0;
    }

    .color-label {
        display: flex;
        flex-direction: column;
        gap: 10px;
        margin-top: 0;
        font-size: 12px;
        color: #999;
    }

    input[type="color"] {
        width: 100%;
        height: 45px;
        padding: 2px;
        border: 1px solid #333;
        border-radius: 6px;
        background: #222;
        cursor: pointer;
    }

    .row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin-top: 15px;
        font-size: 11px;
        color: #888;
    }

    code {
        color: #ddd;
        font-size: 11px;
    }

    .inherited-swatch {
        width: 13px;
        height: 13px;
        border-radius: 50%;
        margin-left: auto;
        margin-right: 9px;
    }

    .reset-button {
        font: inherit;
        width: 100%;
        margin-top: 22px;
        padding: 11px;
        border: 1px solid #393939;
        border-radius: 7px;
        color: white;
        background: #252525;
        cursor: pointer;
    }

    .reset-button:disabled {
        opacity: 0.3;
        cursor: default;
    }
</style>
