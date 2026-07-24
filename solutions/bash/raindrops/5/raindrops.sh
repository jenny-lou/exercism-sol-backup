#!/usr/bin/env bash

main () {
    sounds=([3]="Pling" [5]="Plang" [7]="Plong")
    for i in "${!sounds[@]}"
    do
        (( $1 % i == 0 )) && sound+="${sounds[i]}"
    done
    echo "${sound:-$1}"
}

main "$@"
