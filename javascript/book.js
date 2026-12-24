/*..........................book read pdf ................................*/


const bookReadButtons = document.querySelectorAll(".readBtn");

const bookPdfModal = document.getElementById("pdfModal");
const bookPdfViewer = document.getElementById("pdfViewer");
const bookCloseBtn = document.getElementById("bookCloseBtn");

/*...............................open pdf........................................*/

bookReadButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const pdfFile = button.getAttribute("data-pdf");

        if (!pdfFile) {
            console.error("PDF file not found.");
            return;
        }

       bookPdfViewer.src =
    "https://docs.google.com/gview?embedded=1&url=" +
    encodeURIComponent(pdfFile);

        bookPdfModal.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


/*...................close pdf ............................*/

function closeBookPdf() {

    bookPdfModal.classList.remove("active");

    bookPdfViewer.src = "";

    document.body.style.overflow = "";

}


/*............................ X BUTTON......................... */

bookCloseBtn.addEventListener("click", function () {

    closeBookPdf();

});

/*..........................click outside .............................*/


bookPdfModal.addEventListener("click", function (event) {

    if (event.target === bookPdfModal) {

        closeBookPdf();

    }

});




document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {

        closeBookPdf();

    }

});


/*.............................download ...............................*/


const bookDownloadButtons = document.querySelectorAll(".download-btn");

bookDownloadButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const pdfFile = button.getAttribute("data-pdf");

        if (!pdfFile) {
            console.error("PDF file not found.");
            return;
        }

        const link = document.createElement("a");

        link.href = pdfFile;
        link.download = pdfFile.split("/").pop();

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

    });

});
