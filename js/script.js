const LABELS = ['Never', 'Occasionally', 'Often', 'Very Often'];

const QUESTIONS = [
  // [id, text]
  [1,  "Does not pay attention to details or makes careless mistakes with, for example, homework"],
  [2,  "Has difficulty keeping attention to what needs to be done"],
  [3,  "Does not seem to listen when spoken to directly"],
  [4,  "Does not follow through when given directions and fails to finish activities (not due to refusal or failure to understand)"],
  [5,  "Has difficulty organizing tasks and activities"],
  [6,  "Avoids, dislikes, or does not want to start tasks that require ongoing mental effort"],
  [7,  "Loses things necessary for tasks or activities (toys, assignments, pencils, or books)"],
  [8,  "Is easily distracted by noises or other stimuli"],
  [9,  "Is forgetful in daily activities"],
  [10, "Fidgets with hands or feet or squirms in seat"],
  [11, "Leaves seat when remaining seated is expected"],
  [12, "Runs about or climbs too much when remaining seated is expected"],
  [13, "Has difficulty playing or beginning quiet play activities"],
  [14, "Is \"on the go\" or often acts as if \"driven by a motor\""],
  [15, "Talks too much"],
  [16, "Blurts out answers before questions have been completed"],
  [17, "Has difficulty waiting his or her turn"],
  [18, "Interrupts or intrudes in on others' conversations and/or activities"],
  [19, "Argues with adults"],
  [20, "Loses temper"],
  [21, "Actively defies or refuses to go along with adults' requests or rules"],
  [22, "Deliberately annoys people"],
  [23, "Blames others for his or her mistakes or misbehaviors"],
  [24, "Is touchy or easily annoyed by others"],
  [25, "Is angry or resentful"],
  [26, "Is spiteful and wants to get even"],
  [27, "Bullies, threatens, or intimidates others"],
  [28, "Starts physical fights"],
  [29, "Lies to get out of trouble or to avoid obligations (ie, \"cons\" others)"],
  [30, "Is truant from school (skips school) without permission"],
  [31, "Is physically cruel to people"],
  [32, "Has stolen things that have value"],
  [33, "Deliberately destroys others' property"],
  [34, "Has used a weapon that can cause serious harm (bat, knife, brick, gun)"],
  [35, "Is physically cruel to animals"],
  [36, "Has deliberately set fires to cause damage"],
  [37, "Has broken into someone else's home, business, or car"],
  [38, "Has stayed out at night without permission"],
  [39, "Has run away from home overnight"],
  [40, "Has forced someone into sexual activity"],
  [41, "Is fearful, anxious, or worried"],
  [42, "Is afraid to try new things for fear of making mistakes"],
  [43, "Feels worthless or inferior"],
  [44, "Blames self for problems, feels guilty"],
  [45, "Feels lonely, unwanted, or unloved; complains that \"no one loves him or her\""],
  [46, "Is sad, unhappy, or depressed"],
  [47, "Is self-conscious or easily embarrassed"],
];

const PERFORMANCE = [
  [48, "Overall school performance"],
  [49, "Reading"],
  [50, "Writing"],
  [51, "Mathematics"],
  [52, "Relationship with parents"],
  [53, "Relationship with siblings"],
  [54, "Relationship with peers"],
  [55, "Participation in organized activities (eg, teams)"],
];
const PERF_LABELS = ['Excellent', 'Above Average', 'Average', 'Somewhat of a Problem', 'Problematic'];

const answers = {};

function makeHeaderRow(labels) {
  const row = document.createElement('div');
  row.className = 'q-row header-row';
  const cell0 = document.createElement('div');
  cell0.className = 'q-cell';
  cell0.textContent = 'Symptom';
  row.appendChild(cell0);
  labels.forEach(lbl => {
    const c = document.createElement('div');
    c.className = 'q-cell center';
    c.style.fontSize = '9px';
    c.style.lineHeight = '1.3';
    c.style.textAlign = 'center';
    c.textContent = lbl;
    row.appendChild(c);
  });
  return row;
}

function makeQRow(qnum, text, colCount, optionLabels) {
  const row = document.createElement('div');
  row.className = 'q-row';
  row.style.gridTemplateColumns = `1fr ${' 80px'.repeat(colCount).trim()}`;

  const textCell = document.createElement('div');
  textCell.className = 'q-cell';
  textCell.innerHTML = `<span class="q-num">${qnum}</span><span class="q-text">${text}</span>`;
  row.appendChild(textCell);

  for (let v = 0; v < colCount; v++) {
    const cell = document.createElement('div');
    cell.className = 'q-cell center';

    const btn = document.createElement('div');
    btn.className = 'radio-btn';
    btn.dataset.q = qnum;
    btn.dataset.v = v;
    btn.title = optionLabels[v] || v;

    const inp = document.createElement('input');
    inp.type = 'radio';
    inp.name = `q${qnum}`;
    inp.value = v;
    inp.setAttribute('aria-label', optionLabels[v]);

    btn.appendChild(inp);
    cell.appendChild(btn);
    row.appendChild(cell);

    inp.addEventListener('change', () => {
      // clear all btns for this question
      document.querySelectorAll(`.radio-btn[data-q="${qnum}"]`).forEach(b => b.classList.remove('checked'));
      btn.classList.add('checked');
      answers[qnum] = v;
      updateScores();
    });
  }
  return row;
}

function buildTable(containerId, qList, labels) {
  const container = document.getElementById(containerId);
  container.appendChild(makeHeaderRow(labels));
  qList.forEach(([qnum, text]) => {
    container.appendChild(makeQRow(qnum, text, labels.length, labels));
  });
}

function countHighScores(range, threshold) {
  let count = 0;
  for (let q = range[0]; q <= range[1]; q++) {
    if (answers[q] !== undefined && answers[q] >= threshold) count++;
  }
  return count;
}

function totalScore(range) {
  let total = 0;
  for (let q = range[0]; q <= range[1]; q++) {
    if (answers[q] !== undefined) total += answers[q];
  }
  return total;
}

function avgPerf() {
  let sum = 0, n = 0;
  for (let q = 48; q <= 55; q++) {
    if (answers[q] !== undefined) { sum += answers[q] + 1; n++; }
  }
  return n === 0 ? '—' : (sum / n).toFixed(1);
}

const SCORE_DEFS = [
  { label: 'Questions scored \u22652 (Q1\u20139)\nInattention', fn: () => countHighScores([1,9], 2) },
  { label: 'Questions scored \u22652 (Q10\u201318)\nHyperactivity', fn: () => countHighScores([10,18], 2) },
  { label: 'Total Symptom Score (Q1\u201318)', fn: () => totalScore([1,18]) },
  { label: 'Questions scored \u22652 (Q19\u201326)\nODD', fn: () => countHighScores([19,26], 2) },
  { label: 'Questions scored \u22652 (Q27\u201340)\nConduct', fn: () => countHighScores([27,40], 2) },
  { label: 'Questions scored \u22652 (Q41\u201347)\nAnxiety/Depression', fn: () => countHighScores([41,47], 2) },
  { label: 'Questions scored \u22654 (Q48\u201355)\nPerformance', fn: () => countHighScores([48,55], 3) },
  { label: 'Average Performance Score', fn: () => avgPerf() },
];

function buildScoreGrid() {
  const grid = document.getElementById('score-grid');
  SCORE_DEFS.forEach((def, i) => {
    const item = document.createElement('div');
    item.className = 'score-item';

    const lbl = document.createElement('div');
    lbl.className = 'score-label';
    lbl.textContent = def.label;

    const val = document.createElement('div');
    val.className = 'score-value';
    val.id = `score-${i}`;
    val.textContent = '\u2014';

    item.appendChild(lbl);
    item.appendChild(val);
    grid.appendChild(item);
  });
}

function updateScores() {
  SCORE_DEFS.forEach((def, i) => {
    const el = document.getElementById(`score-${i}`);
    if (el) el.textContent = def.fn();
  });
}

function buildPerfTable() {
  const container = document.getElementById('table-performance');
  // header
  const header = document.createElement('div');
  header.className = 'perf-row header-row';
  const h0 = document.createElement('div');
  h0.className = 'q-cell';
  h0.textContent = 'Area';
  header.appendChild(h0);
  PERF_LABELS.forEach(lbl => {
    const c = document.createElement('div');
    c.className = 'q-cell center';
    c.style.fontSize = '9px';
    c.style.lineHeight = '1.3';
    c.style.textAlign = 'center';
    c.textContent = lbl;
    header.appendChild(c);
  });
  container.appendChild(header);

  PERFORMANCE.forEach(([qnum, text]) => {
    const row = document.createElement('div');
    row.className = 'perf-row';

    const textCell = document.createElement('div');
    textCell.className = 'q-cell';
    textCell.innerHTML = `<span class="q-num">${qnum}</span><span class="q-text">${text}</span>`;
    row.appendChild(textCell);

    for (let v = 0; v < 5; v++) {
      const cell = document.createElement('div');
      cell.className = 'q-cell center';

      const btn = document.createElement('div');
      btn.className = 'radio-btn';
      btn.dataset.q = qnum;
      btn.dataset.v = v;
      btn.title = PERF_LABELS[v];

      const inp = document.createElement('input');
      inp.type = 'radio';
      inp.name = `q${qnum}`;
      inp.value = v;
      inp.setAttribute('aria-label', PERF_LABELS[v]);

      btn.appendChild(inp);
      cell.appendChild(btn);
      row.appendChild(cell);

      inp.addEventListener('change', () => {
        document.querySelectorAll(`.radio-btn[data-q="${qnum}"]`).forEach(b => b.classList.remove('checked'));
        btn.classList.add('checked');
        answers[qnum] = v;
        updateScores();
      });
    }
    container.appendChild(row);
  });
}

function handleSubmit() {
  const unanswered = [...Array(55).keys()].map(i => i + 1).filter(q => answers[q] === undefined);
  if (unanswered.length > 0) {
    const msg = unanswered.length <= 5
      ? `Please answer question(s): ${unanswered.join(', ')}.`
      : `${unanswered.length} questions are still unanswered. Please complete all items.`;
    alert(msg);
    // scroll to first unanswered
    const firstBtn = document.querySelector(`.radio-btn[data-q="${unanswered[0]}"]`);
    if (firstBtn) firstBtn.scrollIntoView({ behavior: 'smooth', block: 'center' });
    return;
  }
  alert('Assessment submitted successfully. Please provide this form to your pediatrician.');
}

// Build everything once DOM is ready
document.addEventListener('DOMContentLoaded', () => {
  buildTable('table-inattention', QUESTIONS.slice(0, 9), LABELS);
  buildTable('table-hyperactivity', QUESTIONS.slice(9, 18), LABELS);
  buildTable('table-odd', QUESTIONS.slice(18, 26), LABELS);
  buildTable('table-conduct', QUESTIONS.slice(26, 40), LABELS);
  buildTable('table-anxiety', QUESTIONS.slice(40, 47), LABELS);
  buildPerfTable();
  buildScoreGrid();

  // wire up submit / print buttons
  const printBtn = document.getElementById('print-btn');
  if (printBtn) printBtn.addEventListener('click', () => window.print());

  const submitBtn = document.getElementById('submit-btn');
  if (submitBtn) submitBtn.addEventListener('click', handleSubmit);
});
