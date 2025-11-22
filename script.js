let number1, number2;
let score = 0;

const scoreField = document.getElementById("score");
const taskText = document.getElementById("taskText");
const optionsContainer = document.getElementById("options");
const resultText = document.getElementById("resultText");

document.getElementById("nextTask").onclick = function () {
    number1 = Math.floor(Math.random() * 10) + 1;
    number2 = Math.floor(Math.random() * 10) + 1;

    taskText.textContent = `${number1} × ${number2} = ?`;
    resultText.textContent = "";

    optionsContainer.innerHTML = "";

    const correct = number1 * number2;

    let answers = [correct];

    while (answers.length < 3) {
        let random = Math.floor(Math.random() * 100) + 1;
        if (!answers.includes(random)) answers.push(random);
    }

    answers.sort(() => Math.random() - 0.5);

    answers.forEach((ans, index) => {
        const id = "opt" + index;

        const optionDiv = document.createElement("div");
        optionDiv.className = "option";

        optionDiv.innerHTML = `
            <label>
                <input type="radio" name="answer" id="${id}" value="${ans}">
                ${ans}
            </label>
        `;

        optionsContainer.appendChild(optionDiv);

        document.getElementById(id).onclick = function () {
            checkAnswer(ans, correct);
        };
    });
};

function checkAnswer(selected, correct) {
    const radios = document.getElementsByName("answer");
    radios.forEach(r => r.disabled = true);

    if (selected === correct) {
        resultText.textContent = "Правильно!";
        resultText.style.color = "green";
        score++;
        scoreField.textContent = score;
    } else {
        resultText.textContent = `Неправильно. Правильна відповідь: ${correct}`;
        resultText.style.color = "red";
    }
}
