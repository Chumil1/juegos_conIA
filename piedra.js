function startGame() {
    document.getElementById("game").style.display = "block";
}

function play(player) {
    const opciones = ["piedra", "papel", "tijera"];
    const cpu = opciones[Math.floor(Math.random() * 3)];

    let result = "";

    if (player === cpu) result = "¡Empate!";
    else if (
        (player === "piedra" && cpu === "tijera") ||
        (player === "papel" && cpu === "piedra") ||
        (player === "tijera" && cpu === "papel")
    ) {
        result = "¡Ganaste! 😺🎉";
    } else {
        result = "Perdiste 😿";
    }

    document.getElementById("resultado").innerHTML =
        `Elegiste: <b>${player}</b><br>La computadora eligió: <b>${cpu}</b><br><br>${result}`;
}
