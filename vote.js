let name = prompt("enter your name","gayathri");
let age = prompt("enter your age","18");
if(age>=18){
    alert("Hello"+ name +"you are eligible to vote.");
}else
    {alert("Sorry"+ name +"you are not eligible to vote");
}
let result=confirm("Do you want to check again");
if( result===yes){
     alert("repeat");
}if (result===false){
    alert("good bye");
}