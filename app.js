import { createReport, parseReports, setStatus, STATUSES } from './data.js';

const key = 'campus-problem-tracker-reports';
const form = document.querySelector('#report-form');
const list = document.querySelector('#reports');
const message = document.querySelector('#message');
let reports = parseReports(localStorage.getItem(key));

function save() {
  localStorage.setItem(key, JSON.stringify(reports));
  render();
}

function render() {
  list.replaceChildren();
  if (!reports.length) {
    const empty = document.createElement('p');
    empty.textContent = 'No reports yet.';
    list.append(empty);
    return;
  }
  for (const report of reports) {
    const card = document.createElement('article');
    const title = document.createElement('h3');
    title.textContent = report.problem;
    card.append(title);
    for (const [label, value] of [
      ['People affected', report.people], ['Desired outcome', report.outcome],
      ['Assumption', report.assumption], ['Next action', report.nextAction]
    ]) {
      if (!value) continue;
      const line = document.createElement('p');
      const strong = document.createElement('strong');
      strong.textContent = `${label}: `;
      line.append(strong, document.createTextNode(value));
      card.append(line);
    }
    const statusLabel = document.createElement('label');
    statusLabel.textContent = 'Status ';
    const select = document.createElement('select');
    for (const status of STATUSES) {
      const option = document.createElement('option');
      option.value = status;
      option.textContent = status;
      option.selected = status === report.status;
      select.append(option);
    }
    select.addEventListener('change', () => {
      reports = setStatus(reports, report.id, select.value);
      save();
    });
    statusLabel.append(select);
    card.append(statusLabel);
    list.append(card);
  }
}

form.addEventListener('submit', event => {
  event.preventDefault();
  try {
    reports.unshift(createReport(Object.fromEntries(new FormData(form)), Date.now()));
    save();
    form.reset();
    message.textContent = 'Report added.';
  } catch (error) {
    message.textContent = error.message;
  }
});

render();

