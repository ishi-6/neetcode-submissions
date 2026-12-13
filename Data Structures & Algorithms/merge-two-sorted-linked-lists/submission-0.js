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
     * @param {ListNode} list1
     * @param {ListNode} list2
     * @return {ListNode}
     */
    mergeTwoLists(list1, list2) {
        let dum = new ListNode(0)
        let start = dum

    while (list1 && list2) {
        if (list1.val > list2.val){
            dum.next = list2
            list2 = list2.next
        } else {
            dum.next = list1
            list1 = list1.next
        }
        dum = dum.next
    }

    if (list1) {
        dum.next = list1
    } else {
        dum.next = list2
    }

    return start.next
    }
}
