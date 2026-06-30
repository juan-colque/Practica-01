// =========================
// SIMULADOR
// =========================

let A = 0;
let B = 0;

const inputA = document.getElementById("inputA");
const inputB = document.getElementById("inputB");
const gateSelect = document.getElementById("gateSelect");
const output = document.getElementById("output");

inputA.addEventListener("click", () => {
    A = A === 0 ? 1 : 0;
    inputA.textContent = `A = ${A}`;
    calculateOutput();
});

inputB.addEventListener("click", () => {
    B = B === 0 ? 1 : 0;
    inputB.textContent = `B = ${B}`;
    calculateOutput();
});

gateSelect.addEventListener("change", calculateOutput);

function calculateOutput() {

    const gate = gateSelect.value;

    let result = 0;

    switch(gate){

        case "AND":
            result = A && B ? 1 : 0;
            break;

        case "OR":
            result = A || B ? 1 : 0;
            break;

        case "NOT":
            result = A ? 0 : 1;
            break;

        case "NAND":
            result = !(A && B) ? 1 : 0;
            break;

        case "NOR":
            result = !(A || B) ? 1 : 0;
            break;

        case "XOR":
            result = A !== B ? 1 : 0;
            break;

        case "XNOR":
            result = A === B ? 1 : 0;
            break;
    }

    output.textContent = `OUTPUT = ${result}`;
}

calculateOutput();


// =========================
// QUIZ
// =========================

const quizButtons = document.querySelectorAll(".quiz-box button");

quizButtons.forEach(button => {

    button.addEventListener("click", () => {

        if(button.textContent === "AND"){

            button.style.background = "#00ff88";
            button.textContent = "✓ Correct Answer";

        }else{

            button.style.background = "#ff4444";
            button.textContent = "✗ Incorrect";

        }

    });

});


// =========================
// EFECTO DE APARICIÓN
// =========================

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {

    sections.forEach(section => {

        const top = section.getBoundingClientRect().top;

        if(top < window.innerHeight - 100){

            section.classList.add("show");
        }

    });

});
// =========================
// PROGRESS BAR
// =========================

window.addEventListener("scroll", () => {

    let scrollTop =
    document.documentElement.scrollTop;

    let scrollHeight =
    document.documentElement.scrollHeight -
    document.documentElement.clientHeight;

    let progress =
    (scrollTop / scrollHeight) * 100;

    document.getElementById("progressBar")
    .style.width = progress + "%";

});
// =========================
// TOP BUTTON
// =========================

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 500){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";
    }
});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});