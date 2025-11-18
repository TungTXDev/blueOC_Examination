function findElement(arr, target) {
    let left = 0;
    let right = arr.length - 1;

    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) {
            return "YES";
        } else if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }
    return "NO";
}

console.log(findElement([-10, -5, 0, -5, 9], -5)); // YES
console.log(findElement([1, 3, 5, 7, 9], 8));    // NO
console.log(findElement([], 3));                // NO
console.log(findElement([1], 1));             // YES
console.log(findElement([1], 0));            // NO

