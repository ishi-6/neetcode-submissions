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
     * @param {TreeNode} p
     * @param {TreeNode} q
     * @return {TreeNode}
     */
    lowestCommonAncestor(root, p, q) {
        // if current > p && current > q --> go left
        // if current < p && current < q --> go right
        // else this is the LPA


        /*
                let current = root
                while (current) {
                    if (current.val > p.val && current.val > q.val) {
                        current = current.left
                    } else if (current.val < p.val && current.val < q.val) {
                        current = current.right
                    } else {
                        return current
                    }
                }
                */


        if (root.val > p.val && root.val > q.val) {
            return this.lowestCommonAncestor(root.left, p, q)
        } else if (root.val < p.val && root.val < q.val) {
            return this.lowestCommonAncestor(root.right, p, q)
        } else {
            return root
        }

    }
}
