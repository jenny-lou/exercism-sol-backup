def is_armstrong_number(number):
    str_num = str(number)
    length = len(str_num)
    sum = 0
    for i in str_num:
        sum += int(i)**length
    
    return number == sum
