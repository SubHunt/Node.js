const fs = require("fs");
const path = require("path");
const LOG_FILE = path.join(__dirname, "log.json");
let winCount = 0;
let loseCount = 0;
function analyzeGameLog() {
    if (!fs.existsSync(LOG_FILE)) {
        console.log("Лог-файл не найден.");
        return;
    }

    const content = fs.readFileSync(LOG_FILE, "utf8");
    const lines = content
        .trim()
        .split("\n")
        .filter((line) => line);

    lines.forEach((line) => {
        try {
            const entry = JSON.parse(line);
            if (entry.result === "угадал") winCount++;
            else loseCount++;
        } catch (err) {
            console.error("Ошибка парсинга строки:", line, err.message);
        }
    });
    const winPercentage =
        lines.length > 0 ? (winCount / lines.length) * 100 : 0;
    console.log(
        `Сыграно ${lines.length} игр, из них побед: ${winCount}, поражений: ${loseCount}. Процент побед: ${winPercentage.toFixed(
            2,
        )}%`,
    );
}
analyzeGameLog();
