# CKEditor 5: sticky toolbar covers the selection in a scrollable container

`scrollToTheSelection()` only applies `viewportOffset` when it scrolls the window. When the editor is inside a scrollable container, the selection is scrolled to the container's top edge, behind a sticky toolbar.

Live: https://joel-levi.github.io/ck-editor-5-reproductions-2/

## Run locally

```sh
npm install
npm run start
```

Open the URL Vite prints and follow the steps on the page.
