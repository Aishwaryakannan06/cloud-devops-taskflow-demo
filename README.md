# TaskFlow — Cloud & DevOps Demo

A responsive task-management **frontend demo** built with HTML, CSS and JavaScript. It supports adding, completing, deleting, filtering and searching tasks. Tasks persist in browser `localStorage`.

## Run locally
1. Extract this project folder.
2. Open `index.html` in a browser.

## Run with Docker
```bash
docker compose up --build
```
Open http://localhost:8080

Stop it with:
```bash
docker compose down
```

## GitHub
Create a new public repository named `cloud-devops-taskflow-demo`, then upload the contents of this folder. The included GitHub Actions workflow validates the project files and builds the Docker image on pushes and pull requests to `main`.

## Important project scope
This is a working UI prototype and Docker/CI starter, **not yet the complete capstone**. It currently uses browser local storage; it does not yet include a backend API, managed database/authentication, cloud deployment, or external monitoring. Those need to be integrated and verified before claiming all capstone objectives are complete.

## Suggested next milestones
- Add a Node.js/Express REST API.
- Connect Supabase Auth and a managed database.
- Deploy the app and API to a cloud host.
- Add deployment automation and uptime/health monitoring.
- Document the final architecture and verified live URLs.
