// 100 Characters
// Welcome to the 100th Daily Coding Challenge!

// Given a string, repeat its characters until the result is exactly 100 characters long. If your repetitions go over 100 characters, trim the extra so it's exactly 100.

// function oneHundred(chars) {
// put chars into an array
// let array = chars.split("")
// while chars.length <= 100
// while (array.length <= 100) {
// create a counter for the char length
// let counter = 0;
// counter = counter + 1
// break chars into individual
//
// array.push(array[counter])
// }
// console.log(array.join(""))
//  return chars;
//}
// function oneHundred(chars) {
// put chars into an array
// let array = chars.split("")
// while chars.length <= 100
// while (array.length <= 100) {
// create a counter for the char length
// let counter = 0;
// counter = counter + 1
// break chars into individual
//
// array.push(array[counter])
// }
// console.log(array.join(""))
//  return chars;
//}

// function oneHundred(chars) {
// define a counter
// let counter = 100;
// let string = ""
// while counter is > 0
// while ( counter > 0) {
//  counter = counter - chars.length
// string.concat(chars)
//  }
// console.log(counter)
//for (i = 1; i <= 100; i + chars.length) {
//  chars.concat(chars)
// console.log(chars)
//  }
// if (!chars.length > 100) {
//  chars + "1"
// }
// return chars
// }

function oneHundred(chars) {
  console.log(chars.length);
  while (chars.length < 100) {
    chars = chars + chars;
  }
  console.log(chars.length);
  console.log(chars);
  const array = chars.split('', 100).join('');
  console.log(array);
  return array;
}
