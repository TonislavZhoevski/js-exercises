function analyzeNumbers(numbers) {
  let everyOddsTotal = 0;
  let lessOrEqualThanSixCount = 0;
  let moduloFiveArray = [];

  for (let i = 0; i < numbers.length; i++) {
    let number = numbers[i];

    if (number % 2 !== 0) {
      everyOddsTotal += number;
    }

    if (number <= 6) {
      lessOrEqualThanSixCount++;
    }

    if (number % 5 === 0) {
      moduloFiveArray.push(number);
    }
  }
  return [everyOddsTotal, lessOrEqualThanSixCount, moduloFiveArray];
}
const result = analyzeNumbers([5, 6, 7]);

console.log(result[0]);
console.log(result[1]);
console.log(result[2]);
