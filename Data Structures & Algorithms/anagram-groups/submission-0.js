class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        /**
         * str that contains exact same chars as another string, 
         * so a map that's key value is [a, 1], [b, 1].. and 
         * increment each value based on frequency.
         * then 
         */

        this.ana = new Map()
        
        for (const str of strs){
            const a = new Array(26).fill(0)

            for (const char of str) {
                const index = char.charCodeAt(0) - 97
                a[index]++;
            }

            const key = a.join('.');

            if (!this.ana.has(key)){
                this.ana.set(key, [])
            }
            this.ana.get(key).push(str)
        }

        return Array.from(this.ana.values())
    }
}
