function categorizeNumbers(numbers) {
  let smallThanFiveNumsCount = 0;
  let betweenFiveAndTwelveNumsCount = 0;
  let greaterThanTwelveNumsTotal = 0;

  for (let i = 0; i < numbers.length; i++) {
    let number = numbers[i];

    if (number < 5) {
      smallThanFiveNumsCount++;
    } else if (number >= 5 && number <= 12) {
      betweenFiveAndTwelveNumsCount++;
    }

    if (number > 12) {
      greaterThanTwelveNumsTotal += number;
    }
  }

  return [
    smallThanFiveNumsCount,
    betweenFiveAndTwelveNumsCount,
    greaterThanTwelveNumsTotal,
  ];
}

const result = categorizeNumbers([5, 12, 13]);

console.log(result[0]);
console.log(result[1]);
console.log(result[2]);
