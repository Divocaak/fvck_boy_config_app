<script>
    let {
        name,
        gridConfig, // { rows, columns, count, offset }
        selected = [], // selected LED indexes in THIS grid
        compact = false,
        colorOf,
        isOverridden,
        onSelect, // (index, event)
        onSelectRow,
        onSelectColumn,
    } = $props();

    const { rows, columns, count, offset } = $derived(gridConfig);
</script>

<div class="physical-grid" class:compact>
    <div class="grid-heading">
        <div class="tools">
            <button onclick={onSelectRow}>Select row</button>
            <button onclick={onSelectColumn}>Select column</button>
        </div>
        <strong>{name} grid</strong>
        <span>{rows} × {columns} · {count} LEDs</span>
    </div>

    <div
        class="led-grid"
        class:compact
        style:grid-template-columns="repeat({columns}, minmax(0, 1fr))"
    >
        {#each { length: count } as _, index}
            <button
                class="led"
                class:selected={selected.includes(index)}
                class:overridden={isOverridden(index)}
                style:--led-color={colorOf(index)}
                onclick={(event) => onSelect(index, event)}
                title={`${name} LED ${offset + index}`}
            >
                <span></span>
                <small>{offset + index}</small>
            </button>
        {/each}
    </div>
</div>

<style>
    button {
        font: inherit;
    }

    .physical-grid {
        flex: 1;
        min-width: 280px;
        max-width: 540px;
    }

    .physical-grid.compact {
        flex: 0 1 260px;
    }

    .grid-heading {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        font-size: 12px;
    }

    .grid-heading span {
        color: #777;
        font-size: 11px;
    }

    .tools {
        display: flex;
        gap: 6px;
        margin-top: -10px;
        margin-bottom: 15px;
    }

    .tools button {
        padding: 6px 10px;
        border: 1px solid #303030;
        border-radius: 5px;
        color: #999;
        background: #202020;
        font-size: 10px;
        cursor: pointer;
    }

    .tools button:hover {
        color: white;
        background: #363636;
    }

    .led-grid {
        display: grid;
        gap: 9px;
    }

    .led-grid.compact {
        max-width: 230px;
    }

    .led {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 7px;
        min-width: 0;
        padding: 7px 2px;
        background: transparent;
        border: 1px solid transparent;
        border-radius: 7px;
        cursor: pointer;
    }

    .led > span {
        display: block;
        width: min(100%, 24px);
        aspect-ratio: 1;
        border-radius: 50%;
        background: var(--led-color);
        box-shadow: 0 0 12px
            color-mix(in srgb, var(--led-color), transparent 65%);
    }

    .led small {
        color: #777;
        font-size: 9px;
    }

    .led.overridden > span {
        outline: 2px solid #eee;
        outline-offset: 3px;
    }

    .led.selected {
        background: #363636;
        border-color: #aaa;
    }

    .led.selected > span {
        outline: 2px solid white;
        outline-offset: 3px;
    }
</style>
