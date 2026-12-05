<script>
    let { title, subtitle, aside, children } = $props();
</script>

<section>
    {#if title}
        <div class="heading">
            <div>
                <h2>{title}</h2>
                {#if subtitle}<p>{subtitle}</p>{/if}
            </div>
            {@render aside?.()}
        </div>
    {/if}

    {@render children()}
</section>

<style>
    section {
        background: #171717;
        border: 1px solid #292929;
        border-radius: 12px;
        padding: 20px;
        min-width: 0;
    }

    .heading {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 15px;
        margin-bottom: 18px;
    }

    h2 {
        font-size: 15px;
        margin: 0;
    }

    p {
        color: #888;
        font-size: 12px;
        margin: 6px 0 0;
    }
</style>
