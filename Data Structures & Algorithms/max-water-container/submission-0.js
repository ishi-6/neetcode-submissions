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
            let area = this.getArea(j, k, heights)
            if (heights[j] < heights[k]) {
                j++
            } else {
                k--
            }
            max = Math.max(area, max)
        }
        return max

    }

    getArea(j, k, heights) {
        let width = k - j
        let height = Math.min(heights[k], heights[j])
        let area = width * height
        return area
    }
}
