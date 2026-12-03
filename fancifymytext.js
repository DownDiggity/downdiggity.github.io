function makeBigger() {
    document.getElementById("textInput").style.fontSize = "24pt";
}

function changeStyle() {
    var text = document.getElementById("textInput");
    var fancy = document.getElementById("fancy");

    if (fancy.checked) {
        text.style.fontWeight = "bold";
        text.style.color = "blue";
        text.style.textDecoration = "underline";
    } else {
        text.style.fontWeight = "normal";
        text.style.color = "black";
        text.style.textDecoration = "none";
    }
}

function moo() {
    var text = document.getElementById("textInput");
    var sentences = text.value.toUpperCase().split(".");

    // Add the suffix to the last word of each period-ended sentence.
    for (var i = 0; i < sentences.length - 1; i++) {
        sentences[i] = sentences[i].replace(/(\S+)(\s*)$/, "$1-Moo$2");
    }

    text.value = sentences.join(".");
}
