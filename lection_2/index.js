const yargs = require("yargs/yargs"); // Подключаем пакет
const { hideBin } = require("yargs/helpers"); // Берём нужную нам функцию

const argv = yargs(hideBin(process.argv)) // Обрабатываем аргументы
    .option("params1", {
        alias: "p1",
        type: "boolean",
        description: "params 1 desc",
    })
    .option("params2", {
        alias: "p2",
        type: "string",
        description: "params 2 desc",
        default: "def params 2",
    }).argv;

console.log(argv); // Выводим результат в консоль
