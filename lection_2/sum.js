//  process.argv - массив аргументов командной строки
// console.log(process.argv);

const nums = process.argv.slice(2).map((n) => +n);

const sum = nums.reduce((a, b) => a + b, 0);

console.log(`sum: ${sum}`);
