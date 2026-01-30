
// alert( 'Hello, world!' );
// alert('good morning');
// alert(3+
//     2+
//     1
// );

// let a=10;
// a=20;
// console.log(a);

// var b=10;
// var b=20;
// console.log(b);

// const c=10;
// console.log(c);


// let age=21;
// let name="harvir";
// let isStudent= true;
// let result;
// let data=null;
// let biginteger=12345666765n;
// let userid=Symbol("@")
// let user= {
//     age:age,
//     name:name,
//     isStudent:isStudent,
//     result:result,
//     data:data,
//     biginteger:biginteger,
//     id:userid,
// }
// console.log(user);
// console.log("Symbol value:",userid);
// console.log("Type of symbol:",userid);


// let name="Harvir";
// let age= 21;
// let maturity= true;
// let cgpa=9.666;
// let passout=null;
// let caste;
// let income=12344656576735n;
// let sports="football";
// let emailid=Symbol("harvir3432.beai25@chitkara.edu.in");
// let nationality="indian";
// let follower;


// console.log(typeof emailid);
// console.log(typeof name);
// console.log(typeof age);
// console.log(typeof income);
// console.log(typeof sports);
// console.log(typeof nationality);
// console.log(typeof cgpa);
// console.log(typeof maturity);
// console.log(typeof caste);
// console.log(typeof passout);


// console.log("YOUR NAME IS:",name);

// let name=prompt("enter your name: ")
// console.log(name)
// let age =prompt("enter your age:")
// console.log(age)
// let department=prompt("enter your department")
// console.log(department)
// let rollno=prompt("enter your roll no:")
// console.log(rollno)
// let branch=prompt("enter your branch:")
// console.log(branch)



//HOMEOWRKK

// let u_name=Symbol("abc@123");
// let pswd=123456778967584875983458n;

// let name=prompt("enter your name:");
// console.log(name);
// let age=Number(prompt("enter your age:"));
// // age=Number(age);
// console.log(age);
// let dept=prompt("enter your department:");
// console.log(dept);
// let rollno =prompt("enter your roll no:");
// rollno =Number(rollno);
// console.log(typeof rollno);
// let ask=Boolean(prompt("interested in coding??(True/False)"));
// console.log(ask);
// let ask2=Boolean(prompt("Club participant??(True/False):"));
// console.log(ask2);

// let landmarkprompt=prompt("enter your landmark:");
// let landmark=Symbol(landmarkprompt);
// console.log(landmark);
// let pincode;
// let pincode1=null;


//28 jan                               TYPES OF OPERATORS

// let a=BigInt(prompt("enter first number:"));
// let b=BigInt(prompt("enter second number:"));
// console.log("addition is:",a+b);
// console.log("difference is:",a-b);
// console.log("multiplication is:",a*b);
// console.log("division is:",a/b);
// console.log("modulus is:",a%b);
// console.log("a raise to power b is:",a**b);
// console.log("a is equal to b:",a==b);
// console.log("a is greater than b:",a>b);
// console.log("increment:",a++);
// console.log("decrement:",a--);
// console.log("a==b",a==b);
// console.log("a=b",a=b);
// console.log("a!=b",a!=b);
// console.log("a>=b",a>=b);


//                            CONDITIONAL TERNARY OPERATORS

// AGE CALC


// const age=Number("enter your age:")
// const message=(age<18)?"you are not eligible":"you are eligible"
// console.log(message)


// GREATEST OF TWO NUMBERS

// const a=Number(prompt("Enter first number:"));
// const b=Number(prompt("Enter second number:"));
// const message=(a<b)?"b is greater":"a is greater"
// console.log(message);


// SWAPP TWO NUMBERS

// let n1=Number(prompt("enter first number:"))
// let n2=Number(prompt("enter second number:"))
// let temp=n1;
// n1=n2;
// n2=temp;
// console.log(n1,n2);

//                    LOGICAL OPERATORS

// let a=true;
// let b=false;
// let x=10;
// let y=20;


// console.log(a && b);
// console.log(a || b);
// console.log( !a );

// console.log(x>5 && y>15);
// console.log(x>15 || y>15);
// console.log(x == y);


// PROGRAM TO FIND GREATEST OF 5 NUMBERS

// let a=parseInt(prompt("enter first number:"))
// let b=parseInt(prompt("enter second number:"))
// let c=parseInt(prompt("enter third number:"))
// let d=parseInt(prompt("enter fourth number:"))
// let e=parseInt(prompt("enter fifth number:"))

// let greatest = (a>b && a>c && a>d && a>e && a)||
//                (b>a && b>c && b>d && b>e && b)||
//                (c>a && c>b && c>d && c>e && c)||
//                (d>a && d>b && d>c && d>e && d)||
//                e;
// console.log(greatest);



//PROGRAM 3

// let a=Number(prompt("Enter no. of product: "));
// let b=Number(prompt("Enter price of product: "));
// console.log("BILL:", a*b)

//(NULL COASCALING OPERATOR)
// let x=null;
// x??=10;
// console.log(x);

//                              SPREAD OPERATOR

//expands an iterable into individual elements[works as split]

// let text="1234"
// let min=Math.min(...text);
// let max=Math.max(...text);
// console.log(min,max);

//                                                        HW

// QUES 1 PRINT AVERAGE , PERCENTAGE OF 5 SUBJECTS FROM USER SIDE

// let a=Number(prompt("enter marks :"))
// let b=Number(prompt("enter marks :"))
// let c=Number(prompt("enter marks :"))
// let d=Number(prompt("enter marks :"))
// let e=Number(prompt("enter marks :"))

// let avg=(a+b+c+d+e)/5;
// console.log(avg);
// let percent=[(a+b+c+d+e)/500]*100
// console.log(percent);


// QUES 2 PRINT SQ ROOT , CUBE ROOT OF ANY NUMBER FROM USER SIDE

// let x=Number(prompt("enter any number:"))
// let sqrt=x*x;
// console.log(sqrt);
// let cubert=x*x*x;
// console.log(cubert);

// QUES 3 CHECK THE TRIANGLE IS EQUAL , ISOCELES OR RIGHT ANGLE TRIANGLE 

//                                                   USING TERNARY OPERATORS

// let a=parseInt(prompt("enter the angle of triangle"))
// let b=parseInt(prompt("enter the angle of triangle"))
// let c=parseInt(prompt("enter the angle of triangle"))

// let result=
//         (a+b+c!==180 || a<=0 || b<=0 || c<=0)
//         ?"Not a valid triangle"
//         :(a===60 && b===60 && c===60)
//         ?"Equilateral triangle"
//         :(a===90 || b===90 || c===90)
//         ?"Right angle triangle"
//         :(a===b || b===c || a===c)
//         ?"Isosceles triangle"
//         :"Scalene triangle";

// console.log(result)


// //                                                   USING IF ELSE

// let a=parseInt(prompt("enter the angle of triangle"))
// let b=parseInt(prompt("enter the angle of triangle"))
// let c=parseInt(prompt("enter the angle of triangle"))

// if (a+b+c!==180 || a<=0 || b<=0 || c<=0){
//     console.log("Not a valid triangle");
// }
// else{
//     if (a===60 && b===60 && c===60){
//         console.log("Equilateral triangle");
//     }
//     else if (a===b || b===c || a===c){
//         console.log("Isosceles triangle");
//     }
//     else if(a===90 || b===90 || c===90){
//         console.log("Right angle triangle");
//     }
//     else{
//         console.log("Scalene triangle");
//     }
// }


// QUES 4 PRINT THE GREATEST AND SMALLEST OF THREE NUMBERS 

// let n1=Number(prompt("Enter any number:"))
// let n2=Number(prompt("Enter any number:"))
// let n3=Number(prompt("Enter any number:"))

// let largest=(n1>n2 && n1>n3)?"n1 is largest"
//            :(n2>n1 && n2>n3)?"n2 is largest"
//            :"n3 is largest";

// let smallest=(n1<n2 && n1<n3)?"n1 is smallest"
//            :(n2<n1 && n2<n3)?"n2 is smallest"
//            :"n3 is smallest";

// console.log(largest)
// console.log(smallest)


// QUES 5 CALCULATE THE AREA OF RECTANGLE , PERIMETER OF RECTANGLE

// let l=parseInt(prompt("Enter the length of rectangle:"))
// let b=parseInt(prompt("Enter the breadth of rectangle:"))

// let area=l*b;
// console.log(area)
// let perimeter=2*(l+b);
// console.log(perimeter)

// // QUES 6 CHECK THE NO IS POSITIVE OR NEGATIVE

// let x=parseInt(prompt("Enter any number:"))

// let result=(x>0)?"Positive Number"
//            :(x===0)?"Zero"
//            :"Negative Number";
// console.log(result)


// QUES 7 PRINT MULTIPLES OF 3 OR 5 UPTO 10 TO 50


// for (let i=10 ; i<=50 ; i++){
//     (i%3===0 || i%5===0) && console.log(i);
// }


// QUES 8 LEAP YEAR CHECK WHETHER THE YEAR IS LEAP OR NOT

// let year=Number(prompt("Enter the year"))

// let leap=(year%4===0 && year%100!==0) || year%400===0 ?"Leap year"
//          :"Not a Leap year";

// console.log(leap);


// QUES 9 PRINT NUMBERS 10 TO 50 WHICH IS MULTIPLE OF 6

// for (let i=10 ; i<=50 ; i++){
//     (i%6===0) && console.log(i);
// }


// QUES 10 FIND THE SMALLEST NUMBER FROM 5 NUMBERS

// let a=parseInt(prompt("enter first number:"))
// let b=parseInt(prompt("enter second number:"))
// let c=parseInt(prompt("enter third number:"))
// let d=parseInt(prompt("enter fourth number:"))
// let e=parseInt(prompt("enter fifth number:"))

// console.log(a,b,c,d,e)

// let smallest = (a<b && a<c && a<d && a<e && a)||
//                (b<a && b<c && b<d && b<e && b)||
//                (c<a && c<b && c<d && c<e && c)||
//                (d<a && d<b && d<c && d<e && d)||
//                e;
// console.log(smallest);


//                          CONDITIONAL STATEMENTS

//IF ELSE

// let age=20;
// if (age>=20){
//     console.log("your are eligible for voting")
// }
// else{
//     console.log("you are not eligible for voting")
// }

//ELSE IF

// let temp =30;
// if (temp>30){
//     console.log("day is hot")
// }
// else if(temp>=20){
//     console.log("day is warm")
// }
// else{
//     console.log("day is cold")
// }

//SWITCH STATEMENT

// let day=prompt("enter any day:")

// switch(day){
//     case "monday":
//         console.log("monday")
//         break;
//     case "tuesday":
//         console.log("tuesday")
//         break;
//     case "wednesday":
//         console.log("wednesday")
//         break;
//     case "thursday":
//         console.log("thursday")
//         break;
//     case "friday":
//         console.log("friday")
//         break;
//     case "saturday":
//         console.log("saturday")
//         break;
//     case "sunday":
//         console.log("sunday")
//         break;
//     default:
//         console.log("Wrong input")
// }

//  PROGRAM TO CHECK CHARACTER IN UPPERCASE OR LOWERCASE

// let char=prompt("enter a character")

// switch(char){
//     case "A" || "B" || "C" || "D" || "E" || "F" || "G" || "H" || "I" || "J" || "K" || "L" || "M" || "N" || "O" || "P" || "Q" || "R" || "S" || "T" || "U" || "V" || "W" || "X"|| "Y" || "Z":
//         console.log("uppercase")
//         break;
//     case "a" || "b" || "c" || "d" || "e" || "f" || "g" || "h" || "i" || "j" || "k" || "l" || "m" || "n" || "o" || "p" || "q" || "r" || "s" || "t" || "u" || "v" || "w" || "x"|| "y" || "z":
//         console.log("lowercase")
//         break;
//     default:
//         console.log("invalid input")
    
// }

// let char=prompt("enter a character")

// if(char>="A" && char<="Z"){
//     console.log("uppercase")
// }
// else{
//     console.log("lowercase")
// }



//question : age <60 you are not eligible for pension
              // >60 you are eligible for pension

// let age=Number(prompt("Enter your age"))

// if (age>60){
//     console.log("Eligible for pension")
// }
// else if(age<60){
//     console.log("Not eligible for pension")
// }
// else{
//     console.log("wait")
// }
//question : number>90 grade O
            // number >75 grade A
            //number >60 grade B
            // number >45 grade C
            //number<40 grade D

// let number=Number(prompt("Enter your number : "));
// if (number > 90){
//     console.log("Grade O");
// }
// else if (number>75){
//     console.log("Grade A");
// }
// else if (number>60){
//     console.log("Grade B");
// }
// else if (number>45){
//     console.log("Grade C");
// }
// else if (number<40){
//     console.log("Fail");
// }

// LOAN ELIGIBILITY BASED ON AGE AND INCOME 
// IF AGE 30 AND ABOVE && INCOME IS UPTO 6,00,000 "YOU ARE ELIGIBLE FOR 1 LAKH LOAN"
// AGE =40-45 AND INCOME UPTO 12,00,000 "ELIGIBLE FOR 5 LAKH LOAN"
// AGE 45-60 AND INCOME UPTO 24,00,00  "ELIGIBLE FOR 25 LAKH LOAN"
// ELSE YOU ARE NOT ELIGIBLE FOR LOAN

// let age=Number(prompt("enter your age:"))
// let income=Number(prompt("enter your income:"))

// if (age===30 && income<=600000){
//     console.log("YOU ARE ELIGIBLE FOR 1 LAKH LOAN")
// }
// else if (age>=40 && age<=45 && income<=1200000){
//     console.log("YOU ARE ELIGIBLE FOR 5 LAKH LOAN")
// }
// else if (age>=45 && age<=60 && income<=2400000){
//     console.log("YOU ARE ELIGIBLE FOR 25 LAKH LOAN")
// }
// else{
//     console.log("YOU ARE NOT ELIGIBLE FOR LOAN")
// }


// CALCULATOR ENTER 5 NUMBERS FROM USER 
// (+,-,*,/)  MATHS OPERATORS
// USING SWITCH CASE FOR 4 MATH OPERATORS


// let a=Number(prompt("Enter a number"))
// let b=Number(prompt("Enter a number"))
// let c=Number(prompt("Enter a number"))
// let d=Number(prompt("Enter a number"))
// let e=Number(prompt("Enter a number"))

// let op=prompt("enter operator[+,-,*,/]")

// switch (op){
//     case "+":
//         console.log(a+b+c+d+e)
//         break;
//     case "-":
//         console.log(a-b-c-d-e)
//         break;
//     case "*":
//         console.log(a*b*c*d*e)
//         break;
//     case "/":
//         console.log(a/b/c/d/e)
//         break;
//     default:
//         console.log("Invalid operator")

// }

// question : Real roots
//           check if roots are (real and distinct) or (real or equal)


// let a=Number(prompt("Enter a number: "));
// let b=Number(prompt("Enter b number: "));
// let c=Number(prompt("Enter c number: "));

// d=(b**2) - (4*a*c);
// console.log(d)
// if (d>0){
//     console.log("Roots are real and distinct")
// }
// else if(d==0){
//     console.log("Roots are Real and equal");
// }
// else{
//     console.log("Roots are imaginary")
// }

//CHECK LOGIN VALIDATION

// let username=prompt("Enter username:")
// let pswd=prompt("Enter password:")

// if (username==="Abcd" && pswd==="Abc1234"){
//     console.log("Successful")
// }
// else{
//     console.log("Unsuccessful")
// }

//                                          HOMEWORK 29 JAN

// QUES 1 CHECK PASSWORD VALIDATION
//1 LENGTH 8 CHARACTERS
//2 MUST HV A NUMBER
//3 MUST CONTAIN ATLEAST ONE UPPERCASE CHAR

let pswd=prompt("enter password")

if(pswd.length<8){
    console.log("Password should be atleast 8 characters long")
}
else if(!/[0-9]/.test(pswd)){
    console.log("Password must have a number")
}
else if(!/[A-Z]/.test(pswd)){
    console.log("Password must contain atleast one uppercase character")
}
else{
    console.log("Password is valid")
}

// QUES 2 EMAIL VALIDATION
//1 MUST HV @DOMAIN NAME
//2 MUST HV .COM

let email=prompt("enter email:")

if (email.includes("@") && email.endsWith(".com")){
    console.log("Email is valid");
}
else{
    console.log("Email is invalid");
}


// QUES 3 CHECK USER ATTEMPT USING SWITCH 
//1 GIVE THREE ATTEMPTS ONLY OTHERWISE UNSUCCESSFUL

//                                                                 1 method

let attemptt=2;
                                                               
switch(attemptt){
    case 1:
        console.log("Try again!!")
        break;
    case 2:
        console.log("Be careful!!")
        break;
    case 3:
        console.log("Last chance!!");
    default:
        console.log("UNSUCCESSFUL, No attempts left");
}

//                                                                 2 method

let correctPassword = "Admin123";
let userPassword = prompt("Enter password:");  
let attempt = 2;             

switch (attempt) {
    case 1:
    case 2:
        if (userPassword === correctPassword) {
            console.log("Login Successful ✅");
            alert("Correct Password");
        } else {
            console.log("Wrong Password ❌ Try again");
            userPassword=prompt("Enter again:");
        }
       

    case 3:
        if (userPassword === correctPassword) {
            console.log("Login Successful ✅");
            alert("Correct password");
        } else {
            console.log("Last Attempt Failed ❌ Account Locked");
            alert("Too many attempts,ACCOUNT LOCKED");
        }
        break;

    default:
        console.log("UNSUCCESSFUL ❌ No attempts left");
}


// QUES 4 USERNAME VALIDATION
// 1 CONTAIN 10 DIGIT LENGTH
// 2 2 NUMBERS
// 3 1 UPPERCASE

let username=prompt("enter your username:")
// For number
let digitcount=0;

for (let i = 0; i < username.length; i++){
    if (username[i]>=0 && username[i]<=9){
    digitcount++;
}
}
// For length
if (username.length<10){
    console.log("Username should be atleast 10 characters long");
}
else if(digitcount<2){
    console.log("Username must contain atleast 2 numbers");
}
// For uppercase
else if(!/[A-Z]/.test(username)){
    console.log("Username must contain atleast one uppercase characters");
}
else{
    console.log("Username is valid");
}

 
// QUES 5 : AVERAGE OF 5 MARKS(USER INPUT)
// number>90 grade O
// number >75 grade A
// number >60 grade B
// number >45 grade C
//number<40 PASS
//number<35 Fail
//CGPA


 let a=Number(prompt("Enter MARKS"))
 let b=Number(prompt("Enter MARKS"))
 let c=Number(prompt("Enter MARKS"))
 let d=Number(prompt("Enter MARKS"))
 let e=Number(prompt("Enter MARKS"))


let total=a+b+c+d+e;
let avg=total/5;

if (avg>90){
    console.log("Grade:O")
}
else if (avg>75){
    console.log("Grade:A")
}
else if (avg>60){
    console.log("Grade:B")
}
else if (avg>45){
    console.log("Grade:C")
}
else if (avg<40){
    console.log("PASS")
}
else if (avg<35){
    console.log("FAIL")
}

let cgpa=avg*9.5;
console.log(cgpa)












































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































































