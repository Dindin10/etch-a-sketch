
function generateRandomColor() {
    return `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`;
}

let container = document.querySelector(".container");

let grid = 16;

for (let i = 0; i < grid; i++) {
    let row = document.createElement("div");
    row.classList = "row";
    for (let j = 0; j < grid; j++) {
        let col = document.createElement("div");
        col.classList = "square";
        col.addEventListener("mousemove", (e) => {
            e.target.style.backgroundColor = generateRandomColor();
        })
        row.appendChild(col);
    }
    container.appendChild(row);
}


