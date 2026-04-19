document.addEventListener("DOMContentLoaded", () => {
    const searchInput = document.querySelector("#packageSearch");
    const stayFilter = document.querySelector("#stayFilter");
    const careFilter = document.querySelector("#careFilter");
    const packages = Array.from(document.querySelectorAll(".package[data-package-type]"));
    const emptyState = document.querySelector("#packageEmptyState");

    if (!searchInput || !stayFilter || !careFilter || !packages.length || !emptyState) {
        return;
    }

    const applyFilters = () => {
        const searchValue = searchInput.value.trim().toLowerCase();
        const stayValue = stayFilter.value;
        const careValue = careFilter.value;

        let visibleCount = 0;

        packages.forEach((card) => {
            const content = card.textContent.toLowerCase();
            const stay = card.dataset.stay || "";
            const care = card.dataset.care || "";

            const matchesSearch = !searchValue || content.includes(searchValue);
            const matchesStay = !stayValue || stay === stayValue;
            const matchesCare = !careValue || care.includes(careValue);

            const shouldShow = matchesSearch && matchesStay && matchesCare;
            card.hidden = !shouldShow;
            if (shouldShow) {
                visibleCount += 1;
            }
        });

        emptyState.hidden = visibleCount !== 0;
    };

    [searchInput, stayFilter, careFilter].forEach((control) => {
        control.addEventListener("input", applyFilters);
        control.addEventListener("change", applyFilters);
    });
});
