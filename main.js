function blendSurname() {
    const surname = document.getElementById("surname").value;
    const font = document.getElementById("font").value;
    const output = document.getElementById("output");
    output.innerHTML = "";

    const sequential = document.getElementById("sequential").checked;
    const reverse = document.getElementById("reverse").checked;
    const random = document.getElementById("random").checked;

    const color = document.getElementById("colour").value;
    const fontSize = document.getElementById("size").value;
    const letterSpacing = document.getElementById("spacing").value;
    
    let chars =  surname.split("");
    if (reverse) { chars =  chars.reverse();}

        chars.forEach((char, i) => {
            const span = document.createElement("span");
            span.textContent = char;
            span.style.fontFamily = font;
            span.style.color = color;
            span.style.fontSize = fontSize + "px";
            span.style.letterSpacing  = letterSpacing + "px";
            span.style.position = "absolute";

            if (sequential||reverse) {
                span.style.left = (15* (i+1)) + "px";
                span.style.top = (15* (i+1)) + "px";

            }
            else if (random) {
                span.style.position = "absolute";
                span.style.left = Math.random() * 300 + "px";
                span.style.top = Math.random() * 100 + "px";
            }
            output.appendChild(span);
        });
    }
//buttons
document.getElementById("apply-style").addEventListener("click", blendSurname);
document.getElementById("blend-btn").addEventListener("click", blendSurname);