# SWE 645 — Homework 3: Student Survey Full-Stack Application

**Team:** Cynthia Kirupakaran, Caroline Kung **Course:** SWE 645 — Component Based Software Development, George Mason University

## Overview

A complete Student Survey application that allows prospective students to submit campus-visit feedback and allows administrators to view, update, and delete submitted surveys. The frontend is built with React, the backend is a FastAPI REST API using SQLModel/SQLAlchemy over a MySQL database and the whole stack is containerized with Docker and deployed to a Kubernetes cluster using a Helm chart.

## Tools Used

-   **Frontend:** React
-   **Backend:** FastAPI, SQLModel/SQLAlchemy, Uvicorn
-   **Database:** MySQL 8
-   **Containerization:** Docker (multi-stage build for frontend, served via nginx)
-   **Orchestration:** Kubernetes (tested on Rancher Desktop / k3s), Helm 3
-   **Registry:** Docker Hub (`ckirupak/swe645-backend`, `ckirupak/swe645-frontend`)

## Survey Fields

-   Required: first name, last name, street address, city, state, zip, phone, email, survey date
-   What they liked most about campus (multi-select): students, location, campus, atmosphere, dorm rooms, sports
-   How they heard about the university (single-select): friends, television, Internet, other
-   Likelihood to recommend: Very Likely, Likely, Unlikely

## Project Structure

```         
hw3/
├── backend/           # FastAPI + SQLModel REST API
├── frontend/           # React application
└── helm/
    └── swe645-chart/   # Helm chart (backend, frontend, MySQL)
```

## Building and Pushing Docker Images

``` bash
docker login -u ckirupak
docker build -t ckirupak/swe645-backend:latest ./backend
docker push ckirupak/swe645-backend:latest

docker build -t ckirupak/swe645-frontend:latest ./frontend
docker push ckirupak/swe645-frontend:latest
```

## Deploying to Kubernetes with Helm

1.  Confirm a Kubernetes cluster is running:

    ``` bash
    kubectl get nodes
    ```

2.  Install the chart:

    ``` bash
    cd helm/swe645-chart
    helm install swe645 .
    ```

3.  Check that all pods are running:

    ``` bash
    kubectl get pods
    ```

4.  Check the services and NodePorts:

    ``` bash
    kubectl get svc
    ```

To upgrade after changing code/images:

``` bash
docker build -t ckirupak/swe645-backend:latest ./backend
docker push ckirupak/swe645-backend:latest
helm upgrade swe645 ./helm/swe645-chart
kubectl rollout restart deployment/backend
```

## Accessing the Application

-   **Frontend:** `http://localhost:30081`
-   **Backend API:** `http://localhost:30800` (confirm with `kubectl get svc` if it changes on redeploy)

Deployed and tested locally on Rancher Desktop (k3s). The application does not need to be live at grading time — these instructions are sufficient to redeploy it from scratch using the included source, Dockerfiles, and Helm chart.

## Testing

Backend REST endpoints (`POST/GET/PUT/DELETE /surveys`) were tested with Postman, and verified with an automated smoke test covering the full create → list → get → update → delete cycle.

## Video Demonstration

See `demo-video.mp4` (or the linked URL) included in this submission for a voice-over walkthrough of the working application, including creating, viewing, editing, and deleting a survey.
