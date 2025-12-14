#!/bin/bash

# Run tests for all apps using docker-compose profiles
echo "Running tests for all apps..."
docker-compose -f infra/docker/docker-compose.dev.yml --profile test up --abort-on-container-exit --exit-code-from test-backend test-fastdl test-frontend

echo "Tests completed."
