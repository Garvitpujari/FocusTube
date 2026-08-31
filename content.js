console.log("FocusTube content script loaded");


// ========================================
// DEFAULT SETTINGS
// ========================================

const DEFAULT_SETTINGS = {
    hideShorts: false,
    hideHome: false,
    hideRecommendations: false,
    hideSidebar: false,
    hideTrending: false,
    hideExplore: false,
    hideEndScreen: false,
    hideComments: false,
    disableAutoplay: false,

    intentMode: "learning"
};


// ========================================
// CURRENT SETTINGS
// ========================================

let settings = {
    ...DEFAULT_SETTINGS
};

let applyTimer = null;


// ========================================
// LOAD SETTINGS
// ========================================

async function loadSettings() {

    try {

        const stored =
            await chrome.storage.local.get(
                DEFAULT_SETTINGS
            );

        settings = {
            ...DEFAULT_SETTINGS,
            ...stored
        };

        console.log(
            "FocusTube settings loaded:",
            settings
        );

        applySettings();

    } catch (error) {

        console.error(
            "FocusTube settings load error:",
            error
        );
    }
}


// ========================================
// DISPLAY HELPER
// ========================================

function setDisplay(elements, hide) {

    elements.forEach((element) => {

        if (hide) {

            element.style.setProperty(
                "display",
                "none",
                "important"
            );

        } else {

            element.style.removeProperty(
                "display"
            );

        }

    });
}


// ========================================
// SHORTS
// ========================================

function handleShorts() {

    const shorts =
        document.querySelectorAll(
            [
                "ytd-reel-shelf-renderer",
                "ytd-rich-shelf-renderer[is-shorts]"
            ].join(",")
        );

    setDisplay(
        shorts,
        settings.hideShorts === true
    );
}


// ========================================
// HOME FEED
// ========================================

function handleHome() {

    const homeFeed =
        document.querySelectorAll(
            [
                "ytd-browse[page-subtype='home'] ytd-rich-grid-renderer",
                "ytd-browse[page-subtype='home'] ytd-rich-section-renderer"
            ].join(",")
        );

    setDisplay(
        homeFeed,
        settings.hideHome === true
    );
}


// ========================================
// RECOMMENDATIONS
// ========================================

function handleRecommendations() {

    const recommendations =
        document.querySelectorAll(
            [
                "ytd-watch-next-secondary-results-renderer",
                "ytd-watch-next-results-renderer"
            ].join(",")
        );

    setDisplay(
        recommendations,
        settings.hideRecommendations === true
    );
}


// ========================================
// SIDEBAR
// ========================================

function handleSidebar() {

    const sidebar =
        document.querySelectorAll(
            [
                "ytd-guide-renderer",
                "ytd-mini-guide-renderer"
            ].join(",")
        );

    setDisplay(
        sidebar,
        settings.hideSidebar === true
    );
}


// ========================================
// TRENDING
// ========================================

function handleTrending() {

    const links =
        document.querySelectorAll(
            "a[href^='/feed/trending']"
        );

    links.forEach((link) => {

        const entry =
            link.closest(
                "ytd-guide-entry-renderer"
            );

        if (entry) {

            setDisplay(
                [entry],
                settings.hideTrending === true
            );

        }

    });
}


// ========================================
// EXPLORE
// ========================================

function handleExplore() {

    const links =
        document.querySelectorAll(
            [
                "a[href='/feed/explore']",
                "a[href^='/gaming']",
                "a[href^='/music']",
                "a[href^='/movies']"
            ].join(",")
        );

    links.forEach((link) => {

        const entry =
            link.closest(
                "ytd-guide-entry-renderer"
            );

        if (entry) {

            setDisplay(
                [entry],
                settings.hideExplore === true
            );

        }

    });
}


// ========================================
// COMMENTS
// ========================================

function handleComments() {

    const comments =
        document.querySelectorAll(
            "ytd-comments#comments"
        );

    setDisplay(
        comments,
        settings.hideComments === true
    );
}


// ========================================
// END SCREEN
// ========================================

function handleEndScreen() {

    const endScreen =
        document.querySelectorAll(
            [
                ".ytp-endscreen-content",
                ".ytp-ce-element"
            ].join(",")
        );

    setDisplay(
        endScreen,
        settings.hideEndScreen === true
    );
}


// ========================================
// AUTOPLAY
// ========================================

function handleAutoplay() {

    if (
        settings.disableAutoplay !== true
    ) {
        return;
    }

    const buttons =
        document.querySelectorAll(
            ".ytp-autonav-toggle-button"
        );

    buttons.forEach((button) => {

        const isOn =
            button.getAttribute(
                "aria-checked"
            ) === "true";

        if (isOn) {

            button.click();

        }

    });
}


// ========================================
// APPLY ALL SETTINGS
// ========================================

function applySettings() {

    handleShorts();

    handleHome();

    handleRecommendations();

    handleSidebar();

    handleTrending();

    handleExplore();

    handleComments();

    handleEndScreen();

    handleAutoplay();
}


// ========================================
// SCHEDULE APPLY
// ========================================

function scheduleApply() {

    clearTimeout(applyTimer);

    applyTimer =
        setTimeout(() => {

            applySettings();

        }, 100);
}


// ========================================
// YOUTUBE MUTATION OBSERVER
// ========================================

function startObserver() {

    if (!document.body) {

        setTimeout(
            startObserver,
            100
        );

        return;
    }

    const observer =
        new MutationObserver(() => {

            scheduleApply();

        });

    observer.observe(
        document.body,
        {
            childList: true,
            subtree: true
        }
    );
}


// ========================================
// STORAGE CHANGES
// ========================================

chrome.storage.onChanged.addListener(
    (changes, areaName) => {

        if (areaName !== "local") {
            return;
        }

        let changed = false;

        Object.entries(changes).forEach(
            ([key, change]) => {

                if (
                    Object.prototype.hasOwnProperty.call(
                        DEFAULT_SETTINGS,
                        key
                    )
                ) {

                    settings[key] =
                        change.newValue;

                    changed = true;
                }

            }
        );

        if (changed) {

            console.log(
                "FocusTube settings changed:",
                settings
            );

            applySettings();

        }

    }
);


// ========================================
// START
// ========================================

startObserver();

loadSettings();