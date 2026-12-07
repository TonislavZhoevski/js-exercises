function describeStatus(code) {
  switch (code) {
    case 200:
      return "OK";
    case 301:
    case 302:
      return "Redirect";
    case 404:
      return "Not Found";
    case 500:
      return "Server Error";
    default:
      return "Unknown";
  }
}

console.log(describeStatus(200));
console.log(describeStatus(302));
console.log(describeStatus(999));
console.log(describeStatus("404"));
