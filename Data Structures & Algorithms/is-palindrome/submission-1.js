class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        s = s.toLowerCase().replace(/[^a-zA-Z0-9]/g,"")
        let rP = (s.length)-1

        for (let lP = 0; lP < rP; lP++) {
            if (s[lP] != s[rP]){
                return false;
            } 
            rP-=1;
        }
        return true;
    }
}
