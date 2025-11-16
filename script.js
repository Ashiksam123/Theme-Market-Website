const weekBtn = document.getElementById("btnWeek");
    const monthBtn = document.getElementById("btnMonth");

    const weekCards = document.getElementById("weekCards");
    const monthCards = document.getElementById("monthCards");

    weekBtn.onclick = () => {
        weekCards.classList.remove("d-none");
        monthCards.classList.add("d-none");

        weekBtn.classList.add("btn-success");
        weekBtn.classList.remove("btn-outline-success");

        monthBtn.classList.add("btn-outline-success");
        monthBtn.classList.remove("btn-success");
    };

    monthBtn.onclick = () => {
        monthCards.classList.remove("d-none");
        weekCards.classList.add("d-none");

        monthBtn.classList.add("btn-success");
        monthBtn.classList.remove("btn-outline-success");

        weekBtn.classList.add("btn-outline-success");
        weekBtn.classList.remove("btn-success");
    };


    // heart
     const heartBtn = document.getElementById("heartBtn");
                    const heartIcon = document.getElementById("heartIcon");

                    heartBtn.addEventListener("click", function () {
                        heartIcon.classList.toggle("bi-heart");
                        heartIcon.classList.toggle("bi-heart-fill");
                        heartIcon.classList.toggle("text-danger");
                    });