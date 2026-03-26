#!/usr/bin/env node

const readline = require("readline");
const yargs = require("yargs/yargs");
const { hideBin } = require("yargs/helpers");

// Парсинг аргументов командной строки
const argv = yargs(hideBin(process.argv))
    .option("min", {
        alias: "m",
        type: "number",
        description: "Минимальное значение диапазона",
        default: 0,
    })
    .option("max", {
        alias: "x",
        type: "number",
        description: "Максимальное значение диапазона",
        default: 100,
    })
    .option("help", {
        alias: "h",
        type: "boolean",
        description: "Показать справку",
    })
    .help().argv;

// Если запрошена справка, yargs сам её выведет и завершит процесс
if (argv.help) {
    process.exit(0);
}

const MIN = argv.min;
const MAX = argv.max;

// Проверка корректности диапазона
if (MIN >= MAX) {
    console.error("Ошибка: MIN должно быть меньше MAX");
    process.exit(1);
}

// Загадываем случайное число в диапазоне [MIN, MAX] включительно
const secretNumber = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;

console.log(`Загадано число в диапазоне от ${MIN} до ${MAX}`);

// Создаем интерфейс readline
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// Функция для обработки ввода
function askQuestion() {
    rl.question("", (input) => {
        const guess = Number(input.trim());

        // Проверка на число
        if (isNaN(guess)) {
            console.log("Пожалуйста, введите число");
            return askQuestion();
        }

        if (guess < secretNumber) {
            console.log("Больше");
            askQuestion();
        } else if (guess > secretNumber) {
            console.log("Меньше");
            askQuestion();
        } else {
            console.log(`Отгадано число ${secretNumber}`);
            rl.close();
        }
    });
}

// Запуск игры
askQuestion();

// Обработка закрытия
rl.on("close", () => {
    process.exit(0);
});
