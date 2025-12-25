function reversingString(str) {
    let newString = "";

   for (let i = str.length - 1; i >= 0; i--) {

        newString += str[i];

    }

    return newString;
	
} 


function countCharacters(str) {
    let numberOfCharacter = 0; 

   for (let i = 0 ; i < str.length ; i ++ ) {

       numberOfCharacter += 1

    }

    return numberOfCharacter;
	
} 


function capitalizeWords(str) {
    let newString = ""; 

   for (let i = 0 ; i < str.length ; i ++ ) {

        if (i === 0 || str[i-1] === " ") {

            newString += str[i].toUpperCase(); 
            
           
        } else {

            newString += str[i];
        }

    }   

    return newString;
	
} 


function findMinimumAndMaximum(arr) {

let minimumValue = arr[0] ;

let maximumValue = arr[0] ; 

	for (let i = 1 ; i < arr.length ; i++ ) {			 

		if (arr[i] < minimumValue) {
			
			minimumValue = arr[i] ;
			}


		if (arr[i] > maximumValue) {

			maximumValue = arr[i];
		}

    }
        return {minimumValue , maximumValue};



    }


    function sumOfArray (arr) {

        let sum = 0; 

        for (let i = 0 ; i < arr.length ; i++) {

            sum += arr[i];
        }

        return sum;

    }

    function evenNumbers (arr) {
        let arrayOfEvenNumbers = [];

        for (let i = 0 ; i < arr.length ; i++) {

            if (arr[i] % 2 === 0) {

                arrayOfEvenNumbers.push(arr[i]);
            }
        }

        return arrayOfEvenNumbers;

    }


    function factorialNumber(number) {

        let result = 1; 
        
        for (let i = number ; i >= 1 ; i--) {

            result *= i
        }
        
        return result;

    }

    function primeNumberCheck(number) {

        if (number <= 1 ) {

            return false;
        }

        for (i = 2 ; i < number ; i++ ) {

           if (number % i === 0 ) {

               return false
  
            }

           
        }
          
        return true 
         
    }


    function fibonacci(number) {

        let array = [0 , 1] 

        for (let i = 2 ; i < number ; i++ ) {

            let addition = array[i-1] + array[i-2];

            array.push(addition);
        }

        return array;

    }