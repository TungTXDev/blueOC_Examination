function bestHarvestRun(days, yields) {
  if (yields.length !== days) {
    return `The number of elements in array does not equal days is ${days}!`;
  }

  let currentSum = 0;        // Tổng của chuỗi hiện tại
  let bestSum = -Infinity;   // Tổng tốt nhất từng thấy
  let currentStart = 0;      // Vị trí bắt đầu chuỗi hiện tại
  let bestStart = 0;         // Vị trí bắt đầu chuỗi tốt nhất
  let bestEnd = 0;           // Vị trí kết thúc chuỗi tốt nhất

  for (let i = 0; i < days; i++) {
    const y = yields[i];

    if (currentSum + y < y) {
      currentSum = y;
      currentStart = i;
    } else {
      currentSum += y;
    }

    if (currentSum > bestSum) {
      bestSum = currentSum;
      bestStart = currentStart;
      bestEnd = i;
    }
  }

  return bestEnd - bestStart + 1;
}

console.log(bestHarvestRun(5, [-2, 1, -3, 4, -1])); //1
console.log(bestHarvestRun(5, [-1, 2, 3, -2, 5, -3])); //ERROR
console.log(bestHarvestRun(6, [-1, 2, 3, -2, 5, -3])); //4

