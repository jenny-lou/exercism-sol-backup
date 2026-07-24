def square(number):
    if 1 <= number <= 64:
        return pow(2, number-1)
    raise ValueError("square must be between 1 and 64") 


def total():
    sum = 0
    for i in range(65):
        if i <= 0:
            sum = 0
            i += 1
        elif i >= 65:
            sum = f"{sum:50f}".strip(" .0")
        else:
            sum += square(i)
            i += 1
        
    return sum
