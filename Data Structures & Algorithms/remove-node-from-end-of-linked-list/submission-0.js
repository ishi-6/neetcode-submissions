/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head, n) {
        // find len n wirh one pass o(n)
        // then remove len - n from the front head

        let len = 0
        let temp = head
        while (temp) {
            len++
            temp = temp.next
        }

        // now we remove a node at position len-n
        let pos = len - n
        // get there
        if (pos == 0) {
            return head.next
        } else {
            let c = 0;
            let prev = null
            temp = head
            while (c < pos) {
                c++
                prev = temp
                temp = temp.next
            }
            // remove node
            prev.next = temp.next
        }

        // return
        return head
    }

}
