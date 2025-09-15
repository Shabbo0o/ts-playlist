const form = document.querySelector("#track-form") as HTMLFormElement;
const titleInput = document.querySelector("#title") as HTMLInputElement;
const durationInput = document.querySelector("#duration") as HTMLInputElement;
const list = document.querySelector("#list") as HTMLUListElement;
const totalEl = document.querySelector("#total") as HTMLSpanElement;
const genreSelect = document.querySelector("#genre") as HTMLSelectElement;
const favoriteInput = document.querySelector("#favorite") as HTMLInputElement;

// Type for a song
type Track = {
    title: string;
    duration: number;
    genre?: "pop" | "rock" | "other";
    favorite?: boolean;
};

// Array to store songs
const tracks: Track[] = [];

function parseDuration(input: string): number | null {
    const parts = input.split(":");
    if (parts.length !== 2) return null;

    const [minStr, secStr] = parts as [string, string];
    const minutes = parseInt(minStr, 10);
    const seconds = parseInt(secStr, 10);

    if (isNaN(minutes) || isNaN(seconds) || seconds < 0 || seconds >= 60) {
        return null;
    }
    return minutes * 60 + seconds;
}

function formatDuration(totalSeconds: number): string {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

// Handle form submit
form.addEventListener("submit", (e) => {
    e.preventDefault();

    const title = titleInput.value.trim();
    const durationStr = durationInput.value.trim();
    const seconds = parseDuration(durationStr);

    if (!title || seconds === null) {
        alert("Fel format! Skriv titel och tid som mm:ss");
        return;
    }

    const newTrack: Track = {
        title,
        duration: seconds,
        genre: genreSelect.value as "pop" | "rock" | "other",
        favorite: favoriteInput.checked,
    };

    tracks.push(newTrack);

    // Reset form
    titleInput.value = "";
    durationInput.value = "";
    genreSelect.value = "pop";
    favoriteInput.checked = false;

    render();
});

// Render function with favorite toggle and delete
function render() {
    list.innerHTML = "";
    let totalSeconds = 0;

    tracks.forEach((track, index) => {
        const li = document.createElement("li");
        li.style.display = "flex";
        li.style.alignItems = "center";
        li.style.justifyContent = "space-between";
        li.style.marginBottom = "0.5rem";

        // Left side: ⭐ + title + duration + [genre]
        const trackInfo = document.createElement("span");
        trackInfo.innerHTML = `
        <span style="cursor:pointer;">${track.favorite ? "⭐" : "☆"}</span>
        ${track.title} (${formatDuration(track.duration)}) [${track.genre}]
        `;
        // Favorite toggle
        const star = trackInfo.querySelector("span")!;
        star.addEventListener("click", () => {
            track.favorite = !track.favorite;
            render();
        });

        li.appendChild(trackInfo);

        // Right side: delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "🗑️";
        deleteBtn.style.marginLeft = "10px";
        deleteBtn.style.cursor = "pointer";
        deleteBtn.addEventListener("click", () => {
            tracks.splice(index, 1);
            render();
        });

        li.appendChild(deleteBtn);
        list.appendChild(li);

        totalSeconds += track.duration;
    });

    totalEl.textContent = formatDuration(totalSeconds);
}
