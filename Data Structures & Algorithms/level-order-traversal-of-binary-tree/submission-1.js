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
        //BFS

        if (!root) return []
        const queue = [root]
        let arr =[]
   
        while (queue.length > 0){
            let size = queue.length
            let level = []
            
            for (let i =0; i < size; i++){
                const node = queue.shift()
                level.push(node.val)

                if (node.left) queue.push(node.left)
                if (node.right) queue.push(node.right)

            }
            arr.push(level)
        }
        return arr


        //DFS

        /*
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
        */
    }
}
