'use strict'

const numStr = prompt('Enter аn integer number from 0 to 7')

const num = +numStr

if (
  isNaN(num) ||
  num === null ||
  !Number.isInteger(num) ||
  numStr === '' ||
  numStr === ' '
) {
  console.log('Error: The value entered is not an integer')
} else {
  switch (num) {
    case 0: {
      console.log('---')
      break
    }

    case 1: {
      console.log('-x-')
      break
    }
    case 2: {
      console.log('-w-')
      break
    }
    case 3:
      {
        console.log('-wx')
        break
      }
      0
    case 4: {
      console.log('r--')
      break
    }
    case 5: {
      console.log('r-x')
      break
    }
    case 6: {
      console.log('rw-')
      break
    }
    case 7: {
      console.log('rwx')
      break
    }
    default:
      console.log(`Error: ${num} is not a number between 0 and 7.`)
  }
}
