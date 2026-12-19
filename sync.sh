#!/usr/bin/env bash
set -e
SRC="$HOME/screeps-project/src"
DST="$HOME/.config/Screeps/scripts/screeps.com/default"

# чистим старые .js в игровой папке
find "$DST" -name '*.js' -delete
# копируем актуальные из src
cp -r "$SRC"/. "$DST"/
echo "Скопировано $(find "$SRC" -name '*.js' | wc -l) файлов в игру"