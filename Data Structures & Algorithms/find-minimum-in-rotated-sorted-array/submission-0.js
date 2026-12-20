class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums) {
        /*
        rotating moves X elements to the front
        if arr rotated a product of nums.length times, its the original
        return the min element of the nums array
        errr
        just do binary search
        sorting is not really useful and would increase retuntim
        */

        let n = nums.length
        let left = 0
        let right = n-1

        while (left<right){
            // check if sorted across the array
            if (nums[left]<nums[right]){
                return nums[left]  
            }
            let mid = Math.floor((right+left)/2)
           // res=nums[mid] // temp

            if (nums[mid] >= nums[left]) { 
                // left half is not greater than mid therefore there was no rotation point here, its in the right half
                left=mid+1
                
            } else{
                // leftmost element is greater than mid, therefore the rotation is in
                // the left half
                right=mid
            }
        }
        return nums[left]
    }
}
