
    let Form=document.getElementById("Form");
    Form.addEventListener('submit',(e)=>{
        e.preventDefault();
        let ema=document.getElementById("ema").value;
        console.log("email:",ema);
        alert("now your password have been reset");
    })
    let Form1=document.getElementById("Form");
    Form.addEventListener('submit',()=>{
        const ema=document.getElementById("ema").value =('');
        console.log('');
        alert("click ok to carry on");
    }
    )
