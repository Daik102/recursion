#!/usr/bin/env node

function mergeSort(arr) {
  if (arr.length <= 1) {
    return arr;
  } 
  
  const mid = Math.floor(arr.length / 2);
  const left = arr.slice(0, mid);
  const right = arr.slice(mid);

  console.log('dividing');
  console.log('left:', left);
  console.log('right:', right);

  const sortedLeft = mergeSort(left);
  const sortedRight = mergeSort(right);

  console.log('merging');
  console.log('sorted left:', sortedLeft);
  console.log('sorted right:', sortedRight);

  return merge(sortedLeft, sortedRight);
}

function merge(leftArr, rightArr) {
  let result = [];
  let leftIndex = 0;
  let rightIndex = 0;

  while (leftIndex < leftArr.length && rightIndex < rightArr.length) {
    if (leftArr[leftIndex] < rightArr[rightIndex]) {
      result.push(leftArr[leftIndex]);
      leftIndex++;
      console.log('result:', result);
    } else {
      result.push(rightArr[rightIndex]);
      rightIndex++;
      console.log('result:', result);
    }
  }

  while (leftIndex < leftArr.length) {
    result.push(leftArr[leftIndex]);
    leftIndex++;
    console.log('result:', result);
  }

  while (rightIndex < rightArr.length) {
    result.push(rightArr[rightIndex]);
    rightIndex++;
    console.log('result:', result);
  }
  
  return result;
}

const arr1 = [3, 2, 1, 13, 8, 5, 0, 1];
const arr2 = [105, 79, 100, 110];
const result1 = mergeSort(arr1);
const result2 = mergeSort(arr2);
