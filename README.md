# Storyboard Studio
A local-first, browser-based 3D shot and storyboard planner.

## Open locally
Extract the ZIP, open a terminal in this folder, run `python -m http.server 8000 --bind 127.0.0.1` (on Windows, `py -m http.server 8000 --bind 127.0.0.1` also works), and open http://127.0.0.1:8000/. A WebGL2-capable browser is required. Opening index.html directly may block JavaScript module loading.

## Try it
The Camera Study sample contains three generic cuts. Choose a cut and adjust its camera, lights or scene objects. Save the view, then export a reference PNG without annotations or an annotated storyboard PNG. Use **인쇄 / PDF** for the shot sheet and **JSON** to back up the project. State is stored in the current browser; this build does not read the original studio application's storage key.

## Scope and rights
The included Camera Study sample uses generic objects. The application source is available under the MIT license; see `LICENSE`. The bundled Three.js r180 is independently MIT-licensed; its notices and full license are in `vendor/`.
