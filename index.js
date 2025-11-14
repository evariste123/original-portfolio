let select=document.getElementById("select");
select.addEventListener('click',(e)=>{
e.preventDefault();
const select=document.getElementById("select").value;
console.log("your language:",select);
alert("your language have been changed");
})
let myForm=document.getElementById("myForm");
myForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const FullName=document.getElementById("FullName").value;
    const email=document.getElementById("email").value;
    const Message=document.getElementById("Message").value;
    const password=document.getElementById("password").value;
    console.log("my details:",FullName+",",email+",",Message+",",password);
    {
        alert("your message has been success fully send!")
    }
})
let myForm1=document.getElementById("myForm");
myForm.addEventListener('reset',()=>{
    const FullName=document.getElementById("FullName");
    const email=document.getElementById("email");
    const Message=document.getElementById("Message");
    const password=document.getElementById("password");
    console.log("contact-details:",('nul'),('nul'),('nul'),('nul'));
    alert("back to blank field!")
})
let search=document.getElementById("search");
search.addEventListener('clear',(e)=>
{
    e.preventDefault();
    const search=document.getElementById("search").value;
    console.log(search);
})
let search1=document.getElementById("search");
search.addEventListener('click',()=>
{
    const search=document.getElementById("search").value;
    console.log(search);
    {
        alert("search every things.");
    }
      {
        alert("your result is coming soon!");
    }
})
let download=document.getElementById("download");
download.addEventListener(('click'),(e)=>
{
    e.preventDefault();
    const download=document.getElementById("download");
    console.log(download);
    alert("Now download is starting");
})
let here=document.getElementById("here");
    here.addEventListener('click',(e)=>{
        e.preventDefault();
        const here=document.getElementById("here");
        console.log(here)
        alert("Get my full CV");
    })