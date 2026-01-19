const input = document.querySelector("input");
const copyIcon = document.querySelector(".fa-copy");
const btn = document.querySelector(".btn");
const copyBox = document.querySelector(".copy-container");

const passChars = "1234567890-=!@#$%^&*()_+qwertyuiop[]\asdfghjkl;zxcvbnm,./QWERTYUIOP{}ASDFGHJKL:?><MNBVCXZ";

const passLength = 8;



btn.addEventListener("click", ()=>{
    let password = "";

    for(let i=0; i<passLength; i++){
        const randIdx = Math.floor(Math.random()*passChars.length);

        password = password+passChars[randIdx];
    }
    input.value = password;
})


copyIcon.addEventListener("click", ()=>{

    if(input.value==""){
        return;
    }
    navigator.clipboard.writeText(input.value);

    copyBox.style.display = "block";

    setTimeout(()=>{
        copyBox.style.display = "none";
    }, 2000);
})