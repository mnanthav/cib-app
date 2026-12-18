#include <iostream>
#include <vector>

int sumEven(const std::vector<int>& numbers) {
    int total = 0;
    for (int number : numbers) {
        if (number % 2 == 0) { total += number; }
    }
    return total;
}

int main() {
    std::vector<int> numbers = {1, 2, 3, 4, 5, 6};
    std::cout << sumEven(numbers) << '\n';
    return 0;
}