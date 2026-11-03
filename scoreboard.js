//Declare variables for Player 1 and Player 2
const players = [
    {runs: 0, outs: 0},
    {runs: 0, outs: 0}
]

//Initialize Player 1 counters
document.getElementById("runCountP1").innerText = players[0].runs;
document.getElementById("outCountP1").innerText = players[0].outs;
//Initialize Player 2 counters
document.getElementById("runCountP2").innerText = players[1].runs;
document.getElementById("outCountP2").innerText = players[1].outs;

//Run counter
function changeRuns(player, amount) {
    players[player].runs += amount;
    if (players[player].runs < 0) {
        players[player].runs = 0; // Prevent negative runs
    }
    document.getElementById("runCountP" + (player + 1)).innerText = players[player].runs;
}

//Out counter
function changeOuts(player, amount) {
    players[player].outs += amount;
    if (players[player].outs < 0) {
        players[player].outs = 0; // Prevent negative outs
    } else if (players[player].outs > 3) {
        players[player].outs = 3; // Prevent outs greater than 3
    }
    document.getElementById("outCountP" + (player + 1)).innerText = players[player].outs;
}

function changeBaseStatus(button) {
    button.classList.toggle("normal");
    button.classList.toggle("selected");
}

function changeRunnerColor(player, color) {
    document.documentElement.style.setProperty('--runner-color-' + (player + 1), color);
}