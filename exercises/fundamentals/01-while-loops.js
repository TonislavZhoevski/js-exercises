function sumUntilLimit(numbers, limit) {
  let sum = 0;
  let i = 0;

  while (i < numbers.length && sum + numbers[i] <= limit) {
    sum += numbers[i];
    i++;
  }

  return [sum, i];
}

const result = sumUntilLimit([10, 10, 5], 20);

console.log(result[0]);
console.log(result[1]);
