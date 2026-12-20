class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let left = 0
        let right = nums.length - 1

        while (left <= right) {
            let mid = Math.floor((left + right) / 2)
            let midNum = nums[mid]

            if (midNum == target) { // found
                return mid
            }

            // ok now we have to find the rotation point
            if (nums[left] <= midNum) {
                // some of the left part is sorted
                if (target >= nums[left] && target < midNum) {
                    right = mid - 1
                } else {
                    // target < nums[left] therefore not in there
                    // target is > midNum therefre not in there
                    left = mid + 1
                }

            } else { //nums[left] > midnum
            // then some of the right part should contain the sorted
                if (target <= nums[right] && target > midNum) {
                    left = mid +1
                } else {
                    // WHEN WOULD WE GET HERE???????
                    right = mid-1
                }
            }
        }
        return -1
    }
}
