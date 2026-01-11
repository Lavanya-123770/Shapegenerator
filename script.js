let count = 1;
let selectedColor = "#4CAF50"; // ✅ default color (green)

function selectColor(color) {
  selectedColor = color;
}

function createShape(type) {
  const num = parseInt(document.getElementById("numInput").value);
  const output = document.getElementById("output");

  if (isNaN(num) || num <= 0) {
    alert("Enter a valid number");
    return;
  }

  for (let i = 0; i < num; i++) {
    let div = document.createElement("div");

    if (type === "triangle") {
      div.classList.add("triangle", "shape");
      div.style.borderBottomColor = selectedColor; // ✅ triangle color

      let span = document.createElement("span");
      span.innerText = count;
      div.appendChild(span);
    } 
    else {
      div.classList.add(type, "shape");
      div.style.backgroundColor = selectedColor; // ✅ FIXED
      div.innerText = count;
    }

    output.appendChild(div);
    count++;
  }
}
