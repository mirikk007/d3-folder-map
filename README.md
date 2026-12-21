# Atlas · Карта папки

D3 treemap extension for local folders with drill-down, breadcrumbs, file-type filtering and size reports. Reads file metadata only.

![Карта папки](preview.png)

## Run offline

[Download ZIP](https://github.com/mirikk007/d3-folder-map/archive/refs/heads/main.zip), extract all files and open **index.html** in a modern browser. The interface is in Russian and the included example is synthetic. No installation or API key is required.

## Как использовать

Выберите каталог. Нажимайте на блоки подпапок и используйте строку пути для возврата. Можно выбрать расширение и сохранить отчёт JSON с относительными путями.

Входные данные — путь и размер каждого файла. Содержимое файлов не читается. Пустые каталоги браузер не передаёт. При большом количестве элементов мелкие блоки объединяются. Поддерживается до 50 000 файлов.

## Developer notes

The reusable API is **`FolderMap.tree(files)`** in [extension.js](extension.js). Load the [vendor files](vendor/SOURCE.md) in the same order as [index.html](index.html), then load the extension. [app.js](app.js) contains a working example.

Open **index.html?test** to run [the checks](tests.js) in your browser. The page shows PASS and the assertion count or FAIL and the first mismatch.

## Attribution

Independent extension built on [d3/d3](https://github.com/d3/d3) 7.9.2. The first commit includes a local browser distribution with [provenance](vendor/SOURCE.md) and its [original license](vendor/LICENSE). See also the [D3 module notices](vendor/NOTICES.txt). The original additions are [MIT licensed](LICENSE).
