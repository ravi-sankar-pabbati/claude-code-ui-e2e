const KEY = 'tasks';

// Opening the page with ?reset=1 gives each test a clean start.
if (new URLSearchParams(location.search).has('reset')) {
  localStorage.removeItem(KEY);
  history.replaceState(null, '', location.pathname);
}

let tasks = JSON.parse(localStorage.getItem(KEY) || '[]');
let filter = 'all';

const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const error = document.getElementById('error');
const list = document.getElementById('task-list');
const empty = document.getElementById('empty');
const count = document.getElementById('count');
const filterButtons = document.querySelectorAll('[data-filter]');

function save() {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}

function render() {
  const visible = tasks.filter(t =>
    filter === 'all' || (filter === 'completed') === t.done);

  list.replaceChildren(...visible.map(task => {
    const li = document.createElement('li');
    li.className = task.done ? 'done' : '';

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = `task-${task.id}`;
    checkbox.checked = task.done;
    checkbox.addEventListener('change', () => {
      task.done = checkbox.checked;
      save();
      render();
    });

    const label = document.createElement('label');
    label.htmlFor = checkbox.id;
    label.textContent = task.title;

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.textContent = 'Delete';
    remove.setAttribute('aria-label', `Delete ${task.title}`);
    remove.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      save();
      render();
    });

    li.append(checkbox, label, remove);
    return li;
  }));

  empty.hidden = visible.length > 0;
  const left = tasks.filter(t => !t.done).length;
  count.textContent = `${left} ${left === 1 ? 'task' : 'tasks'} left`;
}

form.addEventListener('submit', event => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) {
    error.textContent = 'Please enter a task.';
    return;
  }
  error.textContent = '';
  tasks.push({ id: Date.now(), title, done: false });
  input.value = '';
  save();
  render();
});

filterButtons.forEach(button => button.addEventListener('click', () => {
  filter = button.dataset.filter;
  filterButtons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
  render();
}));

render();
