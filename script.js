
function generateRandomColor() {
    return `hsl(${Math.floor(Math.random() * 360)}, 70%, 50%)`;
}

let container = document.querySelector(".container");
let btn = document.querySelector(".gridgenerator");

btn.addEventListener("click", (e) => {

    let grid = 0;
    while(grid > 100 || grid < 1) {
        grid = prompt("How many grids do you want? Enter a number between 1 and 100");
        if (grid === null) {
            break;
        }
    }

    if(container.firstChild) {
        container.innerHTML = '';
    }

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

    console.log(container);
})

