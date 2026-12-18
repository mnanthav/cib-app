a = -7
b = 3

# C++ integer division truncates toward zero, unlike Python's //.
quotient = abs(a) // abs(b)
if (a < 0) != (b < 0):
    quotient = -quotient

remainder = a - quotient * b
print(quotient)
print(remainder)