const addToFrontOrBack = (arr, value, isFront) => {
  if (isFront === true) {
    arr.unshift(value);
  }
  else {
    arr.push(value);
  }
};

const reverseString = (str) => {
  // split the string, reverse the output of that, (save into variables), then join the output of that 
  const strings = str.split("");

  const reversed = strings.reverse();

  return reversed.join("");

};

const newArrayFullOf = (value, numOfValue) => {
  arr = new Array(numOfValue);
  return arr.fill(value);
};

const insertIntoMiddle = (arr, value) => {
  // Function should find the middle index of array, insert value there
  // How would one go about finding the middle of an array?
  // const middle = arr[Math.round((arr.length - 1) / 2)];
  const middle = Math.floor(arr.length / 2);
  // Now how would I plug value into the middle?
  arr.splice(middle, 0, value);
};

const deleteFromMiddle = (arr) => {
  // So almost the same as insertFromMiddle
  const middle = Math.floor(arr.length / 2);

  arr.splice(middle, 1);
};

const isRightIndex = (arr, value, index) => {
  // Returns a boolean true if the value (prim data type) 
  // is at the index (number) in the arr (array), false otherwise
  // INCLUDING false for values not even in the array
  if (value === arr[index]) {
    return true
  } else
    return false
};

const roundAllNumsDown = (arr) => {
  // Takes an array of numbers "arr"
  // Returns new array full of "arr" numbers rounded down
  // OG "arr" should NOT be modified
  const newArray = arr.map(number => Math.floor(number))

  return newArray
};

const getAllYCoordinates = (arrOfCords) => {
  // Function takes array of coord pairs 'arrOfCords'
  // Returns a new array full of y coords (x, y)
  newArray = arrOfCords.map(coords => coords[1]);

  return newArray
};

module.exports = {
  addToFrontOrBack,
  reverseString,
  newArrayFullOf,
  insertIntoMiddle,
  deleteFromMiddle,
  isRightIndex,
  roundAllNumsDown,
  getAllYCoordinates,
};
