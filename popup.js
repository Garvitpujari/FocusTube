// ========================================
// DEFAULT SETTINGS
// ========================================

const DEFAULT_SETTINGS = {

    hideShorts: true,
    hideHome: true,
    hideRecommendations: true,
    hideSidebar: true,
    hideTrending: true,
    hideExplore: true,
    hideEndScreen: true,
    hideComments: true,
    disableAutoplay: true,

    intentMode: "learning"
};


// ========================================
// INTENT MODES
// ========================================

const INTENT_MODES = {

    learning: {

        hideShorts: true,
        hideHome: true,
        hideRecommendations: true,
        hideSidebar: true,
        hideTrending: true,
        hideExplore: true,
        hideEndScreen: true,
        hideComments: true,
        disableAutoplay: true

    },

    listening: {

        hideShorts: true,
        hideHome: false,
        hideRecommendations: true,
        hideSidebar: true,
        hideTrending: true,
        hideExplore: true,
        hideEndScreen: false,
        hideComments: false,
        disableAutoplay: false

    },

    entertainment: {

        hideShorts: false,
        hideHome: false,
        hideRecommendations: false,
        hideSidebar: false,
        hideTrending: false,
        hideExplore: false,
        hideEndScreen: false,
        hideComments: false,
        disableAutoplay: false

    },

    specific: {

        hideShorts: true,
        hideHome: true,
        hideRecommendations: true,
        hideSidebar: true,
        hideTrending: true,
        hideExplore: true,
        hideEndScreen: true,
        hideComments: true,
        disableAutoplay: true

    }

};


// ========================================
// MODE NAMES
// ========================================

const MODE_NAMES = {

    learning: "📚 Learning",

    listening: "🎧 Listening",

    entertainment: "🎬 Entertainment",

    specific: "🎯 Specific Video",

    custom: "⚙️ Custom"

};


// ========================================
// LOAD SETTINGS
// ========================================

async function loadSettings() {

    try {

        const stored =
            await chrome.storage.local.get(
                DEFAULT_SETTINGS
            );

        const settings = {

            ...DEFAULT_SETTINGS,

            ...stored

        };

        updateUI(settings);

    } catch (error) {

        console.error(
            "FocusTube load error:",
            error
        );

    }

}


// ========================================
// UPDATE UI
// ========================================

function updateUI(settings) {

    const currentMode =
        document.getElementById(
            "current-mode"
        );

    if (currentMode) {

        currentMode.textContent =
            MODE_NAMES[
                settings.intentMode
            ] || MODE_NAMES.custom;

    }


    document
        .querySelectorAll(
            "[data-setting]"
        )
        .forEach((checkbox) => {

            const setting =
                checkbox.dataset.setting;

            checkbox.checked =
                settings[setting] === true;

        });

}


// ========================================
// APPLY MODE
// ========================================

async function applyMode(mode) {

    const modeSettings =
        INTENT_MODES[mode];

    if (!modeSettings) {
        return;
    }


    const updatedSettings = {

        ...DEFAULT_SETTINGS,

        ...modeSettings,

        intentMode: mode

    };


    try {

        await chrome.storage.local.set(
            updatedSettings
        );

        updateUI(
            updatedSettings
        );

        console.log(
            "FocusTube mode:",
            mode
        );

    } catch (error) {

        console.error(
            "FocusTube mode error:",
            error
        );

    }

}


// ========================================
// CHANGE INDIVIDUAL SETTING
// ========================================

async function changeSetting(
    settingName,
    value
) {

    try {

        const stored =
            await chrome.storage.local.get(
                DEFAULT_SETTINGS
            );

        const updatedSettings = {

            ...DEFAULT_SETTINGS,

            ...stored,

            [settingName]: value,

            intentMode: "custom"

        };


        await chrome.storage.local.set(
            updatedSettings
        );


        updateUI(
            updatedSettings
        );


        console.log(
            "FocusTube setting:",
            settingName,
            value
        );

    } catch (error) {

        console.error(
            "FocusTube setting error:",
            error
        );

    }

}


// ========================================
// MODE BUTTONS
// ========================================

document
    .querySelectorAll(
        "[data-mode]"
    )
    .forEach((button) => {

        button.addEventListener(
            "click",
            () => {

                const mode =
                    button.dataset.mode;

                applyMode(mode);

            }
        );

    });


// ========================================
// CHECKBOXES
// ========================================

document
    .querySelectorAll(
        "[data-setting]"
    )
    .forEach((checkbox) => {

        checkbox.addEventListener(
            "change",
            () => {

                const settingName =
                    checkbox.dataset.setting;

                const value =
                    checkbox.checked;

                changeSetting(
                    settingName,
                    value
                );

            }
        );

    });


// ========================================
// START
// ========================================

loadSettings();