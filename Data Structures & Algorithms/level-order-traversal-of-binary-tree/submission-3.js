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
        let arr = []
        const recur = (level) => {
            if (!level.length) return null
            
            const val = []
            const next = []

            for (const node of level) {
                val.push(node.val)
                if (node.left) next.push(node.left)
                if (node.right) next.push(node.right)
            }
            arr.push(val)
            recur(next)
        }

        recur(root ? [root] : []) 
        return arr

        /*
        //BFS no recur
        if (!root) return []
        
        const queue = [root] // add root to FIFO, queue
        let arr =[]
   
        while (queue.length > 0){

            let size = queue.length // nodes of level of tree, defined before for loop cuz it changes
            let level = []
            
            for (let i =0; i < size; i++){
                const node = queue.shift() //remove root
                level.push(node.val)

                // add nodes on this level to tree
                if (node.left) queue.push(node.left) 
                if (node.right) queue.push(node.right) 

            }
            arr.push(level)
        }
        return arr
*/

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
