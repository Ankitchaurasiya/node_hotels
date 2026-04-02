import _ from 'lodash';
import os from 'os'
import fs from 'fs'

console.log(os.type());
console.log(os.freemem());
console.log(os.homedir());
// console.log(os.platform());
// console.log(os.hostname());
// console.log(os.networkInterfaces());
// console.log(os.release());
// console.log(os.constants.signals);

// fs.appendFile('hello.txt', 'Hello World' + '\n', (err) =>{
//     if(err) throw err;
//     console.log('File has been created');
// })

//learn lodash
let data = [1,2,3,4,5,6,3,2,3,2,3];
console.log(_.uniq(data));
console.log(_.chunk(data, 3));
/*
console.log(_.shuffle(data)); // randomize the order of the array
console.log(_.reverse(data)); // reverse the order of the array
console.log(_.without(data, 1,2,3,4,5)); // remove the specified values from the array
console.log(_.join(data, '-')); // join the array elements into a string with a specified separator
console.log(_.remove(data, (n) => n % 2 === 0)); // remove all elements that satisfy the condition
console.log(_.compact(data));

// important lodash methods example
console.log(_.isEmpty(data)); // check if the array is empty
console.log(_.isArray(data)); // check if the data is an array
console.log(_.isObject(data)); // check if the data is an object
console.log(_.isString(data)); // check if the data is a string
console.log(_.isNumber(data)); // check if the data is a number
console.log(_.isBoolean(data)); // check if the data is a boolean
console.log(_.isNull(data)); // check if the data is null
console.log(_.isUndefined(data)); // check if the data is undefined
console.log(_.isFunction(data)); // check if the data is a function
console.log(_.isNaN(data)); // check if the data is NaN
console.log(_.isFinite(data)); // check if the data is a finite number
console.log(_.isInteger(data)); // check if the data is an integer
console.log(_.isSafeInteger(data)); // check if the data is a safe integer
console.log(_.isDate(data)); // check if the data is a date
console.log(_.isRegExp(data)); // check if the data is a regular expression
console.log(_.isError(data)); // check if the data is an error
console.log(_.isSymbol(data)); // check if the data is a symbol
console.log(_.isBuffer(data)); // check if the data is a buffer
console.log(_.isTypedArray(data)); // check if the data is a typed array
console.log('This is a notes app');
console.log(_.drop(data, 2)); // drop the first n elements from the array
console.log(_.take(data, 2)); // take the first n elements from the array
console.log(_.fill(data, 0)); // fill the array with a specified value
console.log(_.indexOf(data, 2, 2)); // find the index of the first occurrence of a value in the array
console.log(_.lastIndexOf(data, 2)); // find the index of the last occurrence of a value in the array
console.log(_.sortedIndex(data, 2)); // find the index at which a value should be inserted into a sorted array to maintain its sort order
*/

let age = 25
// const js = {name: 'ankit', age: 25, city: 'delhi'};
// console.log(typeof js);
// const jsString = JSON.stringify(js);
// console.log(typeof jsString);
// console.log(jsString);
// const jsObject = JSON.parse(jsString);
// console.log(typeof jsObject);
// console.log(jsObject);


export {
    age
}