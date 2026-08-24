document.getElementById("contactForm").addEventListener("submit", function(event) {
    event.preventDefault();
    
    var cname = document.getElementById("name").value;
    var errname = document.getElementById("errname");
    var testing = /^[A-Za-z ]+$/;
    var isValid = true;
    
    if(cname.length < 3 || cname.length == 0){
        errname.innerHTML = "* Enter Minimum 3 Characters";
        isValid = false;
    }
    else if(!testing.test(cname)){
        errname.innerHTML = "*Only Characters allowed";
        isValid = false;
    }
    else{
        errname.innerHTML = "";
    }

    var email = document.getElementById("email").value;
    var errmail = document.getElementById("errmail");
    var testemail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(!testemail.test(email)){
        errmail.innerHTML = "*Invalid email..!";
        isValid = false;
    }
    else{
        errmail.innerHTML = "";
    }  

    var msg = document.getElementById("message").value;
    var errmsg = document.getElementById("errmsg");
    if(msg.length == 0){
        errmsg.innerHTML = "*This field cannot be empty.";
        isValid = false;
    }
    else{
        errmsg.innerHTML = "";
    }
    
    if(isValid){
        document.getElementById("successMessage").innerHTML = "Successfully Submitted..!";
        this.reset();
    }
});