# Dockerfile
# Authors: Caroline Kung, Cynthia Kirupakaran
# Course: SWE645 - Component Based Software Development 
# Purpose: Containers the REST API for the Student Survey app FastAPI backend.

FROM python:3.11-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8000

CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
