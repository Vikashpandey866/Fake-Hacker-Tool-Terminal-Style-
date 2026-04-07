const terminal = document.getElementById("terminal");

const lines = [
    "Initializing hack tool...",
    "Connecting to server...",
    "Bypassing firewall...",
    "Accessing database...",
    "Injecting payload...",
    "Access Granted ✅",
];

let i = 0;

function typeLine() {
    if (i < lines.length) {
        let line = lines[i];
        let charIndex = 0;

        let typing = setInterval(() => {
            terminal.innerHTML += line[charIndex];
            charIndex++;

            if (charIndex === line.length) {
                clearInterval(typing);
                terminal.innerHTML += "\n";
                i++;
                setTimeout(typeLine, 500);
            }
        }, 40);
    }
}

typeLine();
