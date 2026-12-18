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


// PILLS
const pillItems = document.querySelectorAll(".pill-item");

pillItems.forEach(pill => {
    const link = pill.querySelector("a");

    link.addEventListener("click", event => {
        event.preventDefault();
        event.stopPropagation();

        const willOpen = !pill.classList.contains("is-open");

        pillItems.forEach(item => {
            item.classList.remove("is-open");
        });

        if (willOpen) {
            pill.classList.add("is-open");
        }
    });
});



// CLOSE WHEN CLICKING OUTSIDE
document.addEventListener("click", () => {
    pillItems.forEach(item => item.classList.remove("is-open"));
    commentWidgets.forEach(item => item.classList.remove("is-open"));
});


// COMMENTS - MOBILE CLICK

const commentWidgets = document.querySelectorAll(".comment-widget");

commentWidgets.forEach(widget => {

    const button = widget.querySelector(".comment-button");

    button.addEventListener("click", event => {

        event.stopPropagation();

        const isOpen = widget.classList.contains("is-open");

        commentWidgets.forEach(other => {
            other.classList.remove("is-open");
        });

        if (!isOpen) {
            widget.classList.add("is-open");
        }

    });

});

// CLOSE WHEN CLICKING OUTSIDE

document.addEventListener("click", () => {
    commentWidgets.forEach(widget => {
        widget.classList.remove("is-open");
    });
});