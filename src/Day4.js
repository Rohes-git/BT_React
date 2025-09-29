

let a=5;
console.log("day",a);
switch(a){
    case 1:
        console.log("Monday");
        break;
    case 2:
        console.log("Tuesday");
        break;
    case 3:
        console.log("Wednesday");
        break;
    case 4:
        console.log("Thursday");
        break;
    case 5:
        console.log("Friday");
        break;
    case 6:
        console.log("Saturday");
        break;
    case 7:
        console.log("Sunday");
        break;
    default:
        console.log("Invalid input");
    
    }
    
    // declare 2 variables and use arithmethic to add two variables
    // and use the if else to check whether it is greater than 50
    // if greater declare the fourth variable between 1 to 7
    
    
    function Switched(){
        let a =45,b=55;
        let c=a+b;
        if(c>50){
            let ans=Number(prompt("Enter a Number:"));
            switch(ans){
                case 1:
                    console.log("Monday");
                    break;
                case 2:
                    console.log("Tuesday");
                    break;
                case 3:
                    console.log("Wednesday");
                    break;
                case 4:
                    console.log("Thursday");
                    break;
                case 5:
                    console.log("Friday");
                    break;
                case 6:
                    console.log("Saturday");
                    break;
                case 7:
                    console.log("Sunday");
                    break;
                default:
                    console.log("Invalid input");
            }
                
        } 
}

function greet(na,callback){
    console.log("Hello "+na);
    callback();
}

function sayBye(){
    console.log("GoodBye!");
}

greet("Rohes",sayBye);


export default Switched;