export const CONFIG_VERSION = 3;

export const LED_STATES = [
    { id: 'BUTTON_PRESSED', label: 'Button pressed', note: "Button press indication" },
    { id: 'PENDING', label: 'Pending', note: "" },
    /* { id: 'DISCONNECTED', label: 'Disconnected', note: "asdasdasd" }, */
    { id: 'ACTIVE', label: 'Active', note: "Currently playing clip" },
    { id: 'SELECTED', label: 'Selected', note: "Currently selected clip" },
    { id: 'AVAILABLE', label: 'Available', note: "Clip with content" },
    { id: 'IDLE', label: 'Idle', note: "Clip without content" }
];

export const LED_INTENSITY_LIMITS = {
    BUTTON_PRESSED: 60,
    PENDING: 20,
    /* DISCONNECTED: 20, */
    ACTIVE: 40,
    SELECTED: 30,
    AVAILABLE: 20,
    IDLE: 10
}

const DEFAULT_LAYER_STATES_A = {
    BUTTON_PRESSED: '#FFFFFF',
    PENDING: '#FF8C00',      // Orange
    ACTIVE: '#DFFF00',       // Neon yellow-green
    SELECTED: '#4B00FF',     // Electric indigo
    AVAILABLE: '#8A607D',    // Dusty mauve
    IDLE: '#000000'
};

const DEFAULT_LAYER_STATES_B = {
    BUTTON_PRESSED: '#FFF0DC',
    PENDING: '#FFC000',      // Golden yellow
    ACTIVE: '#BFFF00',       // Lime
    SELECTED: '#D000FF',     // Electric magenta
    AVAILABLE: '#80634D',    // Muted brown
    IDLE: '#000000'
};

export const DEFAULT_CONFIG = {
    version: CONFIG_VERSION,
    layers: {
        A: {
            states: { ...DEFAULT_LAYER_STATES_A }
        },
        B: {
            states: { ...DEFAULT_LAYER_STATES_B }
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