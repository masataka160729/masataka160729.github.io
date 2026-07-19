// Shared JavaScript: contact-form validation and trivia logic
document.addEventListener("DOMContentLoaded", () => {
  const contactForms = document.querySelectorAll(".contact-form");

  contactForms.forEach((form) => {
    const messageBox = form.querySelector(".form-message");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      if (!form.checkValidity()) {
        messageBox.textContent = "Please complete all fields correctly.";
        messageBox.style.color = "#a33a3a";
        form.reportValidity();
        return;
      }

      messageBox.textContent = "Thank you. Your form is valid.";
      messageBox.style.color = "#266d4d";
      form.reset();
    });
  });

  const quizForm = document.getElementById("quiz-form");
  const quizResult = document.getElementById("quiz-result");

  if (quizForm && quizResult) {
    quizForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const answers = ["q1", "q2", "q3", "q4", "q5"];
      let score = 0;

      for (const question of answers) {
        const selected = quizForm.querySelector(`input[name="${question}"]:checked`);

        if (!selected) {
          quizResult.textContent = "Please answer all five questions.";
          quizResult.classList.add("show");
          return;
        }

        score += Number(selected.value);
      }

      let feedback = "";
      if (score === 5) {
        feedback = "Excellent! You understand the basics of web development.";
      } else if (score >= 3) {
        feedback = "Good job! Review the missed questions and try again.";
      } else {
        feedback = "Keep studying. You can improve by reviewing HTML, CSS, JavaScript, and GitHub Pages.";
      }

      quizResult.textContent = `Your score is ${score} / 5. ${feedback}`;
      quizResult.classList.add("show");
    });

    quizForm.addEventListener("reset", () => {
      quizResult.textContent = "";
      quizResult.classList.remove("show");
    });
  }
});
