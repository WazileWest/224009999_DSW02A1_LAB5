function blendSurname() {
    const surname = document.getElementById("surname").value;
    const font = document.getElementById("font").value;

    const sequential = document.getElementById("sequential").checked;
    const reverse = document.getElementById("reverse").checked;
    const random = document.getElementById("random").checked;

    const color = document.getElementById("colorPicker").value;
    const fontSize = document.getElementById("fontSize").value;

    const output = document.getElementById("output");

    
    output.innerHTML = "";
    output.style.position = "relative";

    let chars = surname.split("");

    if (reverse) {
        chars = chars.reverse();
    }

    for (let i = 0; i < chars.length; i++) {
        const span = document.createElement("span");
        span.innerText = chars[i];

        span.style.fontFamily = font;
        span.style.color = color;
        span.style.fontSize = fontSize + "px";
        span.style.position = "absolute";

        let x = 0;
        let y = 0;

        if (sequential || reverse) {
            x = (i + 1) * 15;
            y = (i + 1) * 15;
        } 
        else if (random) {
            x = Math.floor(Math.random() * 300);
            y = Math.floor(Math.random() * 100);
        }

        span.style.left = x + "px";
        span.style.top = y + "px";

        output.appendChild(span);
    }
}
