const input = document.getElementById("input");
const btn = document.getElementById("btn");
const list = document.getElementById("list");

btn.addEventListener("click", function () {
    if (input.value === "") {
        return;
    }

    const item = document.createElement("div");
    item.className = "item";

    const text = document.createElement("span");
    text.textContent = "🛒 " + input.value;

    text.addEventListener("click", function () {
        item.classList.toggle("done");
    });

    const del = document.createElement("button");
    del.textContent = "❌";
    del.className = "delete";

    del.addEventListener("click", function () {
        item.remove();
    });

    item.append(text);
    item.append(del);

    list.append(item);

    input.value = "";
});