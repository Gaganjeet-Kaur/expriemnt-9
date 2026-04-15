# React Docker + CI/CD Single Experiment

This project combines two goals in one implementation:

1. Dockerize a React 18 application using a multi-stage build.
2. Automate CI/CD with GitHub Actions from test to container publish.

## What is implemented

- Multi-stage Docker build for small production images.
- Nginx production configuration on port 8080.
- Gzip compression for static assets.
- Caching headers for long-lived static content.
- Runtime environment variable injection.
- GitHub Actions workflow with:
	- Automated tests on pull requests
	- Docker build and push on main branch
	- Push to GitHub Container Registry
	- Tags: latest and commit SHA
	- Slack notification on successful deployment

## Requirements

- Docker 20.10+
- Node.js 18+
- React 18+
- GitHub repository with Actions enabled

## Local development

Install dependencies:

npm install

Run development server:

npm run dev

Run tests:

npm run test

## Environment variables

Copy example file:

copy .env.example .env

Build-time values (used by Vite):

- VITE_APP_NAME
- VITE_API_BASE_URL

Runtime values (injected when container starts):

- APP_NAME
- API_BASE_URL
- APP_ENV

## Docker build and run

Build image:

docker build -t react-docker-cicd-experiment:latest .

Run container on port 8080:

docker run --rm -p 8080:8080 \
	-e APP_NAME="React Docker Experiment" \
	-e API_BASE_URL="https://api.example.com" \
	-e APP_ENV="production" \
	react-docker-cicd-experiment:latest

Open application:

http://localhost:8080

Optional image size check:

docker image ls react-docker-cicd-experiment:latest

## GitHub Actions CI/CD

Workflow path:

.github/workflows/ci-cd.yml

Required repository settings:

- Package visibility and permission for GHCR
- Secret: SLACK_WEBHOOK_URL (optional but recommended)

The workflow behavior:

- Pull request: install dependencies and run tests.
- Push to main: run tests, build image, tag latest and commit SHA, push to GHCR, then send Slack notification.

Published image format:

ghcr.io/<owner>/<repo>:latest
ghcr.io/<owner>/<repo>:<commit-sha>
