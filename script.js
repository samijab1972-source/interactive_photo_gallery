function upDate(previewPic) {

    console.log("upDate function triggered");

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage =
        "url('" + previewPic.src + "')";

    imageDiv.textContent = previewPic.alt;
}


function undo() {

    console.log("undo function triggered");

    let imageDiv = document.getElementById("image");

    imageDiv.style.backgroundImage = "url('')";

    imageDiv.textContent =
        "Hover over or focus on an image below to display it here.";
}


function addTabFocus() {

    console.log("Page loaded - adding tabindex");

    let images = document.querySelectorAll(".gallery img");

    for (let i = 0; i < images.length; i++) {

        images[i].setAttribute("tabindex", "0");

    }

}


window.addEventListener("load", addTabFocus);