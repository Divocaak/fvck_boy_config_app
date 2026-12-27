// @ts-nocheck
import { invoke } from '@tauri-apps/api/core';

export async function detectController() {
    return await invoke('detect_controller');
}

export async function sendConfiguration(config) {
    const json = typeof config === 'string'
        ? config
        : JSON.stringify(config);

    return await invoke('send_to_hardware', {
        config: json
    });
}