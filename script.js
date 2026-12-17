const revealButtons = document.querySelectorAll(".reveal-button");

revealButtons.forEach(button => {

    button.addEventListener("click", () => {

        const sensitiveArea = button.closest(".sensitive-area");

        const isRevealed = sensitiveArea.classList.toggle("is-revealed");

        button.setAttribute("aria-expanded", isRevealed);

        button.setAttribute(
            "aria-label",
            isRevealed ? "Hide sensitive content" : "Reveal sensitive content"
        );

    });

});
