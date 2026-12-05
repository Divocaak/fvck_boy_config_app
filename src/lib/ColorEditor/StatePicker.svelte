<script>
    import Section from "./Section.svelte";

    let { states, value = $bindable(), layer, colorFor } = $props();
</script>

<Section title="LED states" subtitle="Choose which state you want to configure.">
    {#snippet aside()}
        <span class="layer-indicator">Layer {layer}</span>
    {/snippet}

    <div class="states-grid">
        {#each states as state}
            <button
                class="state-button"
                class:active={value === state.id}
                onclick={() => (value = state.id)}
            >
                <span class="swatch" style:background={colorFor(state.id)}></span>
                <span>{state.label}</span>
            </button>
        {/each}
    </div>
</Section>

<style>
    .layer-indicator {
        color: #aaa;
        background: #292929;
        border-radius: 6px;
        padding: 7px 10px;
        font-size: 11px;
    }

    .states-grid {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 8px;
    }

    .state-button {
        font: inherit;
        display: flex;
        align-items: center;
        gap: 9px;
        padding: 10px;
        border: 1px solid #303030;
        border-radius: 7px;
        color: #aaa;
        background: #1d1d1d;
        cursor: pointer;
        font-size: 11px;
        text-align: left;
        min-width: 0;
    }

    .state-button.active {
        border-color: #888;
        color: white;
        background: #292929;
    }

    .swatch {
        width: 15px;
        height: 15px;
        flex-shrink: 0;
        border-radius: 50%;
    }

    @media (max-width: 1100px) {
        .states-grid {
            grid-template-columns: repeat(4, minmax(0, 1fr));
        }
    }

    @media (max-width: 600px) {
        .states-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
        }
    }
</style>
