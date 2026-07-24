#!/usr/bin/env bash

shopt -s extglob
main () {
    read -r -a myarray <<< "${@}"
    for i in "${myarray[@]}"; do
        i="${i//@(\'[[:alpha:]]*|[^[:alpha:]])/ }"
        printf "%c" ${i^^} 
    done
}

main "$@"
