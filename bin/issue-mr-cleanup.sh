#!/usr/bin/env bash

## issue-mr Feature branch down

bin/issue-mr-build-prepare.sh

docker compose -f docker-compose.issue-mr.yml down --remove-orphans

docker image rm $(DOCKER_COMPOSE_IMAGE)_site:$GITFLOW_FEATURE_BRANCH
docker image rm $(DOCKER_COMPOSE_IMAGE)_storybook:$GITFLOW_FEATURE_BRANCH
docker system prune -a -f
docker ps
docker images
cat $ENV_VAR_FILE
