'use strict';
async function runChecks() {
  let passed = 0;
  function equal(a, b) {
    if (JSON.stringify(a) !== JSON.stringify(b))
      throw Error(JSON.stringify(a) + ' !== ' + JSON.stringify(b));
    passed++;
  }
  function fails(fn) {
    try {
      fn();
    } catch {
      passed++;
      return;
    }
    throw Error('Expected rejection');
  }
  const root = FolderMap.tree([
    { path: 'pics/1', size: 4 },
    { path: 'pics/2', size: 3 },
    { path: 'a', size: 2 },
  ]);
  equal(root.value, 9);
  equal(root.children[0].value, 7);
  equal(root.leaves().length, 3);
  equal(FolderMap.tree([]).value, 0);
  fails(() => FolderMap.tree([{ path: 'x', size: -1 }]));
  const layout = FolderMap.layout(
    FolderMap.tree(Array.from({ length: 100 }, (_, i) => ({ path: String(i), size: 1 }))),
    600,
    300,
  );
  equal(layout.length, 60);
  equal(
    d3.sum(layout, (n) => n.value),
    100,
  );

  warn('PASS ' + passed);
}
runChecks().catch((e) => warn('FAIL ' + e.message));
