#!/usr/bin/env node

import yargs from "yargs";
import { hideBin } from "yargs/helpers";

const getCurrentDate = () => new Date();

const formatISO = (date) => date.toISOString();

yargs(hideBin(process.argv))
    .scriptName("dcmd")
    .usage("$0 <команда> [опции]")
    .command(
        "current",
        "Получить текущую дату и время",
        (yargs) => {
            return yargs
                .option("year", {
                    alias: "y",
                    type: "boolean",
                    description: "Получить текущий год",
                })
                .option("month", {
                    alias: "m",
                    type: "boolean",
                    description: "Получить текущий месяц",
                })
                .option("date", {
                    alias: "d",
                    type: "boolean",
                    description: "Получить день месяца",
                })
                .option("iso", {
                    type: "boolean",
                    description:
                        "Получить полную дату в формате ISO (по умолчанию)",
                    default: true,
                });
        },
        (argv) => {
            const now = getCurrentDate();
            if (argv.year) {
                console.log(now.getFullYear());
            } else if (argv.month) {
                // Порядок месяцев начинается с 0
                console.log(now.getMonth() + 1);
            } else if (argv.date) {
                console.log(now.getDate());
            } else {
                // default: ISO
                console.log(formatISO(now));
            }
        },
    )
    .command(
        "add",
        "Добавить время к текущей дате",
        (yargs) => {
            return yargs
                .option("days", {
                    alias: "d",
                    type: "number",
                    description: "Количество дней для добавления",
                })
                .option("months", {
                    alias: ["m", "month"],
                    type: "number",
                    description: "Количество месяцев для добавления",
                })
                .option("years", {
                    alias: ["y", "year"],
                    type: "number",
                    description: "Количество лет для добавления",
                })
                .check((argv) => {
                    if (!argv.days && !argv.months && !argv.years) {
                        throw new Error(
                            "Необходимо указать хотя бы одну из опций --days, --months, --years",
                        );
                    }
                    return true;
                });
        },
        (argv) => {
            let date = getCurrentDate();
            if (argv.days) {
                date.setDate(date.getDate() + argv.days);
            }
            if (argv.months) {
                date.setMonth(date.getMonth() + argv.months);
            }
            if (argv.years) {
                date.setFullYear(date.getFullYear() + argv.years);
            }
            console.log(formatISO(date));
        },
    )
    .command(
        "sub",
        "Вычесть время из текущей даты",
        (yargs) => {
            return yargs
                .option("days", {
                    alias: "d",
                    type: "number",
                    description: "Количество дней для вычитания",
                })
                .option("months", {
                    alias: ["m", "month"],
                    type: "number",
                    description: "Количество месяцев для вычитания",
                })
                .option("years", {
                    alias: ["y", "year"],
                    type: "number",
                    description: "Количество лет для вычитания",
                })
                .check((argv) => {
                    if (!argv.days && !argv.months && !argv.years) {
                        throw new Error(
                            "Необходимо указать хотя бы одну из опций --days, --months, --years",
                        );
                    }
                    return true;
                });
        },
        (argv) => {
            let date = getCurrentDate();
            if (argv.days) {
                date.setDate(date.getDate() - argv.days);
            }
            if (argv.months) {
                date.setMonth(date.getMonth() - argv.months);
            }
            if (argv.years) {
                date.setFullYear(date.getFullYear() - argv.years);
            }
            console.log(formatISO(date));
        },
    )
    .demandCommand(1, "Необходимо указать хотя бы одну команду")
    .strict()
    .help()
    .parse();
