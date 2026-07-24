.number as $input
| if $input % 3 == 0
    then "Pling"
    else ""
  end
+ if $input % 5 == 0
    then "Plang"
    else ""
  end
+ if $input % 7 == 0
    then "Plong"
    else ""
  end
| if length == 0
    then "\($input)"
    else .
  end