const RadixTree = require('./src/radixTree');
const analyzeMemory = require('./src/memoryAnalysis');
const { performance } = require('node:perf_hooks');

const prefixes = [
    'авто',
    'электро',
    'микро',
    'супер',
    'гипер',
    'радио',
    'термо',
    'био',
    'гидро',
    'фото'
];

const words = [];

for (const prefix of prefixes) {
    for (let i = 0; i < 1000; i++) {
        words.push(prefix + i.toString());
    }
}

function measure(createStructure) {
    global.gc();

    const memoryBefore = process.memoryUsage().heapUsed;

    const start = performance.now();

    const structure = createStructure();

    const end = performance.now();

    global.gc();

    const memoryAfter = process.memoryUsage().heapUsed;

    return {
        structure: structure,
        memory: memoryAfter - memoryBefore,
        time: end - start
    };
}

const listResult = measure(() => {
    return [...words];
});

const treeResult = measure(() => {
    const tree = new RadixTree();

    tree.addWords(words);

    return tree;
});

const stats = analyzeMemory(
    treeResult.structure,
    words
);

console.log('Лабораторная работа №5');
console.log('Экспериментальный анализ');

console.log('\nКоличество слов:', words.length);

console.log('\nОбычный массив:');

console.log('Память, байт:', listResult.memory);
console.log('Время создания, мс:',
    listResult.time.toFixed(3));

console.log('\nRadix Tree:');

console.log('Память, байт:', treeResult.memory);
console.log('Время создания, мс:',
    treeResult.time.toFixed(3));

console.log('\nСтруктурный анализ:');

console.log('Исходное количество символов:',
    stats.originalChars);

console.log('Символов в Radix Tree:',
    stats.radixChars);

console.log('Узлов обычного Trie:',
    stats.trieNodes);

console.log('Узлов Radix Tree:',
    stats.radixNodes);

console.log('Сжатие символов:',
    stats.compression + '%');

const queries = [
    'авто500',
    'микро700',
    'фото999',
    'несуществующее'
];

const iterations = 10000;

let start = performance.now();

for (let i = 0; i < iterations; i++) {
    for (const word of queries) {
        listResult.structure.includes(word);
    }
}

let end = performance.now();

console.log('\nПоиск в обычном массиве, мс:',
    (end - start).toFixed(3));

start = performance.now();

for (let i = 0; i < iterations; i++) {
    for (const word of queries) {
        treeResult.structure.contains(word);
    }
}

end = performance.now();

console.log('Поиск в Radix Tree, мс:',
    (end - start).toFixed(3));