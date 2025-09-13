#!/usr/bin/env bash

## issue-mr build feature-branch-environment

echo "======== STARTING BUILD PREPARATION ========"
## Verify directory and content.
pwd; ls -la

## Predefiened env vars.
export ENV_VAR_FILE=env/issue-mr.env
export DOCKER_COMPOSE_IMAGE=ecard_ubiqusme_web_issue_mr
export GITFLOW_FEATURE_BRANCH=$(echo $CI_MERGE_REQUEST_SOURCE_BRANCH_NAME | cut -d'/' -f 1)
export GITFLOW_DOMAIN_SITE=$GITFLOW_FEATURE_BRANCH.$DOMAIN_SITE
export GITFLOW_DOMAIN_STORYBOOK=$GITFLOW_FEATURE_BRANCH.$DOMAIN_STORYBOOK

## Configure folder NPM cache
export NPM_CACHE_FOLDER=$HOME/npm_cache_build/$CI_PROJECT_NAME

if [ ! -d "$NPM_CACHE_FOLDER" ] 
then
    echo "====> Creating folder $NPM_CACHE_FOLDER"
		mkdir -p $NPM_CACHE_FOLDER
fi

## Prepare docker-compose servise for SITE
export DOCKER_COMPOSE_SERVICE_SITE=ecard-issue-mr
export DOCKER_COMPOSE_SERVICE_SITE_ISSUE_MR=$DOCKER_COMPOSE_SERVICE_SITE-$GITFLOW_FEATURE_BRANCH
export ISSUE_MR_DC_NAME_SITE=s/$DOCKER_COMPOSE_SERVICE_SITE/$DOCKER_COMPOSE_SERVICE_SITE_ISSUE_MR/g 
sed -i $ISSUE_MR_DC_NAME_SITE docker-compose.issue-mr.yml

## Prepare docker-compose servise for STORYBOOK
# export DOCKER_COMPOSE_SERVICE_STORYBOOK=storybook-issue-mr
# export DOCKER_COMPOSE_SERVICE_STORYBOOK_ISSUE_MR=$DOCKER_COMPOSE_SERVICE_STORYBOOK-$GITFLOW_FEATURE_BRANCH
# export ISSUE_MR_DC_NAME_STORYBOOK=s/$DOCKER_COMPOSE_SERVICE_STORYBOOK/$DOCKER_COMPOSE_SERVICE_STORYBOOK_ISSUE_MR/g 
# sed -i $ISSUE_MR_DC_NAME_STORYBOOK docker-compose.issue-mr.yml

## Set the environmental variables for containers.
echo "GITFLOW_FEATURE_BRANCH=$GITFLOW_FEATURE_BRANCH" > $ENV_VAR_FILE
echo "GITFLOW_DOMAIN_SITE=$GITFLOW_DOMAIN_SITE" >> $ENV_VAR_FILE
# echo "GITFLOW_DOMAIN_STORYBOOK=$GITFLOW_DOMAIN_STORYBOOK" >> $ENV_VAR_FILE
echo "DOCKER_COMPOSE_IMAGE=$DOCKER_COMPOSE_IMAGE" >> $ENV_VAR_FILE
echo "NPM_CACHE_FOLDER=$NPM_CACHE_FOLDER" >> $ENV_VAR_FILE

## Build containers and review.
echo "======== Docker Compose File ========"
cat docker-compose.issue-mr.yml
echo "======== Env Vars ========"
cat $ENV_VAR_FILE

echo "======== END BUILD PREPARATION ========"
