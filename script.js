function upDate(previewPic) {
  console.log("Mouse over event triggered");
  console.log("alt: " + previewPic.alt);
  console.log("src: " + previewPic.src);

  const display = document.getElementById("image");
  display.innerHTML = previewPic.alt;
  display.style.backgroundImage = "url('" + previewPic.src + "')";
}

function undo() {
  const display = document.getElementById("image");
  display.style.backgroundImage = "url('')";
  display.innerHTML = "Hover over an image below to display here.";
}

function addTabFocus() {
  console.log("Page loaded: adding tabindex");
  const images = document.querySelectorAll(".preview");
  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", "0");
  }
}
