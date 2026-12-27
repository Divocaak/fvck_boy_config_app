pub mod detection;
pub mod transfer;

pub use detection::detect_controller;
pub use transfer::send_to_hardware;