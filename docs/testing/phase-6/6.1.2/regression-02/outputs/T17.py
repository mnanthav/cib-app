number = 2**31 - 1
number = (number + 1) & 0xFFFFFFFF
if number >= 2**31:
    number -= 2**32
print(number)