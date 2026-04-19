document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".metric-number[data-target]");

    if (!counters.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        counters.forEach((counter) => {
            counter.textContent = counter.dataset.target;
        });
        return;
    }

    const animateCounter = (counter) => {
        const target = Number(counter.dataset.target || "0");
        const duration = 1200;
        const startTime = performance.now();

        const update = (currentTime) => {
            const progress = Math.min((currentTime - startTime) / duration, 1);
            counter.textContent = Math.floor(progress * target).toString();
            if (progress < 1) {
                requestAnimationFrame(update);
            } else {
                counter.textContent = target.toString();
            }
        };

        requestAnimationFrame(update);
    };

    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    animateCounter(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        },
        { threshold: 0.5 }
    );

    counters.forEach((counter) => observer.observe(counter));
});
