class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let alph = new Map(); //store last seen position of alphabet.

        let max = 0; // otuput

        let l = 0   // lp of sliding window

        for (let i = 0; i < s.length; i++) {

            //if char isnt duplicate
            if (!alph.has(s[i])) {
                // update last seen position of letter (current index, i)
                alph.set(s[i], i)
                // Update maximum
            } else {
                // if it has the letter already
                // lp moves only?
                l = Math.max((alph.get(s[i]) + 1), l)
                // update last seen position of letter (current index, i)
                alph.set(s[i], i)
            }
            max = Math.max(max, i-l+1);
        }
        return max
    }
}
