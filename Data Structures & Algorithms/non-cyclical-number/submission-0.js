class Solution {
    nums = new Set();
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n) {
       if (n != 1) {
            const digits = n.toString().split('').map(Number)
            let sum = 0;
            for (const digit of digits) {
                sum += (digit * digit)
            }
            if (this.nums.has(sum)) return false
            this.nums.add(sum)
            return this.isHappy(sum)
        } else {
            return true
        }
    }
}
