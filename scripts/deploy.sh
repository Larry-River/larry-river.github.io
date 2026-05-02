#!/bin/bash
set -euo pipefail

# Simple deploy script for Lazyy Lake GitHub Pages
# Usage: bash scripts/deploy.sh

REPO=${1:-https://github.com/larry/LazyyLake-site.git}
BRANCH=${2:-main}

if [ ! -d .git ]; then
  git init
  git remote add origin "$REPO"
fi

git add -A
git commit -m "Deploy Lazyy Lake site: $(date -u +%Y-%m-%dT%H:%M:%SZ)"

git push -u origin "$BRANCH" --force

 echo "Deployed to $REPO@$BRANCH" 
