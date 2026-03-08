#!/bin/bash
git add .
git commit -m "initial commit"
for i in {2..10}
do
  echo "Commit $i" >> COMMIT_LOG.md
  git add COMMIT_LOG.md
  git commit -m "best commit $i"
done
