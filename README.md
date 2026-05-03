# Task Management App

A simple, lightweight task management web app built with vanilla HTML, CSS, and JavaScript. No frameworks, no dependencies — just open and use.

---

## Features

- Create, edit, delete, and mark projects as complete
- Add and manage tasks within each project
- Progress bar per project showing completion percentage
- Notes section for each project
- Inbox, Upcoming, and Completed views across all projects
- Search projects by name
- Mobile responsive with slide-in sidebar
- Data saved in browser localStorage — no backend needed

---

## Project Structure

```
├── index.html       # App layout and structure
├── styling.css      # All styles and responsive design
├── javascript.js    # All logic, localStorage, rendering
└── README.md        # This file
```

---

## Getting Started

### Run Locally

1. Clone the repository
   ```bash
   git clone https://github.com/your-username/your-repo-name.git
   ```
2. Open the project folder
   ```bash
   cd your-repo-name
   ```
3. Open `index.html` in your browser — that's it, no install needed.

---

## Hosting on GitHub Pages

1. Push your code to a GitHub repository
2. Go to your repository on GitHub
3. Click **Settings** → **Pages**
4. Under **Source**, select the branch `main` and folder `/ (root)`
5. Click **Save**
6. Your app will be live at:
   ```
   https://your-username.github.io/your-repo-name/
   ```

---

## How to Use

| Action | How |
|---|---|
| Add a project | Click the `+` button next to Projects |
| Edit / Delete a project | Click the `⋮` menu on any project |
| Mark project complete | Click `⋮` → Complete |
| Add a task | Select a project, type in the task box, press Enter or `+` |
| Check off a task | Click the checkbox next to any task |
| Delete a task | Click the `✖` button on a task |
| View all pending tasks | Click **Inbox** or **Upcoming** in the sidebar |
| View completed tasks | Click **Completed** in the sidebar |
| Search projects | Click the 🔍 icon next to Projects |

---

## Tech Stack

- HTML5
- CSS3
- Vanilla JavaScript
- localStorage (for data persistence)

---

## License

This project is open source and available under the [MIT License](LICENSE).
