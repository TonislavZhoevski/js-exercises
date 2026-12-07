function processPackets(packets, limit) {
  let total = 0;
  let count = 0;
  let i = 0;

  while (i < packets.length) {
    let size = packets[i];
    i++;

    if (size < 0) {
      continue;
    }

    if (size === 0) {
      break;
    }

    if (total + size > limit) {
      return [total, count, "overload"];
    }

    total += size;
    count++;
  }

  return [total, count, "done"];
}

// console.log(processPackets([100, -5, 200, 0, 300], 1000));
// console.log(processPackets([400, 500, 300, 100], 1000));
// console.log(processPackets([], 1000));
console.log(processPackets([-1, -2], 1000));
