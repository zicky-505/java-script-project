function reverseString (str){
    return str.split("").reverse().join("");
}
console.log(reverseString("Ezekiel"));

function countLength (str){
    return str.length;
}
countLength("Ezekiel");


const array = [ 23, 56, 49,25];
function  minMax(arr){
    let me =  Math.min(...arr)
    
    let you = Math.max(...arr)
    return [me , you];
}
console.log(minMax(array))
function sumElem (arr){
    let sum = 0;
    for( let name of arr){
        sum += name
    }
    return sum
}
sumElem(array)

 
    const any = array.filter(function(sum){
        return sum % 2 === 1;
    })
console.log(any)


function factorial (str){
    let p = 1
    for (let i = 1 ; i <= str ; i++ ){
        p *= i;
    }
    return p
}

factorial(5)

function checkFunction (num){
  if (num % 2 === 0){
      console.log(`Prime Number`)
  }else{
       console.log(` not a Prime Number`)
  }
}
checkFunction(2025);

function fibonacci(n) {
  let sequence = [0, 1]; // starting values

  for (let i = 2; i < n; i++) {
    sequence[i] = sequence[i - 1] + sequence[i - 2];
  }

  return sequence;
}

console.log(fibonacci(10)); 
// [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]
