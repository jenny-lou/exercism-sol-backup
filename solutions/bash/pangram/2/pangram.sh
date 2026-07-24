#!/usr/bin/env bash

is_pangram() {
    local l=${1,,}
    for i in {a..z}; do
        [[ $l = *$i* ]] || return 1
    done
    return 0
}

main(){
    local answer
    if is_pangram "$@"; then
        answer=true
    fi
    echo "${answer:-false}"
}

main "$@"
