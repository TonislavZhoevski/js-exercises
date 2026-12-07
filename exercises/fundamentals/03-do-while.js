function countDigits(n) {
  let count = 0;

  do {
    count++;
    n = Math.floor(n / 10);
  } while (n > 0);

  return count;
}

console.log(countDigits(12345));
console.log(countDigits(7));
console.log(countDigits(0));
