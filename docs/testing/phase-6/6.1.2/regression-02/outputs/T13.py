a = -7
b = 3

# C++ integer division truncates toward zero.
quotient = (abs(a) // abs(b)) * (1 if (a >= 0) == (b >= 0) else -1)
remainder = a - quotient * b

print(quotient)
print(remainder)
