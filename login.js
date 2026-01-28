 signup() {
         window.location.replace("/signup.html")
     }
     // login.js

 document.querySelector(".submit").addEventListener("click", function() {
     let usr = document.getElementById("Usr").value;
     let pass = document.getElementById("pass").value;

     if (usr === "HII" && pass === "HI") {
         alert("Welcome HII");
         console.log("Welcome HII");
         // you can redirect if you want:
         // window.location.href = "home.html";
     } else {
         alert("Access Denied");
         console.log("Access Denied");
     }
 });