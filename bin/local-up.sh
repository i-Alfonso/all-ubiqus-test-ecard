#!/usr/bin/env bash

## Local up

docker compose -f docker-compose.local.yml --env-file .env up --build -d --remove-orphans
