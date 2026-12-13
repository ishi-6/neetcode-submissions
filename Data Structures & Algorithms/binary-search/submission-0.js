class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        const x = this.searchR(0, nums.length-1, nums, target)
        return x
    }

    searchR(l, r, nums, target){
        if (l > r){
            return -1 // empty
        }
        const mid = Math.floor((l + r)/2)
        const midNumber = nums[mid]

        if (target > midNumber) {
            return this.searchR(mid+1, r, nums, target)
        } else if (target < midNumber) {
            return this.searchR(l, mid-1, nums, target)
        } else if (target == midNumber) {
            return mid;
        }

    }
}
