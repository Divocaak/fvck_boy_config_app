<script>
  // @ts-nocheck

  import ColorEditor from "$lib/ColorEditor/ColorEditor.svelte";
  import { createDefaultConfig } from "$lib/config/config.js";

  let config = $state(createDefaultConfig());

  function updateConfig(next) {
    config = next;
  }
</script>

<main>
  <header>
    <div>
      <span class="eyebrow">FVCK BOY</span>
      <h1>Controller Config</h1>
    </div>

    <span class="status">
      <i></i>
      Offline editor
    </span>
  </header>

  <ColorEditor {config} onChange={updateConfig} />
</main>

<style>
  :global(*) {
    box-sizing: border-box;
  }

  :global(body) {
    margin: 0;
    background: #101010;
    font-family:
      Inter,
      -apple-system,
      BlinkMacSystemFont,
      sans-serif;
  }

  main {
    padding: 32px;
    max-width: 1500px;
    margin: auto;
  }

  header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 30px;
    color: white;
  }

  h1 {
    font-size: 28px;
    margin: 8px 0 0;
    letter-spacing: -1px;
  }

  .eyebrow {
    color: #999;
    font-size: 11px;
    letter-spacing: 3px;
  }

  .status {
    display: flex;
    gap: 8px;
    align-items: center;
    color: #999;
    font-size: 12px;
  }

  .status i {
    width: 7px;
    height: 7px;
    background: #e6a84b;
    border-radius: 50%;
  }
</style>
