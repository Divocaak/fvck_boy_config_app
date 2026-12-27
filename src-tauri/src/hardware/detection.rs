use serde::Serialize;
use std::path::PathBuf;

const CONTROLLER_VOLUME_NAME: &str = "FVCK_BOY";

#[derive(Serialize)]
pub struct ControllerInfo {
    pub connected: bool,
    pub volume_name: String,
    pub mount_path: String,
}

pub fn find_controller_mount() -> Result<Option<PathBuf>, String> {
    let mounts =
        whichdisk::list().map_err(|e| format!("Failed to enumerate mounted volumes: {e}"))?;

    let mut matching_mounts = Vec::new();

    for mount in mounts {
        // Resolve each mount to obtain its actual volume label.
        let location = match whichdisk::resolve(mount.mount_point()) {
            Ok(location) => location,
            Err(_) => continue,
        };

        let volume_name = match location.volume_name() {
            Some(name) => name,
            None => continue,
        };

        // Don't mistake a mount-point directory name for a real volume label.
        if location.volume_name_assurance().is_none() {
            continue;
        }

        if volume_name.eq_ignore_ascii_case(CONTROLLER_VOLUME_NAME) {
            matching_mounts.push(location.mount_point().to_path_buf());
        }
    }

    match matching_mounts.len() {
        0 => Ok(None),
        1 => Ok(matching_mounts.pop()),
        _ => {
            Err("Multiple FVCK_BOY volumes detected. Disconnect the duplicate devices.".to_string())
        }
    }
}

#[tauri::command]
pub fn detect_controller() -> Result<Option<ControllerInfo>, String> {
    let mount = find_controller_mount()?;

    Ok(mount.map(|path| ControllerInfo {
        connected: true,
        volume_name: CONTROLLER_VOLUME_NAME.to_string(),
        mount_path: path.to_string_lossy().to_string(),
    }))
}
