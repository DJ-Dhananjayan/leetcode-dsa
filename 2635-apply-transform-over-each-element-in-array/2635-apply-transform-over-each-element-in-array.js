/**
 * @param {number[]} arr
 * @param {Function} fn
 * @return {number[]}
 */
var map = function(arr, fn) {
    var val=[]
    for (let i=0;i<arr.length;i++){
        val.push(fn(arr[i],i))
    }
    return val
};