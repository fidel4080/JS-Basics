     //-----While loop
  
  
   let loggedIn = false
   let username;
   let password;

   while(!loggedIn){
     username = window.prompt("please enter your username");
     password = window.prompt("Please enter your password");

     if(username === "FidelCastro" && password === "Fidel@2007"){
         loggedIn = true;
         console.log("You are now logged in!");
     }
     else{
        console.log("Invalid Credentials, please try again!!");
     }
   }


//------------------------------------------------------------------------------------------------------------------------//



   // ----FOR LOOP---- //

     /*Repeat some code a Limited number of times*/
     // You can only write upto three statements in the for LOOP

    for(let i = 0; i <= 100; i+=2){
      if(i == 30){
        break;
      }
        else{
        console.log(i);
        }
     }

