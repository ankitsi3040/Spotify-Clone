let currentsong = new Audio();

const play = document.querySelector(".play")
const seekbar = document.querySelector(".seekbar")
const circle = document.querySelector(".circle")
const previous = document.querySelector(".previous")
const next = document.querySelector(".next")

function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) return "00:00";

    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);

    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

async function getsongs() {

    let a = await fetch("/songs/");
    let response = await a.text();
    console.log(response)

    let div = document.createElement("div");
    div.innerHTML = response;

    let links = div.querySelectorAll("a");
    let songs = [];

    links.forEach(link => {

        let href = link.href;
        if (href && href.endsWith(".mp3")) {
            songs.push(href.split("/songs/")[1]);
        }

    });

    return songs;

}


function playmusic(track) {
    currentsong.src = "/songs/" + track
    currentsong.play();
    play.src = "pause.svg"
    document.querySelector(".songinfo").innerHTML = track

}

async function main() {
    let songs = await getsongs();


    let ul = document.querySelector(".songlist ul");
    ul.innerHTML = "";

    for (let song of songs) {
        let li = document.createElement("li");
        li.innerText = decodeURIComponent(song);
        ul.appendChild(li);
    }

    Array.from(document.querySelector(".songlist").getElementsByTagName("li")).forEach((e) => {
        e.addEventListener("click", () => {
            playmusic(e.innerText.trim())
        })
    });

    play.addEventListener("click", () => {
        if (currentsong.paused) {
            currentsong.play()
            play.src = "pause.svg"
        }
        else {
            currentsong.pause()
            play.src = "play.svg"
        }
    });

    currentsong.addEventListener("timeupdate", () => {
        document.querySelector(".songduration").innerHTML = `${formatTime(currentsong.currentTime)} : ${formatTime(currentsong.duration)}`
    })

    currentsong.addEventListener("timeupdate", () => {
        if (!isNaN(currentsong.duration)) {
            let percent = (currentsong.currentTime / currentsong.duration) * 100;
            circle.style.left = percent + "%";

            document.querySelector(".songduration").innerHTML =
                `${formatTime(currentsong.currentTime)} / ${formatTime(currentsong.duration)}`;
        }
    });

    seekbar.addEventListener("click", (e) => {
        const rect = seekbar.getBoundingClientRect();
        const percent = (e.clientX - rect.left) / rect.width;

        currentsong.currentTime = percent * currentsong.duration;

    });

}

main();