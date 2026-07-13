// =============================
// Ambil semua elemen
// =============================

const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const warning = document.getElementById("warning");

const questionPage = document.getElementById("questionPage");
const envelopePage = document.getElementById("envelopePage");
const galleryPage = document.getElementById("galleryPage");
const confettiPage = document.getElementById("confettiPage");
const letterPage = document.getElementById("letterPage");

const envelope = document.getElementById("envelope");
const galleryImage = document.getElementById("galleryImage");
const music = document.getElementById("music");


// =============================
// Tombol GAK kabur
// =============================

noBtn.addEventListener("mouseover", () => {

    const x = Math.random() * 300 - 150;
    const y = Math.random() * 300 - 150;

    noBtn.style.transform = `translate(${x}px, ${y}px)`;

});


// =============================
// Setelah 10 detik muncul tulisan
// =============================

setTimeout(() => {

    warning.innerHTML =
    "🥺 Kamu gak sayang aku ya?<br>Kalau sayang klik <b>IYA ❤️</b>";

},10000);


// =============================
// Klik tombol IYA
// =============================

yesBtn.addEventListener("click", () => {

    questionPage.classList.add("hidden");
    envelopePage.classList.remove("hidden");

});


// =============================
// Klik amplop
// =============================

envelope.addEventListener("click", () => {

    envelopePage.classList.add("hidden");
    galleryPage.classList.remove("hidden");

    showGallery();

});


// =============================
// Galeri Foto
// =============================

const photos = [

    "foto1.jpg",
    "foto2.jpg",
    "foto3.jpg"

];

let index = 0;

function showGallery(){

    galleryImage.src = photos[index];

    let slide = setInterval(()=>{

        index++;

        if(index < photos.length){

            galleryImage.src = photos[index];

        }else{

            clearInterval(slide);

            galleryPage.classList.add("hidden");

            confettiPage.classList.remove("hidden");

            createConfetti();

            music.play();

            setTimeout(()=>{

                confettiPage.classList.add("hidden");

                letterPage.classList.remove("hidden");

            },4000);

        }

    },3000);

}


// =============================
// Confetti
// =============================

function createConfetti(){

    const container = document.getElementById("confettiContainer");

    for(let i=0;i<150;i++){

        const confetti = document.createElement("div");

        confetti.className = "confetti";

        confetti.style.left = Math.random()*100 + "vw";

        confetti.style.background =
        `hsl(${Math.random()*360},100%,50%)`;

        confetti.style.animationDuration =
        (Math.random()*3+2)+"s";

        container.appendChild(confetti);

    }

}


// =============================
// Tombol Pesan Terakhir
// =============================

document
.getElementById("finishBtn")
.addEventListener("click",()=>{

    alert(
`❤️

Happy Birthday Sayang 🎂

Semoga panjang umur,
sehat selalu,
bahagia setiap hari,
dan semoga semua impianmu tercapai.

Terima kasih sudah hadir
di hidupku.

I Love You ❤️`
    );

});