class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length !== t.length) {return false}
        let sobj = {}
        let tobj = {}
        for (let i=0;i<s.length;i++) {
            let results = s[i]
            let result = t[i]
            sobj[results] = (sobj[results] || 0) + 1
            tobj[result] = (tobj[result] || 0) + 1

        }
        console.log(sobj, tobj)
        for (let key in sobj) {
            if (sobj[key] !== tobj[key]){return false}
        }
        return true
    }
}
