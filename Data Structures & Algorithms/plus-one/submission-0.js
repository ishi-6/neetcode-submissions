class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits) {

        if (digits[digits.length-1] < 9) {
            digits[digits.length-1] += 1 
            return digits
        } else {
            let i = digits.length
            while (digits[(i-1)] && digits[i-1] == 9) {
                digits[i-1] = 0
                i-=1
            }
            if (!digits[i-1]){
                //insert array element here burhuhruhruhrurh
                digits.splice(i, 0, 1)
                return digits
            } else {
                digits[(i-1)] += 1 
                return digits
            }
        }
    }
}
