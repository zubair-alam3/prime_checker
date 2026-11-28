# Prime Number Checker
This NodeJS module is used to check whether a number is prime or not.

## Usage
```js
const prime = require('./index');
console.log(prime.isPrime(5)); // true
console.log(prime.isPrime(1)); // false
console.log(prime.isPrime(0)); // false
console.log(prime.isPrime(-3)); // false
```