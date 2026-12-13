class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        this.freq = new Map()
        for (const num of nums) {
            if (!this.freq.has(num)) {
                this.freq.set(num, 1);
            } else {
                this.freq.set(num, (this.freq.get(num)+1))
            }
        }

        this.heap = new MinPriorityQueue((item) => item[1])
        for (const [key, value] of this.freq) {
            this.heap.enqueue([key, value])

            if (this.heap.size() > k) {
                this.heap.dequeue()
            }
        }

        const result = [];
        while (this.heap.size() > 0) {
            const [key, value] = this.heap.dequeue()
            result.push(key)
        }
        return result;
    }
}
