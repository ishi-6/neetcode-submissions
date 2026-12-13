class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        return this.searchR(0, nums.length-1, nums, target)
    }

    searchR(l, r, nums, target){
        if (l > r) return -1 

        const mid = Math.floor((l + r)/2)
        const midNumber = nums[mid]

        if (target == midNumber) return mid;

        return (target > midNumber)
        ? this.searchR(mid+1, r, nums, target)
        : this.searchR(l, mid-1, nums, target)
    }
}
