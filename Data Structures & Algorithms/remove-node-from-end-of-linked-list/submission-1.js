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
        // one pass sol, with slow/fast pointers -----
        // fast will be N ahead of slow

        let slow = head
        let fast = head

        for (let i = 0; i<n; i++) {
            fast = fast.next
        }

        if (!fast) { // remove the head
            return head.next
        }

        while (fast.next) {
            slow=slow.next
            fast=fast.next
        }
        // now fast is at the end, slow is N-n-1 from the end, so we need to remove slow.next
        slow.next = slow.next.next

        return head


        // two pass sol -------
        /* 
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
        */
    }

}
