#include <iostream>
#include <vector>

int sum_even(const std::vector<int>& numbers) {
    int total = 0;
    for (int number : numbers) {
        if (number % 2 == 0) {
            total += number;
        }
    }
    return total;
}

int main() {
    std::vector<int> numbers = {1, 2, 3, 4, 5, 6};
    std::cout << sum_even(numbers) << '\n';
    return 0;
}