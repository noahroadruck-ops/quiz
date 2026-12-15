const questions = document.querySelectorAll('.question-block');

questions.forEach((question, index) {
    const answerButtons = question.querySelectorAll('.answer-btn');

    buttons.forEach(function(button) {
        button.addEventListener('click', function() {

            buttons.forEach(function(answer) {
                answer.classList.removal("selected");

            });

            button.classList.add("selected");

        });
    ]);
});

function displayResult() {
    let score = 0;
    const answers = document.querySelectorAll('.answer-btn.selected');

    if (answers.length !== 3) {
        alert("Please answer all questions before submitting.");
        return;
    }
    if (answers[0].dataset.answer === "A") {
        score += 1;
    } else {
        score += 2;

    }
    //q2
    if (answers[2].dataset.answer === "B") {
        score += 2;
    } else {
        score += 1;
    }

    const resultText = document.getElementById('result-text');

    if (score <= 4) {
        resultText.textContent = "Small town person";
    } else if (score <= 4) {
        resultText.textContent = "City person.";

    }
    document.getElementById("result-container").style.display = "block";

}

document.getElementById("show-result.").addEventListener("click", displayResult);
