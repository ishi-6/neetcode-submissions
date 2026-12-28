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
        // save the list into an array FIRST cuz FUCK you
        let arr = []
        let i = 0
        let tempHead = head
        while (tempHead != null) {
            arr.push(tempHead)
            tempHead = tempHead.next
            i++
        }

// 1 2 3 4
// 1
// TEMP = 2,3,4
// 1.next = 4
// head.next.next = 2, 3, 4
// 1, 4, 2, 3, 4
// need to make the last node, either head [if odd] or head.next [if even].next = null
        let temp = new ListNode()
        for (let j = arr.length - 1; j > Math.floor(arr.length / 2); j--) {
            temp = head.next
            head.next = arr[j]
            head.next.next = temp
            head = head.next.next
        }
        if (arr.length %2 == 0){
            head.next.next = null
        } else {
            head.next= null
        }
    }
}
