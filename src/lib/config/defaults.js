export const CONFIG_VERSION = 3;

export const LED_STATES = [
    { id: 'BUTTON_PRESSED', label: 'Button pressed' },
    { id: 'PENDING', label: 'Pending' },
    { id: 'DISCONNECTED', label: 'Disconnected' },
    { id: 'ACTIVE', label: 'Active' },
    { id: 'SELECTED', label: 'Selected' },
    { id: 'AVAILABLE', label: 'Available' },
    { id: 'IDLE', label: 'Idle' }
];

export const LED_INTENSITY_LIMITS = {
    BUTTON_PRESSED: 60,
    PENDING: 20,
    DISCONNECTED: 20,
    ACTIVE: 40,
    SELECTED: 30,
    AVAILABLE: 20,
    IDLE: 10
}

const DEFAULT_LAYER_STATES = {
    BUTTON_PRESSED: '#FFFFFF',
    PENDING: '#FFAA00',
    DISCONNECTED: '#FF5A00',
    ACTIVE: '#00FF88',
    SELECTED: '#0088FF',
    AVAILABLE: '#252525',
    IDLE: '#101010'
};

export const DEFAULT_CONFIG = {
    version: CONFIG_VERSION,
    layers: {
        A: {
            states: { ...DEFAULT_LAYER_STATES }
        },
        B: {
            states: { ...DEFAULT_LAYER_STATES }
        }
    },
    leds: {
        main: {},
        secondary: {}
    }
};

export const GRID_CONFIG = {
    main: {
        label: 'Main grid',
        rows: 5,
        columns: 10,
        count: 50,
        offset: 0
    },
    secondary: {
        label: 'Secondary grid',
        rows: 4,
        columns: 4,
        count: 16,
        offset: 50
    }
};