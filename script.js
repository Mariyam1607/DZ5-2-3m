

const passwordGenerate = document.querySelector(".password");
const newBtn = document.querySelector("#btn");

const numbers = [1, 2, 3, 4];

passwordGenerate.innerHTML = "";

function generatePassword() {
    passwordGenerate.innerHTML = "";
    for (const item of numbers) {
        const random = Math.floor(Math.random() * 10);
        const box = document.createElement("div");
        box.classList.add("box")
        box.textContent = random;
        passwordGenerate.appendChild(box)
    }
}
newBtn.onclick = generatePassword;
newBtn.click();



// function generatePassword() {
//
//     const passwordHtml = numbers
//         .map(() => {
//             const random = Math.floor(Math.random() * 10);
//             return `<div class='box'>${random}</div>`;
//         })
//         .join("");
//     passwordGenerate.innerHTML = passwordHtml;
//
//     const result = document.querySelectorAll(".box")
//
//     result.forEach((block) => {
//         block.addEventListener("click", () => {
//             const random = Math.floor(Math.random() * 10);
//             block.textContent = random.toString();
//         })
//     })
// }
// newBtn.onclick = generatePassword;
// newBtn.click();



