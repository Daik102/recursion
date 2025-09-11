#!/usr/bin/env node

function fibs(n) {
  let array = [];
  let indexZero = 0;
  let indexOne = 1;

  for (i = 0; i < n; i++) {
    if (i < 2) {
      array.push(i);
    } else {
      const sum = indexZero + indexOne;
      array.push(sum);
      indexZero = indexOne;
      indexOne = sum;
    }
  }

  return array;
}

const result1 = fibs(8);
console.log(result1);

function fibsRec(n) {
  if (n < 2) {
    return n;
  } else {
    return fibsRec(n - 1) + fibsRec(n - 2);
  }
}

function getArray(n) {
  let array = [];

  for(i = 0; i < n; i++) {
    array.push(fibsRec(i));
  }
  
  return array;
}

const result2 = getArray(8);
console.log(result2);
