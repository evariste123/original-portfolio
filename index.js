let select=document.getElementById("select");
select.addEventListener('click',(e)=>{
e.preventDefault();
console.log(select);
alert("your language have been changed");
})
let myForm=document.getElementById("myForm");
myForm.addEventListener('submit',(e)=>{
    e.preventDefault();
    const FullName=document.getElementById("FullName");
    const email=document.getElementById("email");
    const textarea=document.getElementById("textarea");
    const password=document.getElementById("password");
    console.log(FullName,email,password);
    {
        alert("your message has been success fully send!")
    }
})
let myForm1=document.getElementById("myForm");
myForm.addEventListener('reset',()=>{
    const FullName=document.getElementById("FullName");
    const email=document.getElementById("email");
    const textarea=document.getElementById("textarea");
    const password=document.getElementById("password");
    console.log("contact-details:",FullName,email,textarea,password);
    alert("back to blank field!")
})
let search=document.getElementById("search");
search.addEventListener('clear',(e)=>
{
    e.preventDefault();
    const search=document.getElementById("search");
    console.log(search);
})
let search1=document.getElementById("search");
search.addEventListener('click',()=>
{
    const search=document.getElementById("search");
    console.log(search);
    {
        alert("search every things.");
    }
      {
        alert("your result is coming soon!");
    }
})
let download=document.getElementById("download");
download.addEventListener(('db click'),(e)=>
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