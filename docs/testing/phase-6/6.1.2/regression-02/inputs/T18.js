function sumEven(numbers) {
    let total = 0;
    for (const number of numbers) {
        if (number % 2 === 0) { total += number; }
    }
    return total;
}
const numbers = [2.5, 4, 6];
console.log(sumEven(numbers));
