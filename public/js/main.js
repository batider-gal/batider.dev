
"use strict";

const root = document.documentElement;

// Restore the visitor's preferred theme.
try {
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark" || savedTheme === "light") {
        root.dataset.theme = savedTheme;
    }
} catch {
    // The website still works if storage is unavailable.
}

document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById("theme-toggle");

    function currentTheme() {
        if (root.dataset.theme) {
            return root.dataset.theme;
        }

        return window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
    }

    function updateButton() {
        const isDark = currentTheme() === "dark";
        const nextTheme = isDark ? "light" : "dark";

        themeToggle.textContent = isDark ? "☀" : "☾";

        themeToggle.setAttribute(
            "aria-label",
            `Switch to ${nextTheme} mode`
        );

        themeToggle.title = `Switch to ${nextTheme} mode`;
    }

    themeToggle.addEventListener("click", () => {
        const nextTheme = currentTheme() === "dark" ? "light" : "dark";

        root.dataset.theme = nextTheme;

        try {
            localStorage.setItem("theme", nextTheme);
        } catch {
            // Theme switching works without persistent storage.
        }

        updateButton();
    });

    updateButton();
    themeToggle.hidden = false;
});
