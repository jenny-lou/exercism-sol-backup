#!/usr/bin/env bash


factor_three(){
    if [[ $1%3 -eq 0 ]]
    then
        echo -n "Pling"
    fi
}

factor_five(){
    if [[ $1%5 -eq 0 ]]
    then
        echo -n "Plang"
    fi
}

factor_seven(){
    if [[ $1%7 -eq 0 ]]
    then
        echo -n "Plong"
    fi
}


main () {
    if [[ $1%3 -ne 0 && $1%5 -ne 0 && $1%7 -ne 0 ]]
    then
        echo $1
    fi
    
    
    factor_three $1;
    factor_five $1;
    factor_seven $1
}

main "$@"
