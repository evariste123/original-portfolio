let Form=document.getElementById("Form");
Form.addEventListener('send',(e)=>{
    e.preventDefault();
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;
    console("my details:",email,password);
        alert("now you are login!");
})