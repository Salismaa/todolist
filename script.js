const PALETTES = [
  { bg: '#f0e8ff', border: '#d4b8f5', textColor: '#7c4fa0' },
  { bg: '#ffe4ee', border: '#f9b8ce', textColor: '#b03060' },
  { bg: '#dff6f0', border: '#9ed8ca', textColor: '#1d6e5a' },
  { bg: '#fff8dc', border: '#f5d98b', textColor: '#8a6400' },
  { bg: '#dceeff', border: '#90c4f5', textColor: '#1a5a9a' },
];

function randPalette() {
  return PALETTES[Math.floor(Math.random() * PALETTES.length)];
}

function escHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

// ── localStorage helpers ──
function saveTasks() {
  localStorage.setItem('my-cute-tasks', JSON.stringify(tasks));
}

function loadTasks() {
  const saved = localStorage.getItem('my-cute-tasks');
  if (!saved) return [];

  try {
    return JSON.parse(saved);
  } catch {
    return [];
  }
}

let tasks = loadTasks();

function render() {
  const list = document.getElementById('task-list');
  const done = tasks.filter(t => t.done).length;
  const total = tasks.length;

  document.getElementById('count-text').textContent = `${done} of ${total} done`;
  document.getElementById('progress').style.width =
    total ? `${Math.round((done / total) * 100)}%` : '0%';
  document.getElementById('left-count').textContent = `${total - done} left`;

  list.innerHTML = '';

  tasks.forEach((t, i) => {
    const div = document.createElement('div');
    div.className = 'todo-item' + (t.done ? ' done' : '');
    div.style.background = t.palette.bg;

    div.innerHTML = `
      <div class="check-circle" style="border-color:${t.palette.border}; background:${t.done ? t.palette.border : 'transparent'}">
        ${t.done ? '✓' : ''}
      </div>
      <span class="item-text" style="color:${t.palette.textColor}">
        ${escHtml(t.text)}
      </span>
      <button class="del-btn" data-i="${i}" aria-label="Delete task">✕</button>
    `;

    div.addEventListener('click', e => {
      if (!e.target.classList.contains('del-btn')) {
        tasks[i].done = !tasks[i].done;
        saveTasks();
        render();
      }
    });

    list.appendChild(div);
  });

  list.querySelectorAll('.del-btn').forEach(btn => {
    btn.addEventListener('click', e => {
      e.stopPropagation();
      tasks.splice(+btn.dataset.i, 1);
      saveTasks();
      render();
    });
  });
}

function addTask() {
  const inp = document.getElementById('new-task');
  const val = inp.value.trim();

  if (!val) return;

  tasks.push({
    text: val,
    done: false,
    palette: randPalette()
  });

  inp.value = '';
  saveTasks();
  render();
}

document.getElementById('add-btn').addEventListener('click', addTask);

document.getElementById('new-task').addEventListener('keydown', e => {
  if (e.key === 'Enter') {
    addTask();
  }
});

document.getElementById('clear-btn').addEventListener('click', () => {
  tasks = tasks.filter(t => !t.done);
  saveTasks();
  render();
});

render();