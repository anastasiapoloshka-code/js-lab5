const RadixTree = require('./src/radixTree');

const dictionary = new RadixTree();

console.log('Лабораторная работа №5');
console.log('Словарь на основе Radix Tree');

// Добавление списка слов
const words = [
    'кот',
    'котик',
    'коты',
    'кит',
    'книга',
    'книжка',
    'книжный'
];


console.log('\nДобавление списка слов:');
console.log(words);

dictionary.addWords(words);

console.log('Размер словаря:', dictionary.size());

// Добавление одного слова
console.log('\nДобавление одного слова: собака');

dictionary.addWord('собака');

console.log('Размер словаря:', dictionary.size());

// Проверка существования слов
console.log('\nПроверка существования слов:');

console.log('кот:', dictionary.contains('кот'));
console.log('котик:', dictionary.contains('котик'));
console.log('книга:', dictionary.contains('книга'));
console.log('собака:', dictionary.contains('собака'));
console.log('ко:', dictionary.contains('ко'));
console.log('машина:', dictionary.contains('машина'));
console.log('КОТ:', dictionary.contains('КОТ'));

// Проверка дубликатов
console.log('\nПовторное добавление слова кот:');

dictionary.addWord('кот');

console.log('Размер словаря:', dictionary.size());

// Анализ потребления памяти

const analyzeMemory = require('./src/memoryAnalysis');

const allWords = [...words, 'собака'];

const stats = analyzeMemory(dictionary, allWords);

console.log('\nАнализ потребления памяти:');

console.log('Количество слов:', stats.wordCount);

console.log(
    'Символов при обычном хранении:',
    stats.originalChars
);

console.log(
    'Количество узлов обычного Trie:',
    stats.trieNodes
);

console.log(
    'Количество узлов Radix Tree:',
    stats.radixNodes
);

console.log(
    'Количество рёбер Radix Tree:',
    stats.radixEdges
);

console.log(
    'Символов в Radix Tree:',
    stats.radixChars
);

console.log(
    'Сэкономлено символов:',
    stats.savedChars
);

console.log(
    'Процент сжатия символов:',
    stats.compression + '%'
);