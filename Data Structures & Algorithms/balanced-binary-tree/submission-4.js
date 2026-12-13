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
        if (!root) return true
        return (this.check(root))
    }

    check(node){
        if (!node) return true

        let lH = this.getHeight(node.left)

        let rH = this.getHeight(node.right)

        if (Math.abs(rH - lH) > 1) return false
        if (!this.check(node.left)) return false
        if (!this.check(node.right)) return false
        
        return true

    }

    getHeight(node) {
        if (!node) return 0

        return 1 + Math.max(
            this.getHeight(node.left),
            this.getHeight(node.right)
        )
    }
}

