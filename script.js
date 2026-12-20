const projectDialog = document.querySelector("#project-dialog");
const dialogTitle = document.querySelector("#project-dialog-title");
const dialogContent = document.querySelector("#project-dialog-content");
const projectCards = document.querySelectorAll(".project-card");
const closeButton = document.querySelector(".project-dialog__close");

if (projectDialog && dialogTitle && dialogContent && closeButton && typeof projectDialog.showModal === "function") {
  projectCards.forEach((card) => {
    card.addEventListener("click", (event) => {
      const cardHref = card.getAttribute("href");
      const project = cardHref ? document.getElementById(cardHref.slice(1)) : null;
      const projectHeading = project ? project.querySelector("h3") : null;

      if (!project || !projectHeading) {
        return;
      }

      event.preventDefault();
      const projectContent = project.cloneNode(true);
      const projectContentHeading = projectContent.querySelector("h3");
      projectContent.removeAttribute("id");
      if (projectContentHeading) {
        projectContentHeading.remove();
      }
      dialogTitle.textContent = projectHeading.textContent;
      dialogContent.replaceChildren(projectContent);
      projectDialog.showModal();
    });
  });

  closeButton.addEventListener("click", () => projectDialog.close());
  projectDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      projectDialog.close();
    }
  });
  projectDialog.addEventListener("click", (event) => {
    if (event.target === projectDialog) {
      projectDialog.close();
    }
  });
  document.documentElement.classList.add("has-project-dialogs");
}
