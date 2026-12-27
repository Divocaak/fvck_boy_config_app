use std::fs::{self, OpenOptions};
use std::io::Write;

use super::detection::find_controller_mount;

#[tauri::command]
pub fn send_to_hardware(config: String) -> Result<String, String> {

    // 1. Validate JSON.
    serde_json::from_str::<serde_json::Value>(&config)
        .map_err(|e| format!("Invalid configuration JSON: {e}"))?;

    // 2. Find controller.
    let mount = find_controller_mount()?
        .ok_or_else(|| "FVCK_BOY controller not connected.".to_string())?;

    // 3. Define file paths.
    let destination = mount.join("controller-config.json");
    let temporary = mount.join(".controller-config.json.tmp");
    let backup = mount.join(".controller-config.json.bak");

    // 4. Write temporary configuration.
    let write_result = (|| -> Result<(), String> {
        let mut file = OpenOptions::new()
            .write(true)
            .create(true)
            .truncate(true)
            .open(&temporary)
            .map_err(|e| format!("Cannot create temporary config: {e}"))?;

        file.write_all(config.as_bytes())
            .map_err(|e| format!("Failed writing configuration: {e}"))?;

        file.sync_all()
            .map_err(|e| format!("Failed syncing configuration: {e}"))?;

        Ok(())
    })();

    if let Err(error) = write_result {
        let _ = fs::remove_file(&temporary);
        return Err(error);
    }

    // 5. Preserve the existing configuration, if present.
    let had_existing = destination.exists();

    if backup.exists() {
        fs::remove_file(&backup)
            .map_err(|e| format!("Cannot remove old backup: {e}"))?;
    }

    if had_existing {
        fs::rename(&destination, &backup)
            .map_err(|e| format!("Cannot back up existing config: {e}"))?;
    }

    // 6. Replace configuration with the new file.
    if let Err(error) = fs::rename(&temporary, &destination) {

        // Restore previous configuration if replacement fails.
        if had_existing {
            let _ = fs::rename(&backup, &destination);
        }

        let _ = fs::remove_file(&temporary);

        return Err(format!("Failed replacing configuration: {error}"));
    }

    // 7. Remove backup after successful replacement.
    if had_existing {
        let _ = fs::remove_file(&backup);
    }

    Ok("Configuration successfully sent to FVCK_BOY.".to_string())
}