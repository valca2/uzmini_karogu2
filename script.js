let d = [
    ["https://flagcdn.com/w320/lv.png", "latvija"],
    ["https://flagcdn.com/w320/pl.png", "polija"],
    ["https://flagcdn.com/w320/jp.png", "japāna"],
    ["https://flagcdn.com/w320/it.png", "itālija"]
];
let j = 0;

function p() {
    let atb = document.getElementById("i").value.toLowerCase().trim();
    if (atb == d[j][1]) alert("Pareizi! 🎉");
    else alert("Nepareizi! ❌");
}

function n() {
    j = (j + 1) % d.length;
    // Nomainām attēla avotu (src)
    document.getElementById("k").src = d[j][0];
    document.getElementById("i").value = "";
}