def sum_even(numbers):
    total = 0
    for number in numbers:
        if number % 2 == 0:
            total += number
    return total


def main():
    numbers = [1, 2, 3, 4, 5, 6]
    print(sum_even(numbers))


if __name__ == "__main__":
    main()