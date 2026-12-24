for (const [buttonId, textId] of [
  ['copy-citation', 'citation-text'],
  ['copy-skr-citation', 'skr-citation-text']
]) {
  const button = document.getElementById(buttonId);
  const label = button.textContent;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(document.getElementById(textId).textContent);
      button.textContent = 'Copied';
      window.setTimeout(() => { button.textContent = label; }, 1800);
    } catch {
      button.textContent = 'Select BibTeX below';
    }
  });
}

const byId = (id) => document.getElementById(id);
const shuffle = (items) => {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
};

let questions = [];
let answers = [];
let current = 0;
let correctPosition = 0;
let answered = false;
let positions = [];
const startPanel = byId('quiz-start');
const questionPanel = byId('quiz-question');
const resultPanel = byId('quiz-result');
const nextButton = byId('next-question');

function showQuestion() {
  answered = false;
  const question = questions[current];
  byId('quiz-count').textContent = `Question ${current + 1} of ${questions.length}`;
  byId('quiz-progress').value = current;
  byId('quiz-source').src = question.images[0];
  byId('quiz-target').src = question.images[1];
  byId('quiz-feedback').textContent = '';
  byId('quiz-feedback').className = '';
  nextButton.hidden = true;
  correctPosition = positions[current];
  const choices = [...question.choices].sort((a, b) => {
    if (a === question.answer) return correctPosition === 0 ? -1 : 1;
    if (b === question.answer) return correctPosition === 0 ? 1 : -1;
    return 0;
  });
  const container = byId('quiz-choices');
  container.replaceChildren();
  choices.forEach((choice, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'quiz-choice';
    button.textContent = choice;
    button.addEventListener('click', () => {
      if (answered) return;
      answered = true;
      answers.push({ predicted: index, actual: correctPosition });
      for (const option of container.querySelectorAll('button')) option.disabled = true;
      button.classList.add(index === correctPosition ? 'choice-correct' : 'choice-incorrect');
      const feedback = byId('quiz-feedback');
      feedback.className = index === correctPosition ? 'feedback-correct' : 'feedback-incorrect';
      feedback.textContent = index === correctPosition
        ? 'Correct!'
        : `Incorrect. The answer is “${question.answer}”.`;
      byId('quiz-progress').value = current + 1;
      nextButton.textContent = current === questions.length - 1 ? 'See score' : 'Next question';
      nextButton.hidden = false;
      nextButton.focus();
    });
    container.append(button);
  });
  container.querySelector('button').focus();
}

function startQuiz() {
  questions = shuffle(window.VRRPI_QUIZ);
  positions = shuffle([0, 0, 0, 0, 1, 1, 1, 1]);
  answers = [];
  current = 0;
  startPanel.hidden = true;
  resultPanel.hidden = true;
  questionPanel.hidden = false;
  showQuestion();
}

function finishQuiz() {
  questionPanel.hidden = true;
  resultPanel.hidden = false;
  const correct = answers.filter((answer) => answer.predicted === answer.actual).length;
  // Binary macro F1 on the displayed answer positions, matching the task's two-choice format.
  const f1 = [0, 1].map((label) => {
    const tp = answers.filter((a) => a.actual === label && a.predicted === label).length;
    const fp = answers.filter((a) => a.actual !== label && a.predicted === label).length;
    const fn = answers.filter((a) => a.actual === label && a.predicted !== label).length;
    return 2 * tp + fp + fn ? (2 * tp) / (2 * tp + fp + fn) : 0;
  }).reduce((sum, value) => sum + value, 0) / 2;
  const mean = 0.454; // Mean of the 15 VLM averages in Table 2, 7-Scenes column.
  const above = f1 > mean;
  byId('quiz-score').textContent = `Your score is ${correct}/${answers.length} ${above ? '🙂' : '🙁'}`;
  byId('quiz-summary').textContent =
    `Your quiz macro F1 is ${(100 * f1).toFixed(1)}%. This is ${above ? 'above' : 'below'} the 45.4% mean of 15 VLMs reported for 7-Scenes in Table 2. The study used different samples and answer orders, so this is an informal comparison.`;
  byId('restart-quiz').focus();
}

byId('start-quiz').addEventListener('click', startQuiz);
byId('restart-quiz').addEventListener('click', startQuiz);
nextButton.addEventListener('click', () => {
  if (!answered) return;
  current++;
  if (current === questions.length) finishQuiz();
  else showQuestion();
});
