class Solution {
    /**
     * @param {number[]} stones
     * @return {number}
     */
    lastStoneWeight(stones) {
        // arr of integers mstones
        // stones[i] reps the weight of the ith stone
        this.heap = new MaxPriorityQueue()
        for (const stone of stones){
            this.heap.enqueue(stone)
        }

        while (this.heap.size()>1){
            let x = this.heap.dequeue();
            let y = this.heap.dequeue()
            this.helper(x, y)
        }

        if (this.heap.size()!=0) return this.heap.front()
        else return 0
        
    }

    helper(x, y){
        if (x<y) {
            this.heap.enqueue((y-x))
        } else if (y<x){
            this.heap.enqueue((x-y))
        }
    }
}
