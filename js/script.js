
const questions = document.querySelectorAll('.question-block');

// Track selected answers
questions.forEach((question, index) => {
    const answerButtons = question.querySelectorAll('.answer-btn');

    answerButtons.forEach(function(button) {
        button.addEventListener('click', function() {

            answerButtons.forEach(function(answer) {
                answer.classList.remove("selected");
            });

            button.classList.add("selected");
        });
    });
});

// Calculate the result
function displayResult() {
    let score = 0;
    const answers = document.querySelectorAll('.answer-btn.selected');

    if (answers.length !== 3) {
        alert("Please answer all questions before submitting.");
        return;
    }

    // Question 1
    if (answers[0].dataset.answer === "A") {
        score += 1;
    } else {
        score += 2;
    }

    // Question 2
    if (answers[1].dataset.answer === "B" ||
        answers[1].dataset.answer === "C") {
        score += 2;
    } else {
        score += 1;
    }

    // Question 3
    if (answers[2].dataset.answer === "B") {
        score += 2;
    } else {
        score += 1;
    }

    // Display the result
    const resultText = document.getElementById('result-text');

    if (score <= 4) {
        resultText.textContent = "Small town person.";
    } else {
        resultText.textContent = "City person.";
    }

    document.getElementById("result-container").style.display = "block";
}

document.getElementById("show-result").addEventListener("click", displayResult);
