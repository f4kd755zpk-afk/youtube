#!/bin/bash
# ./build.sh -> 1920x1080, ./build.sh short -> 1080x1920
cd "$(dirname "$0")" && ../volt/build.sh 09-volt-do-not-open "$@"
