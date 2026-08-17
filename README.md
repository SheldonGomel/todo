# Todo

A single-file, no-build todo list (`index.html`). Tasks are stored in the browser's `localStorage` — no server, no dependencies.

## Features

- Add, complete, and delete tasks
- Filter by all / active / completed
- Drag-and-drop reordering
- Hidden reset button (double-click the title to reveal) that marks all tasks as not done

## Usage

Open `index.html` in a browser.

### Run as a desktop app (Windows + Chrome)

1. Create a shortcut to Chrome.
2. Right-click the shortcut → **Properties**, and set the **Target** field to:

   ```
   "C:\Program Files\Google\Chrome\Application\chrome.exe" --app="file:///d:\{path_to_repo}\todo\index.html"
   ```

   Replace `{path_to_repo}` with the actual path to this repo.
