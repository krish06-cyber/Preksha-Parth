/* =====================================================
   PREMIUM BABY SHOWER JAVASCRIPT
===================================================== */


/* =====================================================
   ELEMENTS
===================================================== */

const entryOverlay =
    document.getElementById("entryOverlay");

const enterBtn =
    document.getElementById("enterBtn");

const partyButton =
    document.getElementById("partyButton");

const petalContainer =
    document.getElementById("petalContainer");



/* =====================================================
   ENTRY POPUP
===================================================== */

enterBtn.addEventListener("click", function () {

    createConfetti(100);

    entryOverlay.classList.add("hide");

});


/* =====================================================
   PARTY BUTTON
===================================================== */

partyButton.addEventListener("click", function () {

    createConfetti(90);

});


/* =====================================================
   CONFETTI
===================================================== */

function createConfetti(amount) {

    const shapes = [
        "●",
        "◆",
        "✦",
        "♥",
        "▪"
    ];

    for (let i = 0; i < amount; i++) {

        const piece =
            document.createElement("div");

        piece.className = "confetti";

        piece.innerHTML =
            shapes[
                Math.floor(
                    Math.random() * shapes.length
                )
            ];

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.fontSize =
            (Math.random() * 8 + 7) + "px";

        piece.style.animationDuration =
            (Math.random() * 1.8 + 2) + "s";

        piece.style.animationDelay =
            (Math.random() * .5) + "s";

        /*
         * Random pastel/gold colors
         */
        const colors = [
            "#e98ba8",
            "#7faec7",
            "#91b99c",
            "#c9a45b",
            "#e7a9bb"
        ];

        piece.style.color =
            colors[
                Math.floor(
                    Math.random() * colors.length
                )
            ];

        document.body.appendChild(piece);


        setTimeout(function () {

            piece.remove();

        }, 4500);

    }

}


/* =====================================================
   FALLING PETALS
===================================================== */

const petals = [
    "🌸",
    "🌷",
    "🌺",
    "🌼",
    "🍃",
    "🌿",
    "✿"
];


function createPetal() {

    const petal =
        document.createElement("div");

    petal.className = "petal";

    petal.innerHTML =
        petals[
            Math.floor(
                Math.random() * petals.length
            )
        ];


    petal.style.left =
        Math.random() * 100 + "vw";


    petal.style.fontSize =
        (Math.random() * 14 + 12) + "px";


    const duration =
        Math.random() * 7 + 7;

    petal.style.animationDuration =
        duration + "s";


    petal.style.animationDelay =
        Math.random() * 2 + "s";


    petalContainer.appendChild(petal);


    setTimeout(function () {

        petal.remove();

    }, (duration + 3) * 1000);

}


/*
 * Continuous flowers
 */

setInterval(createPetal, 500);


/*
 * Initial flowers
 */

for (let i = 0; i < 18; i++) {

    setTimeout(
        createPetal,
        i * 180
    );

}


/* =====================================================
   SCRATCH CARD
===================================================== */

const canvas =
    document.getElementById("scratchCanvas");

const scratchCard =
    document.querySelector(".scratch-card");

const scratchMessage =
    document.querySelector(".scratch-message");

const ctx =
    canvas.getContext("2d");


let isScratching = false;

let scratchedArea = 0;

let lastX = 0;

let lastY = 0;


/* =====================================================
   CANVAS SETUP
===================================================== */

function setupScratchCanvas() {

    const rect =
        scratchCard.getBoundingClientRect();


    const pixelRatio =
        window.devicePixelRatio || 1;


    canvas.width =
        rect.width * pixelRatio;

    canvas.height =
        rect.height * pixelRatio;


    canvas.style.width =
        rect.width + "px";

    canvas.style.height =
        rect.height + "px";


    ctx.scale(
        pixelRatio,
        pixelRatio
    );


    /*
     * Premium gold/pink scratch surface
     */

    const gradient =
        ctx.createLinearGradient(
            0,
            0,
            rect.width,
            rect.height
        );


    gradient.addColorStop(
        0,
        "#d99caf"
    );

    gradient.addColorStop(
        .35,
        "#e8b7c6"
    );

    gradient.addColorStop(
        .65,
        "#d9c4c9"
    );

    gradient.addColorStop(
        1,
        "#cdaab7"
    );


    ctx.fillStyle =
        gradient;

    ctx.fillRect(
        0,
        0,
        rect.width,
        rect.height
    );


    /*
     * Add decorative texture
     */

    ctx.globalAlpha = .12;

    for (
        let i = 0;
        i < 120;
        i++
    ) {

        const x =
            Math.random() * rect.width;

        const y =
            Math.random() * rect.height;

        ctx.beginPath();

        ctx.arc(
            x,
            y,
            Math.random() * 2 + 1,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = "#ffffff";

        ctx.fill();

    }


    ctx.globalAlpha = 1;


    /*
     * Scratch title
     */

    ctx.fillStyle =
        "rgba(255,255,255,.9)";

    ctx.textAlign = "center";

    ctx.font =
        "600 13px Montserrat";

    ctx.fillText(
        "SCRATCH TO REVEAL",
        rect.width / 2,
        rect.height / 2 - 10
    );


    ctx.font =
        "10px Montserrat";

    ctx.fillText(
        "your special date",
        rect.width / 2,
        rect.height / 2 + 15
    );

}


setupScratchCanvas();


window.addEventListener(
    "resize",
    setupScratchCanvas
);


/* =====================================================
   SCRATCH FUNCTION
===================================================== */

function scratch(x, y) {

    const rect =
        canvas.getBoundingClientRect();


    const canvasX =
        x - rect.left;

    const canvasY =
        y - rect.top;


    ctx.globalCompositeOperation =
        "destination-out";


    ctx.beginPath();

    ctx.arc(
        canvasX,
        canvasY,
        35,
        0,
        Math.PI * 2
    );

    ctx.fill();


    /*
     * Larger soft scratch
     */

    ctx.beginPath();

    ctx.arc(
        canvasX,
        canvasY,
        48,
        0,
        Math.PI * 2
    );

    ctx.strokeStyle =
        "rgba(255,255,255,.4)";

    ctx.lineWidth = 18;

    ctx.stroke();


    scratchedArea++;


    /*
     * Hide message after scratching starts
     */

    if (scratchedArea > 4) {

        scratchMessage.style.opacity =
            "0";

    }


    /*
     * Check enough area scratched
     */

    if (scratchedArea > 45) {

        canvas.style.transition =
            "opacity .8s ease";

        canvas.style.opacity =
            "0";

        scratchMessage.style.opacity =
            "0";

        createConfetti(35);

        setTimeout(function () {

            canvas.style.display =
                "none";

        }, 900);

    }

}


/* =====================================================
   MOUSE
===================================================== */

canvas.addEventListener(
    "mousedown",
    function (event) {

        isScratching = true;

        lastX = event.clientX;
        lastY = event.clientY;

        scratch(
            event.clientX,
            event.clientY
        );

    }
);


canvas.addEventListener(
    "mousemove",
    function (event) {

        if (!isScratching) {
            return;
        }

        scratch(
            event.clientX,
            event.clientY
        );

    }
);


window.addEventListener(
    "mouseup",
    function () {

        isScratching = false;

    }
);


/* =====================================================
   TOUCH
===================================================== */

canvas.addEventListener(
    "touchstart",
    function (event) {

        event.preventDefault();

        isScratching = true;

        const touch =
            event.touches[0];

        scratch(
            touch.clientX,
            touch.clientY
        );

    },
    {
        passive: false
    }
);


canvas.addEventListener(
    "touchmove",
    function (event) {

        event.preventDefault();

        if (!isScratching) {
            return;
        }

        const touch =
            event.touches[0];

        scratch(
            touch.clientX,
            touch.clientY
        );

    },
    {
        passive: false
    }
);


canvas.addEventListener(
    "touchend",
    function () {

        isScratching = false;

    }
);


/* =====================================================
   SCROLL REVEAL
===================================================== */

const revealElements =
    document.querySelectorAll(".reveal");


const revealObserver =
    new IntersectionObserver(
        function (entries) {

            entries.forEach(
                function (entry) {

                    if (
                        entry.isIntersecting
                    ) {

                        entry.target.classList.add(
                            "visible"
                        );

                    }

                }
            );

        },
        {
            threshold: .15
        }
    );


revealElements.forEach(
    function (element) {

        revealObserver.observe(
            element
        );

    }
);


/* =====================================================
   EXTRA AMBIENT CONFETTI ON LOAD
===================================================== */

window.addEventListener(
    "load",
    function () {

        setTimeout(
            function () {

                createConfetti(35);

            },
            900
        );

    }
);