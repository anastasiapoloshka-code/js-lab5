class RadixNode {
    constructor(label = '') {
        this.label = label;
        this.children = null;
        this.isWord = false;
    }

    getChild(key) {
        if (this.children === null) {
            return undefined;
        }

        return this.children.get(key);
    }

    setChild(key, value) {
        if (this.children === null) {
            this.children = new Map();
        }

        this.children.set(key, value);
    }
}

class RadixTree {
    constructor() {
        this.root = new RadixNode();
        this.wordCount = 0;
    }

    normalize(word) {
        if (typeof word !== 'string') {
            throw new TypeError('Ожидается строка');
        }

        return word.trim().toLowerCase().normalize('NFC');
    }

    commonPrefix(a, b) {
        let i = 0;

        while (i < Math.min(a.length, b.length)) {
            if (a[i] !== b[i]) {
                break;
            }
            i++;
        }

        return i;
    }

    addWord(word) {
        word = this.normalize(word);

        if (!word) {
            return false;
        }

        let node = this.root;

        while (word.length > 0) {
            const key = word[0];
            const raw = node.getChild(key);

            if (raw === undefined) {
                node.setChild(key, word);
                this.wordCount++;
                return true;
            }

            const isLeaf = typeof raw === 'string';

            // Важно: создаём именно RadixNode,
            // чтобы у узла были методы getChild и setChild.
            const child = isLeaf
                ? new RadixNode(raw)
                : raw;

            if (isLeaf) {
                child.isWord = true;
            }

            const prefixLength = this.commonPrefix(
                word,
                child.label
            );

            if (prefixLength === child.label.length) {
                word = word.slice(prefixLength);

                if (word.length === 0) {
                    if (child.isWord) {
                        return false;
                    }

                    child.isWord = true;

                    if (isLeaf) {
                        node.setChild(key, child);
                    }

                    this.wordCount++;
                    return true;
                }

                if (isLeaf) {
                    node.setChild(key, child);
                }

                node = child;
                continue;
            }

            const prefix = child.label.slice(0, prefixLength);
            const splitNode = new RadixNode(prefix);

            child.label = child.label.slice(prefixLength);

            splitNode.setChild(child.label[0], child);

            node.setChild(key, splitNode);

            word = word.slice(prefixLength);

            if (word.length === 0) {
                splitNode.isWord = true;
            } else {
                splitNode.setChild(
                    word[0],
                    word
                );
            }

            this.wordCount++;
            return true;
        }

        return false;
    }

    addWords(words) {
        if (!Array.isArray(words)) {
            throw new TypeError('Ожидается массив слов');
        }

        let added = 0;

        for (const word of words) {
            if (this.addWord(word)) {
                added++;
            }
        }

        return added;
    }

    contains(word) {
        word = this.normalize(word);

        if (!word) {
            return false;
        }

        let node = this.root;

        while (word.length > 0) {
            const raw = node.getChild(word[0]);

            if (raw === undefined) {
                return false;
            }

            if (typeof raw === 'string') {
                return raw === word;
            }

            if (!word.startsWith(raw.label)) {
                return false;
            }

            word = word.slice(raw.label.length);

            if (word.length === 0) {
                return raw.isWord;
            }


node = raw;
        }

        return node.isWord;
    }

    size() {
        return this.wordCount;
    }
}

module.exports = RadixTree;