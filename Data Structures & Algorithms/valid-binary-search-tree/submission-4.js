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
    isValidBST(root) {
        let res = true
        const recur = (root, gt=null, lt=null) => {
            if (!root) return true
            if (root.val <= gt?.val|| root.val >= lt?.val) return false

            return recur(root.left, gt, root) && recur(root.right, root, lt)
        }
        res = recur(root)
        return res
    }
}
