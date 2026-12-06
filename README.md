<p align="center">
  <img src="assets/icon.png" width="80" alt="Roadmaps logo">
</p>

<h1 align="center">Roadmaps (web)</h1>

<p align="center">
  The browser version of <a href="https://github.com/sloptember/roadmap">Roadmaps</a>: plan what you're learning as a graph of topics, each with a checklist and daily habits.<br>
  Plain HTML, CSS and JavaScript. No build step, no server, no account. Your data stays in your browser.
</p>

---

## What it does

- **Several roadmaps**, each with its own **colour**.
- **Each roadmap is a graph of topics.** Drag the **●** under a node onto another node to link them, or onto empty space to add a next step. Links that would form a loop are blocked.
- **Two kinds of task.** A **Check** is something you do once. A **Pulse** is a daily habit, scored over the last 30 days (or any window you choose) and shown as a garden of days you can click to fill in.
- **A Today list on the home page** with every habit across all roadmaps, so you can tick them in one place.
- **Progress everywhere:** grey not started, amber in progress, green done (or on track, for habits).
- **Notes in Markdown** on nodes and tasks, with links that open in a new tab.
- **Undo** after deleting, importing, removing links or resetting the layout.
- **Import / export** the same `.json` files as the desktop app, so you can move a roadmap between the two. **Backup** downloads everything as one file, and importing a backup restores it.
- Light and dark themes, keyboard shortcuts, and it works on phones.

## Where is my data?

In your browser's local storage for the site you opened it on. It isn't uploaded anywhere. That also means:

- Another browser, device or private window starts empty.
- Clearing site data deletes it. **Use Backup now and then**, and import that file to restore.

## Shortcuts

| Where | Keys |
|---|---|
| Home | **N** new roadmap · **/** search |
| Graph | **N** new node · **F** fit to screen · **+** / **−** zoom · **0** 100% · **Esc** back |
| Node | **N** add a task · **Esc** back to the graph · **Ctrl+Enter** save while editing |

In the graph, drag empty space to pan, scroll or pinch to zoom, drag nodes to move them, click a link to remove it, and right-click for more.

## Run it locally

Open `index.html` in a browser. Or serve the folder:

```bash
python -m http.server 8000   # then open http://localhost:8000
```

## Deploy to GitHub Pages

1. **Settings → Pages**.
2. Under *Build and deployment*, choose **Deploy from a branch**, then **main** and **/ (root)**, and save.
3. After a minute the site is at `https://<owner>.github.io/<repo>/`. Every push to `main` updates it.

On GitHub's free plan, Pages only works for **public** repositories.

## Files

```
index.html        page shell
css/style.css     all styles (themes use CSS variables)
js/core.js        data model, storage, Pulse scoring, layout, import/export, Markdown
js/app.js         screens and interactions
js/sample.js      the sample roadmap shown on first visit
assets/icon.png   icon
```

## JSON format

The same as the desktop app (`roadmap-app/v1`), plus an optional `color`:

```json
{
  "format": "roadmap-app/v1",
  "title": "Statistics",
  "color": "#7c5cff",
  "nodes": [
    { "key": 1, "title": "Basic Stats",
      "tasks": [
        { "title": "Mean, median, mode", "done": true },
        { "title": "Practise daily", "pulse": { "window": 30, "target": 80, "days": ["2026-12-01"] } }
      ] },
    { "key": 2, "title": "Bayesian Stats" }
  ],
  "edges": [[1, 2]]
}
```

## License

[MIT](LICENSE)
