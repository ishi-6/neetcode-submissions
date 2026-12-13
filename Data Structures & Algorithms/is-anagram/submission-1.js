class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {

        if (s.length != t.length) return false

        const sHas = new Map();
        const tHas = new Map();

        this.populateMap(sHas, s);
        this.populateMap(tHas, t);

        if (sHas.size != tHas.size) return false

        // check each char appearing same # of times
        for (const [key, value] of sHas) {
            if (!tHas.has(key) || tHas.get(key) != value) {
                return false
            }
        }
        return true;
    }

    populateMap(m, str) {
        for (const char of str) {
            if (m.has(char)) {
                m.set(char, m.get(char) + 1);
            } else {
                m.set(char, 1);
            }
        }
    }
}
