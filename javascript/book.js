/*...................... PDF READER ......................*/

const bookReadButtons = document.querySelectorAll(".readBtn");

const bookPdfModal = document.getElementById("pdfModal");
const bookPdfViewer = document.getElementById("pdfViewer");
const bookCloseBtn = document.getElementById("bookCloseBtn");

pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";


bookReadButtons.forEach(function (button) {

    button.addEventListener("click", async function () {

        const pdfFile = button.getAttribute("data-pdf");

        if (!pdfFile) return;

        bookPdfModal.classList.add("active");
        document.body.style.overflow = "hidden";

        bookPdfViewer.innerHTML = "Loading PDF...";

        try {

            const pdf = await pdfjsLib.getDocument(pdfFile).promise;

            bookPdfViewer.innerHTML = "";

            for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {

                const page = await pdf.getPage(pageNumber);

                const containerWidth = bookPdfViewer.clientWidth - 20;

                const originalViewport = page.getViewport({ scale: 1 });

                const scale = containerWidth / originalViewport.width;

                const viewport = page.getViewport({ scale: scale });

                const canvas = document.createElement("canvas");
                const context = canvas.getContext("2d");

                canvas.width = viewport.width;
                canvas.height = viewport.height;

                bookPdfViewer.appendChild(canvas);

                await page.render({
                    canvasContext: context,
                    viewport: viewport
                }).promise;

            }

        } catch (error) {

            console.error("PDF loading error:", error);

            bookPdfViewer.innerHTML = "Unable to load PDF.";

        }

    });

});


/* CLOSE PDF */

function closeBookPdf() {

    bookPdfModal.classList.remove("active");

    bookPdfViewer.innerHTML = "";

    document.body.style.overflow = "";

}


bookCloseBtn.addEventListener("click", closeBookPdf);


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
