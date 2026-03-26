# Аргументы командной строки и console

## Консольные утилиты
Консоль(терминал) открываем bash не в VSC
>npm init

Далее в package.json bin": {
    "date": "date.js"
  },

Затем в файле где скрипт нужно прописать
#!usr/bin/env node

>npm link

>date

Чтобы разорвать связь с консольной утилитой
>npm unlik

## Аргументы командной строки

process.argv - массив аргументов командной строки

Возвращает массив строк, содержащий аргументы командной строки. Первый аргумент - путь к исполняемому файлу.
[
  'D:\\Soft\\Node.js\\node.exe',      
  'D:\\Learning\\nodejs\\2_1\\sum.js',
  '1',
  '2',
  '3'
]

Поэтому мы делаем срез массива, чтобы получить только аргументы
process.argv.slice(2)

[
  '1',
  '2',
  '3'
]

> node sum.js 1 2 3
sum: 6

## yargs - библиотека для парсинга аргументов командной строки

### Для обработки сложных аргументов командной строки имеет смысл
использовать специальные пакеты, например пакет yargs
Этот пакет позволяет обрабатывать:

полные и сокращённые аргументы (-h или --help)

boolean-флаги (--enable и --not-enable)

аргументы со значением (-w 10 или --weight=10)

Кроме того, можно генерировать подсказки по использованию 
и делать другие полезные вещи



> npm i yargs

Создаем файл index.js

> node index.js

{
  _: [],
  params2: 'def params 2',
  p2: 'def params 2',
  '$0': 'index.js'
}
 
> node index.js --help
> Options:
  --help           Show help                                           [boolean]
  --version        Show version number                                 [boolean]
  --params1, --p1  params 1 desc                                       [boolean]
  --params2, --p2  params 2 desc              [string] [default: "def params 2"]