#!/usr/bin/env bash

## issue-mr feature branch up

DOCKER_COMPOSE_FILE=docker-compose.issue-mr.yml

echo "======== Preparing Secrets ========"
cat /home/gitlab-runner/dockervolumes/ubiqus.me-ecard/mr-feature/secrets > .env

bin/issue-mr-build-prepare.sh

echo "======== BUILD REACT APP ========"
bin/build-react-app.sh

echo "======== Clean up container before recreate it ========"
docker compose -f $DOCKER_COMPOSE_FILE --env-file env/issue-mr.env down

## UP
echo "======== Setting up container ========"
docker compose -f $DOCKER_COMPOSE_FILE --env-file env/issue-mr.env up --build --no-deps -d

## Review
echo "======== STATUS REVIEW ========"
docker ps
docker images
cat env/issue-mr.env
