#!/usr/bin/env bash

main () {
    sounds=("" "" "" "Pling" "" "Plang" "" "Plong")
    for i in 3 5 7
    do
        (( $1 % i == 0 )) && sound+=${sounds[i]}
    done
    echo "${sound:-$1}"
}

main "$@"
