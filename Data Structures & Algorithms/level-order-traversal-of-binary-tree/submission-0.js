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
     * @return {number[][]}
     */
    levelOrder(root) {
        let c=0
        let arr = []

        const recur = (root, c) => {
            if (!root) return null
            if (c == arr.length){
                arr.push([])
            }
            arr[c].push(root.val)

            recur(root.left, c+1)
            recur(root.right, c+1)
        }

        recur(root, c)
        return arr

    }
}
