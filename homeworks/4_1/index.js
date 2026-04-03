const fs = require("fs");
const path = require("path");
const readline = require("readline");
const logFile = path.join(__dirname, "log.json");
let partyNumber = 1;
let moveNumber = 0;

const getRandomInt = () => {
    return Math.floor(Math.random() * 2 + 1);
};

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
});

// Функция для определения максимального gameID из log.json
function getMaxGameID() {
    if (!fs.existsSync(logFile)) {
        return 0;
    }
    try {
        const data = fs.readFileSync(logFile, "utf8");
        const lines = data.trim().split("\n");
        let maxID = 0;
        lines.forEach((line) => {
            if (line.trim() === "") return;
            try {
                const obj = JSON.parse(line);
                if (obj.gameID > maxID) {
                    maxID = obj.gameID;
                }
            } catch (e) {}
        });
        return maxID;
    } catch (err) {
        console.error("Ошибка чтения log.json:", err.message);
        return 0;
    }
}

function writeLog(data) {
    const line = JSON.stringify(data) + "\n";
    fs.appendFileSync(logFile, line, "utf8");
}

function guessNumber() {
    partyNumber = getMaxGameID() + 1;
    console.log("===================================");
    console.log(`Партия №${partyNumber} началась!`);
    console.log("===================================");
    rl.question("Отгадай число: 1, 2 или 0 для выхода? ", (input) => {
        const userNumber = Number(input);

        if (isNaN(userNumber)) {
            console.log("Пожалуйста, введите число!");
            guessNumber();
            return;
        }

        if (userNumber === 0) {
            console.log("Игра окончена");
            rl.close();
            return;
        }

        if (userNumber !== 1 && userNumber !== 2) {
            console.log("Число должно быть 1 или 2!");
            guessNumber();
            return;
        }
        const randomNumber = getRandomInt();
        const isCorrect = randomNumber === userNumber;

        if (isCorrect) {
            console.log("Вы угадали!");
        } else {
            console.log(
                `Вы не угадали! Загаданное число было: ${randomNumber}`,
            );
        }

        logEntry = {
            gameID: partyNumber,
            enterNumber: userNumber,
            randomNumber: randomNumber,
            result: isCorrect ? "угадал" : "не угадал",
        };
        writeLog(logEntry);
        guessNumber();
    });
}

guessNumber();
