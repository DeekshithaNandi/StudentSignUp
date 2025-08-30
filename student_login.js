const form = document.getElementById("login-form");
const message = document.getElementById("message");

const SHEETDB_URL = "https://sheetdb.io/api/v1/o26ekk1r9xbuz";

form.addEventListener("submit", function(e){
    e.preventDefault();

    var up = /^[A-Za-z]+$/;
    var php = /^[6-9]{1}[0-9]{9}$/;
    var pp = /^[a-zA-Z0-9.,?;:!@#%^&*]{8,15}$/;

    const Username = document.getElementById("Username").value.trim();
    const Email = document.getElementById("Email").value.trim();
    const Password = document.getElementById("Password").value.trim();
    const PhoneNumber = document.getElementById("PhoneNumber").value.trim();
    const Gender = document.getElementById("Gender").value.trim();
    const DOB = document.getElementById("DOB").value.trim();

    if(Username=== "" ||Email=== "" ||PhoneNumber=== "" ||Gender=== "" ||Password=== "" ||DOB=== "" ){
        message.textContent= "Please fill out all the fields!!!";
        return;
    }
    if(!up.test(Username)){
        // document.getElementById("message").innerText = "❌ Username must contain only letters.";
        message.textContent="Username should contain only characters!!!"; 
        return;  
    }
    if(!php.test(PhoneNumber)){

        message.textContent="Phone Number should be 10 digit Indian Number!!!";
        // document.getElementById("message").innerText = "❌ Enter a valid 10-digit Indian phone number.";
        return;
    }
    if(!pp.test(Password)){
        message.textContent="You need to give Strong Password between 8 - 15 length!!!";
        return;

    }
   
    fetch(SHEETDB_URL, {
        method: "POST",
        body: new FormData(form)
    })
    .then((res) => {
        if(res.ok){
            message.style.color="green";
            message.textContent="Data Updated Succesfully";
            form.reset();
        }else{
            throw new Error("Failed to Submit");
        }
    })
    .catch(()=>{
        message.style.color="red";
        message.textContent="Error Submitting data";

    }) ;
    

});