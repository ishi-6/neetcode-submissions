class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const numbers = new Map();
        // let x = 0;

        // for (const num of nums){
        //     numbers.set(num, x)
        //     x++;
        // }

        for (let i = 0; i < nums.length; i++) {
            const diff = target - nums[i]
            if (numbers.has(diff) && numbers.get(diff) !== i) {
                let arr = [i, numbers.get(diff)]
                return arr
            } else {
                numbers.set(nums[i], i)
            }
        }
    }
}