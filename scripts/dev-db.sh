#!/usr/bin/env bash
docker run -d \
  --name nouse-test-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=nouse_test \
  -p 5432:5432 \
  postgres:16-alpine
