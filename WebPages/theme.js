(() => {
    const storageKey = "hakuna-matata-theme";
    const themeButtons = document.querySelectorAll(".theme-toggle");
    const validThemes = ["classic", "burgundy"];

    const setTheme = (theme) => {
        const selectedTheme = validThemes.includes(theme) ? theme : "classic";
        document.documentElement.dataset.theme = selectedTheme;

        themeButtons.forEach((button) => {
            const isBurgundy = selectedTheme === "burgundy";
            button.setAttribute("aria-pressed", String(isBurgundy));
            button.setAttribute(
                "aria-label",
                isBurgundy
                    ? "Switch to beige and white theme"
                    : "Switch to burgundy and blush theme"
            );
            button.setAttribute(
                "title",
                isBurgundy
                    ? "Switch to beige and white"
                    : "Switch to burgundy and blush"
            );
        });
    };

    let savedTheme = "classic";
    try {
        savedTheme = localStorage.getItem(storageKey) || "classic";
    } catch (error) {
        console.error("Could not load the saved color theme.", error);
    }

    setTheme(savedTheme);

    themeButtons.forEach((button) => {
        button.addEventListener("click", () => {
            const nextTheme =
                document.documentElement.dataset.theme === "burgundy"
                    ? "classic"
                    : "burgundy";
            setTheme(nextTheme);

            try {
                localStorage.setItem(storageKey, nextTheme);
            } catch (error) {
                console.error("Could not save the selected color theme.", error);
            }
        });
    });

    window.addEventListener("storage", (event) => {
        if (event.key === storageKey && event.newValue) {
            setTheme(event.newValue);
        }
    });
})();
