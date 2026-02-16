// ======== CONFIGURATION ======== //
const gameConfig = {
    pages: {
        first: { // Yes/No page
            buttons: ['yes','no'],
            messages: {
                yes: "💖 Yay! Let's go to the next page!",
                no: "😆 Oops! Try again!"
            },
            redirect: "second.html",
            delay: 2000
        },
        second: { // Place selection
            buttons: ['Beach','Mall','Park'],
            messages: choice => `Yayyy! So sa <b>${choice}</b> tayo sa April 💖`,
            redirect: "third.html",
            delay: 3000
        },
        third: { // Food selection
            buttons: ['pasta','chocolate','pizza','ikaw'],
            messages: choice => {
                switch(choice){
                    case 'pasta': return "🍝 Perfect choice! Masarap at bagay sa romantic date natin 💕";
                    case 'chocolate': return "🍫 Kulang pa ba yung tamis ng pagmamahal ko sayo? 😆💖";
                    case 'pizza': return "🍕 Cheesy choice! Pero ok lang, treat day natin 💞";
                    case 'ikaw': return "🙈 Aba! Ako talaga? 😏 Sige ready na ko… HAHAHA 💕🔥";
                    default: return "💖 Nice choice!";
                }
            },
            redirect: "final.html",
            delay: 4000
        }
    }
};

// ======== CORE LOGIC ======== //
let clicked = false;

// Initialize page
function initPage(pageName){
    const page = gameConfig.pages[pageName];
    if(!page) return console.error("Page config missing:", pageName);

    clicked = false;
    const buttons = document.querySelectorAll("button");
    const result = document.getElementById("result");

    buttons.forEach(btn=>{
        btn.addEventListener("click", ()=>{
            if(clicked) return;
            clicked = true;

            let choice = btn.textContent.toLowerCase();
            if(pageName==='second') choice = btn.textContent; // preserve capitalization for place

            // Show message
            let msg = (typeof page.messages==='function')? page.messages(choice) : page.messages[choice];
            result.innerHTML = msg;
            result.classList.add("show");

            // Animation
            createHearts(20);

            // Redirect after delay
            if(page.redirect){
                setTimeout(()=>{
                    window.location.href = page.redirect;
                }, page.delay);
            }
        });
    });
}

// Floating hearts animation helper
function createHearts(count){
    for(let i=0;i<count;i++){
        const heart = document.createElement("div");
        heart.classList.add("heart");
        heart.innerHTML="💖";
        heart.style.left = Math.random()*window.innerWidth + "px";
        heart.style.animationDuration = (Math.random()*2+3) + "s";
        document.body.appendChild(heart);
        setTimeout(()=>heart.remove(),5000);
    }
}

// Optional: helper to fade in/out any element
function fadeIn(element, duration=500){
    element.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
    element.style.opacity = 0;
    element.style.transform = "translateY(15px)";
    setTimeout(()=>{ element.style.opacity=1; element.style.transform="translateY(0)"; }, 10);
}

function fadeOut(element, duration=500){
    element.style.transition = `opacity ${duration}ms ease, transform ${duration}ms ease`;
    element.style.opacity = 0;
    element.style.transform = "translateY(-15px)";
}