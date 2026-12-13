class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let minB = prices[0];
        let maxP = 0;

        for (let i=0; i<prices.length; i++){
            minB = Math.min(minB, prices[i])
            maxP = Math.max(maxP, prices[i]-minB)
        }

        return maxP
    }
}
