// =========================
// EMAILJS
// =========================

emailjs.init("MASUKKAN_PUBLIC_KEY_KAMU");

// =========================
// ELEMENT
// =========================

const form = document.getElementById("requestForm");

const popup = document.getElementById("successPopup");
const musicPopup = document.getElementById("musicPopup");

const sendSound = document.getElementById("sendSound");

const musicButton = document.getElementById("musicButton");
const bgm = document.getElementById("bgm");

const musicCover = document.getElementById("musicCover");
const musicTitle = document.getElementById("musicTitle");
const musicArtist = document.getElementById("musicArtist");

let musicEnabled = false;

// =========================
// PLAYLIST
// =========================

const playlist = [

{
    title:"If I Could Be A Constellation",
    artist:"Kessoku Band",
    cover:"kessoku.png",
    file:"music1.mp3"
},

{
    title:"Time Left",
    artist:"ZUTOMAYO",
    cover:"zutomayo.png",
    file:"music2.mp3"
},

{
    title:"Song 3",
    artist:"Unknown Artist",
    cover:"profile.png",
    file:"music3.mp3"
}

];

let currentSong = 0;

// =========================
// EMAIL VALIDATION
// =========================

function validEmail(email){

    const regex =
    /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    return regex.test(email);

}

// =========================
// SUCCESS POPUP
// =========================

function showSuccessPopup(){

    popup.classList.add("show");

    setTimeout(() => {

        popup.classList.remove("show");

    },3000);

}

// =========================
// MUSIC POPUP
// =========================

function showMusicPopup(song){

    musicCover.src = song.cover;
    musicTitle.textContent = song.title;
    musicArtist.textContent = song.artist;

    musicPopup.classList.add("show");

    setTimeout(() => {

        musicPopup.classList.remove("show");

    },3000);

}

// =========================
// PLAY MUSIC
// =========================

function playCurrentSong(){

    if(!musicEnabled) return;

    const song = playlist[currentSong];

    bgm.src = song.file;

    bgm.play();

    showMusicPopup(song);

}

bgm.addEventListener("ended",()=>{

    currentSong++;

    if(currentSong >= playlist.length){

        currentSong = 0;

    }

    playCurrentSong();

});

// =========================
// MUSIC BUTTON
// =========================

musicButton.addEventListener("click",()=>{

    musicEnabled = !musicEnabled;

    if(musicEnabled){

        musicButton.textContent = "🔊";
        musicButton.classList.remove("musicOff");
        musicButton.classList.add("musicOn");

        playCurrentSong();

    }
    else{

        musicButton.textContent = "🔇";
        musicButton.classList.remove("musicOn");
        musicButton.classList.add("musicOff");

        bgm.pause();

    }

});

// =========================
// SEND FORM
// =========================

form.addEventListener("submit",(e)=>{

    e.preventDefault();

    const name =
    document.getElementById("from_name").value.trim();

    const email =
    document.getElementById("from_email").value.trim();

    const song =
    document.getElementById("song_name").value.trim();

    const message =
    document.getElementById("message").value.trim();

    if(!validEmail(email)){

        alert("Email tidak valid.");

        return;

    }

    emailjs.send(
        "MASUKKAN_SERVICE_ID",
        "MASUKKAN_TEMPLATE_ID",
        {
            from_name:name,
            from_email:email,
            song_name:song,
            message:message
        }
    )

    .then(()=>{

        // getar hp
        if(navigator.vibrate){

            navigator.vibrate(120);

        }

        // sound notif
        sendSound.currentTime = 0;
        sendSound.play();

        // popup
        showSuccessPopup();

        // reset form
        form.reset();

    })

    .catch((error)=>{

        console.log(error);

        alert("Gagal mengirim request.");

    });

});