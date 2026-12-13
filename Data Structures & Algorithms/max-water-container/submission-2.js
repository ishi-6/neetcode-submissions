class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {

        let max = 0
        let j = 0 // lp
        let k = heights.length - 1 //rp

        while (j < k) {
            let area = (k-j) * Math.min(heights[k], heights[j])
            if (heights[j] < heights[k]) {
                j++
            } else {
                k--
            }
            max = Math.max(area, max)
        }
        return max

    }
}
