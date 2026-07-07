/* ==========================================================
   STILL HEART GUIDED EXPLORATIONS
   NAVIGATION
   ========================================================== */

(() => {

    const pages = [...document.querySelectorAll(".ge-page")];

    let current = 0;

    function show(index){

        if(index < 0 || index >= pages.length) return;

        pages[current].classList.remove(
            "is-active",
            "is-entering",
            "is-leaving"
        );

        current = index;

        pages[current].classList.add("is-active");

        requestAnimationFrame(() => {

            pages[current].classList.add("is-entering");

        });

        window.scrollTo({
            top:0,
            behavior:"instant"
        });

    }

    window.GENext = () => {

        if(current < pages.length-1){

            show(current+1);

        }

    };

    window.GEBack = () => {

        if(current > 0){

            show(current-1);

        }

    };

    window.GEGoTo = (index) => {

        show(index);

    };

    document.addEventListener("DOMContentLoaded", () => {

        show(0);

    });

})();