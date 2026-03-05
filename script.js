document.addEventListener("DOMContentLoaded", () => {

    // Skills bo‘limini tanlash
    const skillSection = document.querySelector("#skills");
    const skillFills = document.querySelectorAll("#skills .skill-fill");

    let skillsAnimated = false;

    // Intersection Observer faqat Skills bo‘limiga kelganda ishga tushadi
    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !skillsAnimated) {

                skillFills.forEach(fill => {
                    const targetWidth = fill.getAttribute("data-percent") || fill.style.width.replace("%","") || 0;

                    // Foiz span yaratish (agar HTMLda bo‘lmasa)
                    let percentSpan = fill.closest(".skill").querySelector(".percent");
                    if (!percentSpan) {
                        percentSpan = document.createElement("span");
                        percentSpan.classList.add("percent");
                        percentSpan.textContent = "0%";
                        fill.closest(".skill").appendChild(percentSpan);
                    }

                    // Bar animatsiyasi
                    fill.style.transition = "width 1s ease";
                    fill.style.width = targetWidth + "%";

                    // Foiz animatsiyasi
                    let start = 0;
                    const end = parseInt(targetWidth);
                    const duration = 1000;
                    const stepTime = Math.floor(duration / end);

                    const counter = setInterval(() => {
                        start++;
                        percentSpan.textContent = start + "%";
                        if (start >= end) clearInterval(counter);
                    }, stepTime);
                });

                skillsAnimated = true; // faqat bir marta animatsiya ishlaydi
            }
        });
    }, { threshold: 0.4 });

    observer.observe(skillSection);

});