'use strict';
const FolderMap = {
  tree(files) {
    if (files.length > 50000) throw Error('Допустимо до 50 000 файлов');
    const root = { name: 'Все файлы', children: new Map() };
    for (const f of files) {
      if (!Number.isSafeInteger(f.size) || f.size < 0 || !f.path)
        throw Error('Некорректное описание файла');
      const parts = f.path.split('/');
      let parent = root;
      for (const [i, name] of parts.entries()) {
        if (!name || parts.length > 150) throw Error('Недопустимый путь');
        if (i === parts.length - 1) parent.children.set(name, { name, size: f.size });
        else {
          if (!parent.children.has(name)) parent.children.set(name, { name, children: new Map() });
          parent = parent.children.get(name);
        }
      }
    }
    return d3
      .hierarchy(root, (d) => d.children?.values())
      .sum((d) => d.size || 0)
      .sort((a, b) => b.value - a.value);
  },
  layout(node, w, h) {
    const items = (node.children || []).map((n) => ({
      node: n,
      name: n.data.name,
      value: n.value,
    }));
    if (items.length > 60) {
      const tail = items.splice(59);
      items.push({ name: 'Ещё ' + tail.length, value: d3.sum(tail, (d) => d.value) });
    }
    const display = d3.hierarchy({ items }, (d) => d.items).sum((d) => d.value || 0);
    return d3.treemap().size([w, h]).paddingInner(3).round(true)(display).children || [];
  },
};
