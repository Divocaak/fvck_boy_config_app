<script>
  // @ts-nocheck
  import ColorEditor from "$lib/ColorEditor/ColorEditor.svelte";
  import { createDefaultConfig } from "$lib/config/config.js";
  import { onMount } from "svelte";
  import {
    detectController,
    sendConfiguration,
  } from "$lib/services/hardware.js";
  import {
    generateHardwareConfig,
    generateProjectConfig,
    serializeConfig,
  } from "$lib/config/generateConfig.js";

  let config = $state(createDefaultConfig());
  const handleConfigChange = (nextConfig) => (config = nextConfig);

  let controller = $state(null);
  let sending = $state(false);
  let sendStatus = $state("");

  async function refreshController() {
    try {
      controller = await detectController();
    } catch (error) {
      console.error("Controller detection failed:", error);
      controller = null;
    }
  }

  async function sendToHW() {
    if (!controller || sending) return;
    sending = true;
    sendStatus = "";
    try {
      const configData = generateHardwareConfig(config);
      await sendConfiguration(configData);
      sendStatus = "Configuration successfully sent to FVCK_BOY.";
    } catch (error) {
      sendStatus = String(error);
      console.error(error);
    } finally {
      sending = false;
    }
  }

  function saveProjectFile() {
    const json = serializeConfig(generateProjectConfig(config));
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "controller-config-project.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  onMount(() => {
    refreshController();
    const interval = setInterval(refreshController, 2000);
    return () => clearInterval(interval);
  });
</script>

<main>
  <div class="hardware-controls">
    <span class="status-connected">
      FVCK_BOY {controller ? "connected" : "not connected"}
    </span>
    <button onclick={sendToHW} disabled={!controller || sending}>
      {sending ? "Sending..." : "Send to HW"}
    </button>
    <button onclick={saveProjectFile}>Save project file</button>
    {#if sendStatus}<p>{sendStatus}</p>{/if}
  </div>

  <header>
    <div>
      <span class="eyebrow">FVCK BOY</span>
      <h1>Controller Config</h1>
    </div>
  </header>

  <ColorEditor {config} onChange={handleConfigChange} />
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

  .hardware-controls {
    background: white;
  }
</style>
