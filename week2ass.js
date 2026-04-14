let char = prompt('input a character')
console.log(char.length);

//Check if input is a single character
if (char.length == 1){
    console.log('1');
}else{
    console.log('enter only one character');
}

//Check if it's a vowel(aeiou)
if ("aeiou".includes(char)){
    console.log("it's a vowel");
}else{
    console.log("it's not a vowel");
}

//Check if it's a consonant(letter but not vowel)
if(char >= "a" && char <= "z"){
    console.log("it's a consonant");
}else{
    console.log("it's not a consonant");
}

//check if it's a digit(0-9)
if(char >= "0" && char <= "9"){
    console.log("it's a digit");
}else{
    console.log("it's not a digit");
}

//Check if it's a special character
if (!(char >= "0" && char <= "9") && 
    !("aeiou".includes(char)) && 
    !(char >= "a" && char <= "z")){
console.log("it's a special character");
    }else{
        console.log("it's not special character");
    }