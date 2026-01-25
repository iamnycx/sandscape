FROM ultralytics/ultralytics:latest

ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

RUN uv pip install fastapi[all] uvicorn[standard] loguru --system

WORKDIR /app
COPY src/ ./src/
COPY pyproject.toml ./

RUN uv pip install -e . --system

RUN mkdir -p /app/logs
ENV PYTHONPATH=/app/src

EXPOSE 8080

ENTRYPOINT ["python", "src/main.py"]
