class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    longestConsecutive(nums) {
        /*
        return LEN of longest consec seq of elements that can b formed
        consec seq is where each element is <+2 than the prev element
        in a sorted array
        */

        const set = new Set(nums);

        let len = 0
        for (let i = 0; i < nums.length; i++) {
            if (!set.has(nums[i] - 1)) {
                let lentemp =1
                let x = 1
                while (set.has(nums[i] + x)) {
                    x++
                    lentemp++
                }
                len = Math.max(len, lentemp)
            }
        }

        return len
    }
}
