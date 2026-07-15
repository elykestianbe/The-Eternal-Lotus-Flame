// ===========================
// ELEMENTS
// ===========================

const beginBtn = document.getElementById("beginBtn");
const hero = document.querySelector(".hero");
const story = document.getElementById("story");
const music = document.getElementById("bgMusic");

story.style.display = "none";

// ===========================
// BEGIN STORY
// ===========================

beginBtn.addEventListener("click", () => {

    hero.style.opacity = "0";

    hero.style.transition = "1.2s";

    setTimeout(() => {

        hero.style.display = "none";

        story.style.display = "block";

        story.style.opacity = "0";

        requestAnimationFrame(() => {
            story.style.transition = "1.2s";
            story.style.opacity = "1";
        });

        music.volume = .45;

        music.play();

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    },1000);

});

// ===========================
// FADE PARAGRAPHS
// ===========================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

},{
    threshold:.35
});

document.querySelectorAll(".fade").forEach(item=>{

    observer.observe(item);

});

// ===========================
// READING PROGRESS
// ===========================

window.addEventListener("scroll",()=>{

    const scrollTop=document.documentElement.scrollTop;

    const scrollHeight=document.documentElement.scrollHeight-document.documentElement.clientHeight;

    const percent=(scrollTop/scrollHeight)*100;

    document.getElementById("progressBar").style.width=percent+"%";

});

// ===========================
// FLOATING PARTICLES
// ===========================

const canvas=document.getElementById("particles");
const ctx=canvas.getContext("2d");

function resize(){

    canvas.width=window.innerWidth;
    canvas.height=window.innerHeight;

}

resize();

window.addEventListener("resize",resize);

const particles=[];

class Particle{

    constructor(){

        this.reset();

    }

    reset(){

        this.x=Math.random()*canvas.width;

        this.y=Math.random()*canvas.height;

        this.size=Math.random()*3+1;

        this.speed=Math.random()*.35+.15;

        this.alpha=Math.random()*.5+.2;

        const colors=[

            "#FFD27A",
            "#FFFFFF",
            "#8ED8FF"

        ];

        this.color=colors[Math.floor(Math.random()*colors.length)];

    }

    update(){

        this.y-=this.speed;

        this.x+=Math.sin(this.y*.01)*.3;

        if(this.y<-10){

            this.y=canvas.height+20;

            this.x=Math.random()*canvas.width;

        }

    }

    draw(){

        ctx.beginPath();

        ctx.arc(this.x,this.y,this.size,0,Math.PI*2);

        ctx.fillStyle=this.color;

        ctx.globalAlpha=this.alpha;

        ctx.shadowBlur=18;

        ctx.shadowColor=this.color;

        ctx.fill();

        ctx.globalAlpha=1;

    }

}

for(let i=0;i<140;i++){

    particles.push(new Particle());

}

function animate(){

    ctx.clearRect(0,0,canvas.width,canvas.height);

    particles.forEach(p=>{

        p.update();

        p.draw();

    });

    requestAnimationFrame(animate);

}

animate();

// ===========================
// MUSIC TRANSITION
// ===========================

const chapters = {
    chapter2: "music/memories.mp3",
    finale: "music/finale.mp3"
};

let currentTrack = "music/intro.mp3";

function changeMusic(file){

    if(currentTrack===file) return;

    currentTrack=file;

    const fade=setInterval(()=>{

        if(music.volume>0.05){

            music.volume-=0.03;

        }else{

            clearInterval(fade);

            music.pause();

            music.src=file;

            music.load();

            music.volume=0;

            music.play();

            const fadeIn=setInterval(()=>{

                if(music.volume<0.45){

                    music.volume+=0.03;

                }else{

                    clearInterval(fadeIn);

                }

            },120);

        }

    },120);

}

window.addEventListener("scroll",()=>{

    if(document.querySelector(".chapter2").getBoundingClientRect().top < window.innerHeight*0.45){

        changeMusic("music/memories.mp3");

    }

    if(document.querySelector(".finale").getBoundingClientRect().top < window.innerHeight*0.45){

        changeMusic("music/finale.mp3");

    }

});

 function goToChapter(id){

    // Hide lahat ng chapters
    document.querySelectorAll(".chapter").forEach(chapter=>{
        chapter.style.display="none";
    });

    // Show next chapter
    const next=document.getElementById(id);

    if(next){
        next.style.display="block";
    }

    // Music transitions
    if(id==="chapter2"){
        changeMusic("music/memories.mp3");
    }

    if(id==="chapter5"){
        changeMusic("music/finale.mp3");
    }

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

}

 function revealMemory(){

    const memory = document.getElementById("memory");

    memory.style.display = "block";

    memory.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}