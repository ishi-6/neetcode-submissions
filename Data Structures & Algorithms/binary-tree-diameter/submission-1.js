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
     * @return {number}
     */
    diameterOfBinaryTree(root) {
        this.max = 0
        this.recur(root)
        return this.max
    }

    recur(node){
        if (!node) return 0

        const lH = this.recur(node.left)
        const rH = this.recur(node.right)

        this.max = Math.max(this.max, lH + rH)
        
        return 1 + Math.max(lH, rH)
    }
}
