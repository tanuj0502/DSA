

// let array = [10, 20, 30, 40, 50]
// let i = array.length - 1
// let str = ""
// while (i >= 0) {
//     str += array[i] + " "

//     i--
// }
// //    console.log(array[i])
// console.log(str)
// // console.log(i)

//2
// arr = [1,4,3,2,6,5]
// let temp = []

// for(let i = arr.length-1;i>=0;i--){
//     temp.push(arr[i])
// }
// console.log(temp)

// arr = [12, 35, 1, 10, 34]
// let i = arr.length - 2
// arr.sort((a, b) => a - b)
// console.log(arr[i])

// let arr = [1, 2, 3, 4, 5, 6, 7, 8];
// let k = 3;


// function reverseInGroups(arr, k) {
    
//     let n = arr.length; 

//     for (let i = 0; i < n; i += k) {
//         let left = i;

//         let right = Math.min(i + k - 1, n - 1);
        
//         while (left < right) {
            
//             [arr[left], arr[right]] = [arr[right], arr[left]];
//             left += 1;
//             right -= 1;
//         }
//     }
//     return arr;
// }

// let arr1 = reverseInGroups(arr, k);
// console.log(arr1.join(" "));

console.log(typeof NaN);
typeof NaN; // "number"



