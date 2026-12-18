function sum_even(numbers) {
    let total = 0;
    for (const number of numbers) {
        if (number % 2 === 0) {
            total += number;
        }
    }
    return total;
}

const numbers = [1, 2, 3, 4, 5, 6];
console.log(sum_even(numbers));