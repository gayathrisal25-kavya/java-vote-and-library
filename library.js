let username=prompt("Enter your user name:","library");
let password=prompt("Enter your password:","book123");
if(username==="library"&&password==="book123"){
    alert("continue!");
}else{
    alert("Invalid Login");
}
let result=confirm("Do you want to borrow a book?");
{
    alert("BOOK CATEGORY");
    let CATEGORY=prompt("1,2,3","Fiction","science","History");
}
switch(true){
    case "1":
        alert("You selected Fiction");
        break;
    case "2":
         alert("You selected science book");
         break;
    case "3":
         alert("You are selected history book");
         break;
    default:
         alert("Invalid category");
         break;    
    }
    {
        alert("may be next time! good bye");
    }
