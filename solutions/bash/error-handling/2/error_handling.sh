#!/usr/bin/env bash
main () {
# your main function code here
    if (($# == 1))
    then
        echo "Hello, ${@}"
    elif (($# < 1 || $# > 1))
    then
        echo "Usage: error_handling.sh <person>"
        return 1
    fi  
}

# call main with all of the positional arguments
main "$@"
