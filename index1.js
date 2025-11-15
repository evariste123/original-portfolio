let register=document.getElementById("register");
register.addEventListener('click',(e)=>{
    e.preventDefault();
    const FirstName=document.getElementById("FirstName").value;
    const LastName=document.getElementById("LastName").value;
    const Email=document.getElementById("Email").value;
    const number=document.getElementById("number").value;
    const ssn=document.getElementById("ssn").value;
    console.log("my details:",FirstName,LastName,Email,number,ssn);
    {
        alert("Now you are Done to Create Your Account")
    }
})
