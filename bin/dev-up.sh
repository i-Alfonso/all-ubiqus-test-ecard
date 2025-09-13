#!/usr/bin/env bash

## Local up

touch .env
cat /home/gitlab-runner/dockervolumes/ubiqus.me-ecard/develop/secrets > .env

bin/build-react-app.sh

docker compose -f docker-compose.dev.yml --env-file .env up --build -d --remove-orphans
