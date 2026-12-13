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
     * @return {ListNode}
     */
    reverseList(head) {
        let prev = null;
        let current = head;
        while (current != null) {
            let next = current.next // SAVE where we're going
            current.next = prev; // REVERSE the arrow
            prev = current // MOVE prev FORWARD
            current = next  // MOVE current FORWARD
        }

        return prev;
    }
}
