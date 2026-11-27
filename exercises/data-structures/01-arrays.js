function analyzeNumbers(numbers) {
  let evenTotal = 0;
  let greaterThanFiveUpToTenCount = 0;
  let greaterThanTenTotal = 0;

  for (let i = 0; i < numbers.length; i++) {
    let number = numbers[i];

    if (number % 2 === 0) {
      evenTotal += number;
    }

    if (number >= 5 && number <= 10) {
      greaterThanFiveUpToTenCount++;
    }

    if (number > 10) {
      greaterThanTenTotal += number;
    }
  }

  return [evenTotal, greaterThanFiveUpToTenCount, greaterThanTenTotal];
}

const result = analyzeNumbers([4, 8, 12, 3, 7]);
console.log(result[0]);
console.log(result[1]);
console.log(result[2]);
