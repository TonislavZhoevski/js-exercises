function sumUntilLimit(numbers, limit) {
  let sum = 0;
  let i = 0;

  while (sum < limit && i < numbers.length) {
    sum += numbers[i];
    i++;
  }

  return [sum, i];
}

const result = sumUntilLimit([5, 8, 3, 9, 4], 20);

console.log(result[0]);
console.log(result[1]);
