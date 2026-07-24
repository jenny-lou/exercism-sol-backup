#!/usr/bin/env bash

main () {
    read -r -a myarray <<< "${@}"
    for i in "${myarray[@]}"; do
        i="${i//\'[a-zA-Z]*/ }"
        i="${i//[!a-zA-Z]/ }"
        printf "%c" ${i^^} 
    done
}

main "$@"
