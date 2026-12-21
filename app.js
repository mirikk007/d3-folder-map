'use strict';
const mb = 1024 * 1024;
let files = [
  ['Видео/Интервью.mp4', 920],
  ['Видео/Демо.mp4', 650],
  ['Фото/Путешествия/Горы.jpg', 340],
  ['Фото/Архив.zip', 520],
  ['Исходники/Макет.fig', 610],
  ['Музыка/Сет.wav', 410],
  ['Документы/Проект.pdf', 190],
  ['Экспорт.zip', 115],
  ['Заметки.md', 68],
].map(([path, size]) => ({ path, size: size * mb }));
let current,
  demo = true,
  filtered;
const color = ['#075950', '#23548c', '#6a4698', '#93442e', '#326d40', '#3d526b', '#984d71'];
const ext = (f) =>
  f.path
    .split('/')
    .pop()
    .match(/\.[^.]+$/)?.[0]
    .toLowerCase() || 'Без расширения';
const size = (v) =>
  d3.format('.3~s')(v).replace('G', ' Г').replace('M', ' М').replace('k', ' к') + 'Б';
function draw(node) {
  current = node;
  const map = $('tiles');
  map.replaceChildren();
  $('trail').replaceChildren();
  node
    .ancestors()
    .reverse()
    .forEach((a) => {
      const b = el('button', a.data.name + (a === node ? '' : ' /'), 'soft');
      b.onclick = () => draw(a);
      $('trail').append(b);
    });
  const count = node.children ? node.leaves().length : 0;
  $('info').textContent = (demo ? 'Пример · ' : '') + size(node.value) + ' · Файлов ' + count;
  if (!node.value) {
    map.textContent = 'Нет файлов ненулевого размера';
    return;
  }
  FolderMap.layout(node, map.clientWidth, map.clientHeight).forEach(
    ({ x0, y0, x1, y1, data }, i) => {
      const b = el('button'),
        w = x1 - x0,
        h = y1 - y0;
      if (w <= 0 || h <= 0) return;
      Object.assign(b.style, {
        left: x0 + 'px',
        top: y0 + 'px',
        width: w + 'px',
        height: h + 'px',
        background: color[i % color.length],
        padding: w < 50 ? '0' : '0 12px',
      });
      b.title = data.name + ' · ' + size(data.value);
      b.setAttribute('aria-label', b.title);
      if (w > 48 && h > 28) b.append(el('b', data.name));
      if (w > 64 && h > 55) b.append(el('small', size(data.value)));
      if (data.node?.children) b.onclick = () => draw(data.node);
      else {
        b.className = 'file';
        b.onclick = () => ($('info').textContent = b.title);
      }
      map.append(b);
    },
  );
}
function update() {
  filtered = files.filter((f) => !$('kind').value || ext(f) === $('kind').value);
  try {
    draw(FolderMap.tree(filtered));
    warn('');
  } catch (e) {
    warn(e.message);
  }
}
function load() {
  $('kind').replaceChildren(
    new Option('Все типы', ''),
    ...Array.from(new Set(files.map(ext)))
      .sort()
      .map((s) => new Option(s, s)),
  );
  update();
}
$('files').onchange = (e) => {
  const list = e.target.files;
  if (!list.length) return;
  if (list.length > 50000) return warn('Допустимо до 50 000 файлов');
  const entries = Array.from(list, (f) => ({
    path: f.webkitRelativePath.split('/').slice(1).join('/') || f.name,
    size: f.size,
  }));
  try {
    FolderMap.tree(entries);
    files = entries;
    demo = false;
    load();
  } catch (err) {
    warn(err.message);
  }
  e.target.value = '';
};
$('save').onclick = () => saveJSON(filtered, 'folder-report.json');
$('kind').onchange = update;
new ResizeObserver(() => {
  if (current) draw(current);
}).observe($('tiles'));
load();
