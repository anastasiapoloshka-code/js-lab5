const test = require('node:test');
const assert = require('node:assert/strict');

const RadixTree = require('../src/radixTree');

test('Добавление одного слова', () => {
    const dictionary = new RadixTree();

    assert.equal(dictionary.addWord('кот'), true);
    assert.equal(dictionary.contains('кот'), true);
    assert.equal(dictionary.size(), 1);
});

test('Добавление списка слов', () => {
    const dictionary = new RadixTree();

    const added = dictionary.addWords([
        'кот',
        'котик',
        'коты',
        'кит',
        'книга'
    ]);

    assert.equal(added, 5);
    assert.equal(dictionary.size(), 5);
});

test('Проверка отсутствующих слов', () => {
    const dictionary = new RadixTree();

    dictionary.addWords(['кот', 'собака']);

    assert.equal(dictionary.contains('машина'), false);
    assert.equal(dictionary.contains('ко'), false);
});

test('Повторное добавление слова', () => {
    const dictionary = new RadixTree();

    dictionary.addWord('кот');
    dictionary.addWord('кот');

    assert.equal(dictionary.size(), 1);
});

test('Проверка регистра', () => {
    const dictionary = new RadixTree();

    dictionary.addWord('Кот');

    assert.equal(dictionary.contains('кот'), true);
    assert.equal(dictionary.contains('КОТ'), true);
});

test('Слова с общими префиксами', () => {
    const dictionary = new RadixTree();

    dictionary.addWords([
        'кот',
        'котик',
        'коты',
        'который'
    ]);

    assert.equal(dictionary.contains('кот'), true);
    assert.equal(dictionary.contains('котик'), true);
    assert.equal(dictionary.contains('коты'), true);
    assert.equal(dictionary.contains('который'), true);
    assert.equal(dictionary.contains('кото'), false);
});

test('Пустые строки', () => {
    const dictionary = new RadixTree();

    assert.equal(dictionary.addWord(''), false);
    assert.equal(dictionary.addWord('   '), false);
    assert.equal(dictionary.contains(''), false);
    assert.equal(dictionary.size(), 0);
});

test('Некорректный тип данных', () => {
    const dictionary = new RadixTree();

    assert.throws(() => dictionary.addWord(123), TypeError);
    assert.throws(() => dictionary.contains(null), TypeError);
});

test('Нормализация Unicode', () => {
    const dictionary = new RadixTree();

    dictionary.addWord('Ёлка');

    assert.equal(dictionary.contains('ёлка'), true);
});

test('Проверка количества уникальных слов', () => {
    const dictionary = new RadixTree();

    dictionary.addWords([
        'apple',
        'banana',
        'apple',
        'cherry'
    ]);

    assert.equal(dictionary.size(), 3);
});