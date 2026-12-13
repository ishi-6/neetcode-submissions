class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        this.heap = new MaxPriorityQueue()
        for (const stone of stones){
            this.heap.enqueue(stone)
        }

        while (this.heap.size()>1){
            let x = this.heap.dequeue();
            let y = this.heap.dequeue()
            if (x != y) this.heap.enqueue(Math.abs(x-y))
        }

        return this.heap.size() === 1? this.heap.front() : 0
    }
}
