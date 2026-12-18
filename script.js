
let form = document.getElementById("myForm");
let fontSize = document.getElementById("fontsize");
let fontColor = document.getElementById("fontcolor");

function applyPreferences() {
    let size = document.cookie.split("; ").find(row => row.startsWith("fontsize="));
    let color = document.cookie.split("; ").find(row => row.startsWith("fontcolor="));

    if (size) {
        fontSize.value = size.split("=")[1];
        document.documentElement.style.setProperty("--fontsize", fontSize.value + "px");
    }

    if (color) {
        fontColor.value = color.split("=")[1];
        document.documentElement.style.setProperty("--fontcolor", fontColor.value);
    }
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    let size = fontSize.value;
    let color = fontColor.value;

    if (size < 8 || size > 72 || size === "") {
        return;
    }

    document.cookie = "fontsize=" + size + "; path=/; max-age=31536000";
    document.cookie = "fontcolor=" + color + "; path=/; max-age=31536000";

    document.documentElement.style.setProperty("--fontsize", size + "px");
    document.documentElement.style.setProperty("--fontcolor", color);
});

applyPreferences();
