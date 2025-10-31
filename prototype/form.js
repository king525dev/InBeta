const dragDropArea = document.getElementById("drag-drop-area");
const fileInput = document.getElementById("file-input");

dragDropArea.addEventListener("dragover", (event) => {
     event.preventDefault();
     event.stopPropagation();
     dragDropArea.style.backgroundColor = "#333"; // small visual feedback
});

dragDropArea.addEventListener("dragleave", (event) => {
     event.preventDefault();
     dragDropArea.style.backgroundColor = "transparent";
});

dragDropArea.addEventListener("drop", (event) => {
     event.preventDefault();
     event.stopPropagation();
     dragDropArea.style.backgroundColor = "transparent";

     const file = event.dataTransfer.files[0];
     if (file && file.type === "text/markdown") {
          readMarkdownFile(file);
     } else {
          alert("Please drop a valid markdown (.md) file.");
     }
});

// 👇 New functionality: open file dialog when user clicks the box
dragDropArea.addEventListener("click", () => {
     fileInput.click();
});

fileInput.addEventListener("change", (event) => {
     const file = event.target.files[0];
     if (file && file.type === "text/markdown") {
          readMarkdownFile(file);
     } else {
          alert("Please select a valid markdown (.md) file.");
     }
});

// 🔍 Shared function to read markdown and fill fields
function readMarkdownFile(file) {
     const reader = new FileReader();

     reader.onload = function (event) {
          const content = event.target.result;
          const lines = content.split('\n');

          // First non-empty line is used as title
          const firstNonEmpty = lines.find(line => line.trim().length > 0) || "Untitled Article";
          document.getElementById("title").value = firstNonEmpty.trim();

          // The rest becomes the content
          const rest = lines.slice(lines.indexOf(firstNonEmpty) + 1).join('\n');
          document.getElementById("content").value = rest.trim();
     };

     reader.readAsText(file);
}

// Opens an external markdown editor in a new tab
function openMdEditor() {
     window.open("https://stackedit.io/app", "_blank");
}
