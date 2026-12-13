/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {boolean}
     */
    isBalanced(root) {
        this.balanced = true;
        this.check(root)
        return this.balanced
    }

    check(node){
        if (!node) return true

        const lH = this.check(node.left)
        const rH = this.check(node.right)

        if (Math.abs(rH - lH) > 1) {
            this.balanced=false
            return false
        }
        return 1 + Math.max(lH, rH)

    }
}

