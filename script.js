// ---------- Image gallery (product pages only) ----------
const mainPhoto = document.querySelector("#main-photo");
const thumbNails = document.querySelectorAll(".thumbnails img");

if (mainPhoto) {
    thumbNails.forEach(function (thumb) {
        thumb.addEventListener("click", function () {
            mainPhoto.src = thumb.src;
            mainPhoto.alt = thumb.alt;
            thumbNails.forEach(function (t) { t.classList.remove("active"); });
            thumb.classList.add("active");
        });
    });
}
