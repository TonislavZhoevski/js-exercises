function analyzeTrafic(ports) {
  let ssh = 0;
  let web = 0;
  let other = 0;
  let i = 0;

  while (i < ports.length) {
    let port = ports[i];
    i++;

    if (port < 0) {
      continue;
    }

    if (port === 0) {
      break;
    }

    switch (port) {
      case 22:
        ssh++;
        break;
      case 80:
      case 443:
        web++;
        break;
      default:
        other++;
    }
  }

  return [ssh, web, other];
}

console.log(analyzeTrafic([22, 80, -1, 443, 8080, 0, 22]));
// console.log(analyzeTrafic([]));
// console.log(analyzeTrafic([0, 22]));
// console.log(analyzeTrafic(["80", 22]));
