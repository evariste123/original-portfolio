let myForm=document.getElementById("myForm");
myForm.addEventListener('click',(e)=>{
    e.preventDefault();
    const email=document.getElementById("email").value;
    console.log("my details:",email);
    alert("now you have done to sign Up!");
})