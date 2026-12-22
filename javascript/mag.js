const readButtons = document.querySelectorAll(".readBtn");

const pdfModal = document.getElementById("pdfModal");
const pdfViewer = document.getElementById("pdfViewer");
const closeBtn = document.getElementById("closeBtn");


readButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const pdfFile = button.dataset.pdf;

        pdfViewer.src = pdfFile;

        pdfModal.classList.add("active");

    });

});


closeBtn.addEventListener("click", function() {

    pdfModal.classList.remove("active");

    pdfViewer.src = "";

});

/*............donwload button .....................*/

const downloadButtons = document.querySelectorAll(".download-btn");

downloadButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const pdfFile = button.getAttribute("data-pdf");

        const link = document.createElement("a");

        link.href = pdfFile;
        link.download = pdfFile.split("/").pop();

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

    });

});