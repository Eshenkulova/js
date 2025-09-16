// -1-
// function getRange(from, to, step = 1) {
//     var result = [];

//     if (from <= to) {
//         for (var i = from; i <= to; i += step) {
//             result.push(i);
//         }
//     } else {
//         for (var i = from; i >= to; i -= step) {
//             result.push(i);
//         }
//     }

//     return result;
// }

// console.log(getRange(1, 10));        
// console.log(getRange(10, 30, 5));    
// console.log(getRange(10, 0, 2));

// -2-
// function myReverse(str) {
//     var reversed = "";
//     for (var i = str.length - 1; i >= 0; i--) {
//         reversed += str[i];
//     }
//     return reversed;
// }

// console.log(myReverse("123456789")); 

// -3-
function maskCard(cardNumber, maskChar = 'X') {
    var result = "";
    var length = cardNumber.length;

    for (var i = 0; i < length; i++) {
        if (i < 6 || i >= length - 4) {

            result += cardNumber[i];
        } else {
          
            result += maskChar;
        }
    }

    return result;
}

console.log(maskCard("4169585356391853")); 
console.log(maskCard("4169585356391853", "*"));  
