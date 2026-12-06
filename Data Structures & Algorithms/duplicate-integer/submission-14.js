class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let obj = {};
        for (let i=0;i<nums.length;i++) {
            let results= nums[i]
            if (obj[results]) {obj[results] += 1}
            else {obj[results] = 1}
        }
        console.log(obj)
        for (let key in obj) {
            if (obj[key] > 1) {return true}
        }
        return false
    }
}
