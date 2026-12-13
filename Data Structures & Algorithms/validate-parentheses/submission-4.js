class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = [];
        // const pairs = new Map([
        //     ['(', ')'],
        //     ['[', ']'],
        //     ['{', '}']
        // ]);

        // for (const char of s) {
        //     if (pairs.has(char)) {
        //         stack.push(char)
        //     } else {
        //         if (pairs.get(stack[stack.length - 1]) == char) {
        //             stack.pop()
        //         } else {
        //             return false
        //         }
        //     }
        // }

        const pairs = {
            '(': ')',
            '[': ']',
            '{': '}'
        };

        for (const char of s) {
            if (pairs[char]) {
                stack.push(char)
            } else {
                if (pairs[stack[(stack.length) - 1]] == char) {
                    stack.pop()
                } else {
                    return false
                }
            }
        }

        return stack.length === 0
    }
}
