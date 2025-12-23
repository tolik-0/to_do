const form = document.getElementById('todo-form');
const input = document.getElementById('new-task');
const list = document.getElementById('todo-list');

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (!text) return;
  addItem(text);
  input.value = '';
});

function addItem(text) {
  const li = document.createElement('li');
  const cb = document.createElement('input');
  cb.type = 'checkbox';

  const span = document.createElement('span');
  span.textContent = text;

  const del = document.createElement('button');
  del.textContent = '✕';
  del.className = 'remove';

  cb.addEventListener('change', () => {
    li.classList.toggle('done', cb.checked);
  });

  del.addEventListener('click', () => {
    li.remove();
  });

  li.append(cb, span, del);
  list.append(li);
}
