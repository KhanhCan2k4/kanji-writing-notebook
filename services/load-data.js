const CANVAS_KEY = "KANJI_BOOK_CANVAS_KEY";
const book = document.getElementById('book');

const sections = lessons.map((_, i) => {
    const section = document.createElement("section");
    section.innerHTML = SPREAD;
    section.setAttribute("class", "spread is-hidden");
    section.setAttribute("data-spread", i);
    section.setAttribute("aria-hidden", true);
    section.setAttribute("aria-label", "Bài học " + lessons[i].word);
    let page = (i * 2) + 1;
    section.querySelector(".topline > .folio").textContent = page < 10 ? "0" + page : page;
    page += 1;
    section.querySelector(".right-topline > .right-folio").textContent =
        i == lessons.length - 1
            ? "END"
            : page < 10 ? "0" + page : page;

    return section;
});

let activeSpreadIndex;
try {
    activeSpreadIndex = +localStorage.getItem(CANVAS_KEY);
    if (activeSpreadIndex >= sections.length) activeSpreadIndex = 0;
} catch (error) {
    activeSpreadIndex = 0;
}

sections[activeSpreadIndex].setAttribute("class", "spread is-active");
sections[activeSpreadIndex].setAttribute("aria-hidden", false);
const spine = document.createElement("div");
spine.className = "book-spine";
spine.setAttribute("aria-hidden", "true");
book.replaceChildren(...sections, spine);
book.setAttribute("aria-busy", "false");