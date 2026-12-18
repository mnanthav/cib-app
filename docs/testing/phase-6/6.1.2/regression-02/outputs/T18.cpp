#include <cmath>
#include <iostream>
#include <vector>

double sumEven(const std::vector<double>& numbers) {
    double total = 0;
    for (double number : numbers) {
        if (std::fmod(number, 2.0) == 0.0) {
            total += number;
        }
    }
    return total;
}

int main() {
    const std::vector<double> numbers = {2.5, 4, 6};
    std::cout << sumEven(numbers) << '\n';
    return 0;
}