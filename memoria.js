function startMemory() {
    document.getElementById("memoria").style.display = "grid";
    document.getElementById("memoria").style.gridTemplateColumns = "repeat(4, 100px)";
    document.getElementById("memoria").style.justifyContent = "center";
    document.getElementById("memoria").innerHTML = "";

    const cards = ["😺","😺","🐶","🐶","🐹","🐹","🐸","🐸"];
    const mix = cards.sort(() => Math.random() - 0.5);

    let first = null;
    let second = null;

    mix.forEach((emoji, i) => {
        let btn = document.createElement("button");
        btn.className = "btn";
        btn.style.width = "100px";

        btn.dataset.value = emoji;
        btn.innerHTML = "❓";

        btn.onclick = () => {
            if (second) return;

            btn.innerHTML = emoji;

            if (!first) {
                first = btn;
            } else {
                second = btn;

                setTimeout(() => {
                    if (first.dataset.value === second.dataset.value) {
                        first.style.visibility = "hidden";
                        second.style.visibility = "hidden";
                    } else {
                        first.innerHTML = "❓";
                        second.innerHTML = "❓";
                    }
                    first = null;
                    second = null;
                }, 700);
            }
        };

        document.getElementById("memoria").appendChild(btn);
    });
}
