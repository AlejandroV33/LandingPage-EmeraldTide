const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");
const mobileHeader = window.matchMedia("(max-width: 40.999rem)");

function setMenuOpen(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
}

function syncHeader() {
    if (!mobileHeader.matches && document.activeElement === menuToggle) {
        siteNav.querySelector("a").focus();
    }

    menuToggle.hidden = !mobileHeader.matches;
    setMenuOpen(mobileHeader.matches && siteNav.contains(document.activeElement));
}

syncHeader();
mobileHeader.addEventListener("change", syncHeader);

menuToggle.addEventListener("click", () => {
    setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
});

siteNav.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!mobileHeader.matches || !link) return;

    document.querySelector(link.hash)?.focus({ preventScroll: true });
    setMenuOpen(false);
});

document.querySelector(".site-header").addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || menuToggle.getAttribute("aria-expanded") !== "true") return;

    setMenuOpen(false);
    menuToggle.focus();
});

const tabList = document.querySelector(".creature-tabs");
const tabs = Array.from(tabList.querySelectorAll("button"));
const panels = tabs.map((tab) => document.getElementById(tab.getAttribute("aria-controls")));

function selectCreature(index, moveFocus = false) {
    tabs.forEach((tab, tabIndex) => {
        const selected = tabIndex === index;
        tab.setAttribute("aria-selected", String(selected));
        tab.tabIndex = selected ? 0 : -1;
        panels[tabIndex].hidden = !selected;
    });

    if (moveFocus) tabs[index].focus();
}

tabList.setAttribute("role", "tablist");
tabs.forEach((tab, index) => {
    tab.setAttribute("role", "tab");
    panels[index].setAttribute("role", "tabpanel");
    panels[index].setAttribute("aria-labelledby", tab.id);
    panels[index].tabIndex = 0;

    tab.addEventListener("click", () => selectCreature(index));
    tab.addEventListener("keydown", (event) => {
        let nextIndex;
        switch (event.key) {
            case "ArrowRight":
                nextIndex = (index + 1) % tabs.length;
                break;
            case "ArrowLeft":
                nextIndex = (index - 1 + tabs.length) % tabs.length;
                break;
            case "Home":
                nextIndex = 0;
                break;
            case "End":
                nextIndex = tabs.length - 1;
                break;
            default:
                return;
        }

        event.preventDefault();
        selectCreature(nextIndex, true);
    });
});

selectCreature(0);
tabList.hidden = false;
