<script>
    let { label, options, value = $bindable() } = $props();
</script>

<div class="group">
    <p>{label}</p>

    <div class="segmented">
        {#each options as option}
            <button
                class:active={value === option.value}
                onclick={() => (value = option.value)}
            >
                {option.label}
            </button>
        {/each}
    </div>
</div>

<style>
    .group {
        display: flex;
        flex-direction: column;
        gap: 10px;
    }

    p {
        font-size: 12px;
        color: #999;
    }

    .segmented {
        display: flex;
        background: #101010;
        border: 1px solid #303030;
        border-radius: 8px;
        padding: 3px;
        gap: 3px;
    }

    button {
        font: inherit;
        padding: 9px 16px;
        border: 0;
        border-radius: 5px;
        color: #999;
        background: transparent;
        cursor: pointer;
    }

    button.active {
        background: #363636;
        color: white;
    }
</style>
