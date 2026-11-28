function isPrime(num){
    let boolPrime = true;
    if (num > 1){
        for (let i = 2; i <= num/2; i++){
            if (num % i == 0){
                boolPrime = false;
                break;
            }
        }
    }
    else {
        boolPrime = false;
    }
    return boolPrime;
}

module.exports = {
    isPrime
};