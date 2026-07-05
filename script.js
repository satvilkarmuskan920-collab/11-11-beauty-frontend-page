/* ----- MOBILE MENU TOGGLE ----- */
const menuIcon = document.getElementById("menu-icon");
const nav = document.getElementById("nav");

menuIcon.onclick = () => {
    nav.style.display = nav.style.display === "flex" ? "none" : "flex";
};

/* ----- PRODUCT POPUP MODAL ----- */
const products = document.querySelectorAll(".product");
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitle = document.getElementById("modal-title");
const closeModal = document.getElementById("close-modal");

products.forEach(product => {
    product.addEventListener("click", () => {
        modalImg.src = product.dataset.img;
        modalTitle.innerText = product.dataset.name;
        modal.style.display = "flex";
    });
});

closeModal.onclick = () => {
    modal.style.display = "none";
};

window.onclick = (e) => {
    if (e.target === modal) modal.style.display = "none";
};
