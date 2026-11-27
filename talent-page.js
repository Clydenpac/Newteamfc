const talentFilters = [...document.querySelectorAll(".talent-filter")];
const talentCards = [...document.querySelectorAll(".talent-directory-card")];

talentFilters.forEach((filter) => {
  filter.addEventListener("click", () => {
    const selection = filter.dataset.filter;

    talentFilters.forEach((button) => {
      const isActive = button === filter;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });

    talentCards.forEach((card) => {
      card.hidden = selection !== "all" && card.dataset.gender !== selection;
    });
  });
});

document.querySelector("#talent-year").textContent = String(new Date().getFullYear());
