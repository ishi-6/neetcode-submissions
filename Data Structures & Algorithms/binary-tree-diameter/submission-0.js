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

        this.max = Math.max(this.max, 
        (this.calcHeight(node.left) + this.calcHeight(node.right)))
        
        this.recur(node.left)
        this.recur(node.right)
    }

    calcHeight(node){
        if (!node) return 0

        return 1+ Math.max(
            this.calcHeight(node.left),
            this.calcHeight(node.right)
        )
    }
}
