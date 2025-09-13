#!/usr/bin/env bash

## Install prper version of nodejs, use it and run install with build for prod

source ~/.bashrc

# while getopts nodeversion:prod:sbstorybook: flag
# do
#     case "${flag}" in
#         nv) nodejsversion=${OPTARG};;
#         env) environment=${OPTARG};;
#         sb) storybook=${OPTARG};;
#     esac

# done

## @todo Base on flag run the follow commands.
nvm install v22.13.1 && nvm use v22.13.1
yarn install --production --verbose
yarn run build
