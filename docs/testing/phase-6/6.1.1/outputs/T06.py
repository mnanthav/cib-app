def sum_even(numbers):
    total = 0
    for number in numbers:
        if number % 2 == 0:
            total = (total + number) & 0xFFFFFFFF
            if total >= 0x80000000:
                total -= 0x100000000
    return total


if __name__ == "__main__":
    numbers = [1, 2, 3, 4, 5, 6]
    print(sum_even(numbers))