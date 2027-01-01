/* ==========================
   MOBILE MENU
========================== */

const menuToggle =
    document.getElementById("menuToggle");

const navArea =
    document.getElementById("navArea");


/* CLOSE MENU */

function closeMenu() {

    navArea.classList.remove("is-open");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation"
    );

    menuToggle.textContent = "☰";

}


/* OPEN / CLOSE MENU */

menuToggle.addEventListener("click", () => {

    const isOpen =
        navArea.classList.toggle("is-open");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        isOpen
            ? "Close navigation"
            : "Open navigation"
    );

    menuToggle.textContent =
        isOpen ? "×" : "☰";

});


/* CLOSE MENU AFTER LINK CLICK */

navArea.querySelectorAll("a").forEach(link => {

    link.addEventListener("click", closeMenu);

});


/* CLOSE USING ESCAPE */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeMenu();
    }

});


/* RESET MENU ON DESKTOP */

window.addEventListener("resize", () => {

    if (window.innerWidth > 800) {
        closeMenu();
    }

});


/* CURRENT YEAR */

document.getElementById("year").textContent =
    new Date().getFullYear();


    // for Happy new year popup start
    const popup = document.getElementById("newYearPopup"); 
    const expiryDate = new Date("2027-01-07T00:00:00"); 
    if (new Date() < expiryDate) { popup.style.display = "flex"; } 
    else { popup.style.display = "none"; } 
    function closeNewYear() { popup.style.display = "none"; }
    // for Happy new year popup close