#!/usr/bin/env bash

main () {
    myarray=(`echo "${@}" | tr -d '*' | tr '-' ' ' | tr -d '_'`)
    for i in "${myarray[@]}"
    do
       acronym+="${i:0:1}"
    done    
    echo ${acronym^^}
}

main "$@"
