class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums) {
        let res = [];
        nums.sort((a, b) => a - b)

        let i = 0

        while (i < nums.length - 2) {
            let j = i + 1 // lP
            let k = (nums.length - 1) // rP

            while (j < k) {
                let a = nums[i]
                let b = nums[j]
                let c = nums[k]

                let sum = a + b + c

                if (sum > 0) {
                    k--
                } else if (sum < 0) {
                    j++
                } else {
                    res.push([a, b, c])
                    j++ 
                    k--
                    while (j < k && nums[j] == nums[j-1]) { j++ }
                    while (j < k && nums[k] == nums[k+1]) { k-- }
                }
            }
            i++
            while (i < nums.length-2 && nums[i] == nums[i-1]){i++}
        }
        return res
    }
}
