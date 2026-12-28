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
     * @return {void}
     */
    reorderList(head) {
        let arr = []
        let i = 0
        let tempHead = head
        while (tempHead != null) {
            arr.push(tempHead)
            tempHead = tempHead.next
            i++
        }

        let temp = new ListNode()
        for (let j = arr.length - 1; j > Math.floor(arr.length / 2); j--) {
            temp = head.next
            head.next = arr[j]
            head.next.next = temp
            head = head.next.next
        }
        arr[Math.floor(arr.length/2)].next = null
    }
}
