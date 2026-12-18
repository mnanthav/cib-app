#include <iostream>
#include <vector>

int sumEven(const std::vector<double>& numbers) {
    int total = 0;
    for (const double number : numbers) {
        if (static_cast<int>(number) % 2 == 0) {
            total += static_cast<int>(number);
        }
    }
    return total;
}

int main() {
    const std::vector<double> numbers = {2.5, 4, 6};
    std::cout << sumEven(numbers) << '\n';
    return 0;
}