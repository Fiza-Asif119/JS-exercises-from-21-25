// var prompt1 = prompt('enter your first name');
// var prompt2 = prompt('enter your last name');

// var fullName = prompt1 +""+ prompt2;
// alert(fullName);

// var favMobModel = prompt('enter your fav mobile model');
// document.write("your favorite mobile model is: " + favMobModel.length);

// var country = "pakistan";
// document.write("string is pakistan"+"<br>"+"index of 'n' is "+country.indexOf("n"));

// var word = "hello world!";
// document.write("string is hello world"+"<br>"+"last index of 'l' is "+word.lastIndexOf("l"));

// var char = "pakistani";
// document.write("string is pakistani"+"<br>"+"character at index 3 is "+char.charAt("3"));

// var prompt1 = prompt('enter your first name');
// var prompt2 = prompt('enter your last name');

// var fullName = prompt1.concat(prompt2);
// alert(fullName);

// var word = "hyderabad";
// document.write("city is hyderabad"+"<br>"+"after replacement: "+ word.replace("hyder","islam"));

// var msg = "ali annd sami are bff. they play cricket and football together";
// document.write("msg is "+msg+"<br>"+"after replacement: "+ msg.replace("and","&"));

// var string = "472";
// var num = Number(string);
// document.write("value is '472' and it is a string"+"<br>"+"after replacement: it became a number "+ num);

// var input = prompt('enter your name');
// document.write("user input: "+input+"<br>"+"upper case: "+ input.toUpperCase());

// var input = prompt('enter ypur name');
// document.write("user input: "+input+"<br>"+"title case: "+ input.replace().charAt(0).toUpperCase()+input.slice(1));

// var num = 35.36;
// var str = num.toString();
// var replace = str.replace(".","");
// document.write(replace);


// var input = "fiza@";
// if(input.includes("@",".",",","!")){
//     prompt('enter a valid username')
// }
// else{
//     alert('it is good!')
// }


// var bakery = ["cake","cookie","biscuit"];
// var input = prompt('enter any bakery item!');
// var item = bakery.indexOf(input.toLowerCase());

// if(item !== -1){
//     alert('we have this item at index '+ item);
// }
// else{
//     alert('sorry we dont have this item!');
// }


// var password = prompt("enter password");
// var hasNumber = false;
// var hasAlphabet = false;
// if (password.length < 6) {
//     document.write('enter valid password!')
// } else if (password.charCodeAt(0) >= 48 && password.charCodeAt(0) <= 57) {
//     document.write('passworrd cannot begin with a number!')
// } else {
//     for (var i = 0; i < password.length; i++) {
//         var code = password.charCodeAt(i);

//         if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
//             hasAlphabet = true;

//         } if (code >= 48 && code <= 57) {
//             hasNumber = true;
//         }
//     }
//     if (hasNumber && hasAlphabet) {
//         document.write('entered password: ' + password);
//     } else {
//         document.write('password must contains alphabets and numbers')
//     }
// }


// var university = "university of karachi";
// var arr = university.split("");

// for(var i=0; i<arr.length; i++){
//     document.write(arr[i]+"<br>")
// }


// var input = prompt('enter your name');
// var lastChar = input.charAt(input.length-1);
// document.write("user input: "+input+"<br>"+"last character of input: "+lastChar);


// var text = "the quick brown fox jumps over the lazy dog."
// var word = prompt('enter any word');
// text = text.toLowerCase();
// word = word.toLowerCase();

// var count = 0;
// for(var i=0; i<=text.length-word.length;i++){

// }
// document.write(text+"there are "+)