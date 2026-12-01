function describeStatus(code) {
  switch (code) {
    case 200:
      "OK";
      break;
    case 301:
      "Redirect";
    case 302:
      "Redirect";
      break;
    case 404:
      "Not Found";
      break;
    case 500:
      "Server Error";
      break;
    default:
      "Unknown";
      break;
  }
}

const result = describeStatus([200, 302, 999, "404"]);

console.log(result[0]);
console.log(result[1]);
console.log(result[2]);
console.log(result[3]);
