const itemsPerPage = 8;
let currentPage = 1;

const menuItems = document.querySelectorAll(".menu_img");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const pageInfo = document.getElementById("pageInfo");

const totalPages = Math.ceil(menuItems.length / itemsPerPage);

function showPage(page) {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;

    menuItems.forEach((item, index) => {
        item.style.display =
            index >= start && index < end ? "block" : "none";
    });

    pageInfo.textContent = `Page ${page} of ${totalPages}`;
    prevBtn.disabled = page === 1;
    nextBtn.disabled = page === totalPages;
}

prevBtn.onclick = () => {
    currentPage--;
    showPage(currentPage);
};

nextBtn.onclick = () => {
    currentPage++;
    showPage(currentPage);
};

showPage(currentPage);


const menuItems1 = document.querySelectorAll(".menu_img1");
const prevBtn1 = document.getElementById("prev1");
const nextBtn1 = document.getElementById("next1");
const pageInfo1 = document.getElementById("pageInfo1");
const totalPages1 = Math.ceil(menuItems1.length / itemsPerPage);

function showPage1(page) {
    const start = (page - 1) * itemsPerPage;
    const end = start + itemsPerPage;       

    menuItems1.forEach((item, index) => {
        item.style.display =
            index >= start && index < end ? "block" : "none";
    });

    pageInfo1.textContent = `Page ${page} of ${totalPages1}`;
    prevBtn1.disabled = page === 1;
    nextBtn1.disabled = page === totalPages1;
}

prevBtn1.onclick = () => {
    currentPage--;
    showPage1(currentPage);
};

nextBtn1.onclick = () => {
    currentPage++;
    showPage1(currentPage);
};

showPage1(currentPage);
