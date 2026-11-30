function analyzeMemory(dictionary, words) {
    const uniqueWords = new Set();

    for (const word of words) {
        const normalized = dictionary.normalize(word);

        if (normalized.length > 0) {
            uniqueWords.add(normalized);
        }
    }

    let originalChars = 0;

    for (const word of uniqueWords) {
        originalChars += word.length;
    }

    let radixNodes = 1;
    let radixChars = 0;
    let radixEdges = 0;

    const stack = [dictionary.root];

    while (stack.length > 0) {
        const node = stack.pop();

        radixChars += node.label.length;

        if (node.children !== null) {
            radixEdges += node.children.size;

            for (const child of node.children.values()) {
                radixNodes++;

                if (typeof child === 'string') {
                    radixChars += child.length;
                } else {
                    stack.push(child);
                }
            }
        }
    }

    const trieNodes = radixChars + 1;
    const savedChars = originalChars - radixChars;

    const compression = originalChars > 0
        ? savedChars / originalChars * 100
        : 0;

    return {
        wordCount: uniqueWords.size,
        originalChars,
        trieNodes,
        radixNodes,
        radixEdges,
        radixChars,
        savedChars,
        compression: compression.toFixed(2)
    };
}

module.exports = analyzeMemory;