# nodejs-demo-app
A sample Node.js web app with a GitHub Actions CI/CD pipeline that runs tests and builds and pushes a Docker image to DockerHub.
# Node.js Demo App: CI/CD with GitHub Actions and Docker

A sample Node.js web app with an automated CI/CD pipeline. On every push to `main`, GitHub Actions runs the tests, builds a Docker image, and pushes it to DockerHub.

## Tools Used

- Node.js
- Docker
- GitHub and GitHub Actions
- DockerHub

## Project Structure

```
.
├── .github/workflows/main.yml   # CI/CD pipeline definition
├── Dockerfile                   # Docker image build instructions
├── server.js                    # Node.js web app
├── package.json
├── package-lock.json
├── test/server.test.js          # Automated test
└── screenshots/                 # Proof of pipeline run and DockerHub image
```

## Pipeline Flow

Trigger: push to the `main` branch.

1. **Test the app**: checks out the code, installs dependencies, and runs `npm test`.
2. **Build and push Docker image** (runs only if tests pass):
   - Checks out the code
   - Sets up Docker Buildx
   - Logs in to DockerHub using GitHub Secrets
   - Creates image tags (`latest` and the short commit hash)
   - Builds the image from the `Dockerfile` and pushes it to DockerHub

```
push to main → test → build Docker image → push to DockerHub
```

## GitHub Secrets

DockerHub credentials are stored as repository secrets (Settings → Secrets and variables → Actions), so they never appear in the code:

| Secret | Purpose |
|---|---|
| `<DOCKERHUB_USERNAME>` | dec4y |

## Run Locally

Run the app without Docker:

```bash
npm install
npm start
```

Run the tests:

```bash
npm test
```

Run the published image (requires Docker):

```bash
docker pull dec4y/nodejs-demo-app:latest
docker run -p 3000:3000 dec4y/nodejs-demo-app:latest
```

Then open http://localhost:3000.

## DockerHub Image

https://hub.docker.com/r/dec4y/nodejs-demo-app

## Screenshots

![Successful workflow run](screenshots/actions-run.png)
![DockerHub tags](screenshots/dockerhub-tags.png)

## Issue Faced and Fix

The first run failed at the Docker build step with `failed to read dockerfile: open Dockerfile: no such file or directory`. The file had been saved as `Dockerfile.txt`. Renaming it to `Dockerfile` with `git mv` fixed it, and the pipeline then passed.
