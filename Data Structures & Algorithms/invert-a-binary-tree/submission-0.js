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
     * @return {TreeNode}
     */
    invertTree(root) {
        return this.inversionR(root)
    }

    inversionR(dummy) {
        if (dummy == null) return null;

        let temp = dummy.left
        dummy.left = dummy.right
        dummy.right = temp

        this.inversionR(dummy.left)
        this.inversionR(dummy.right)

        return dummy
    }
}
