
/* ================= PDF VIEWER ================= */

const readButtons = document.querySelectorAll(".readBtn");
const pdfModal = document.getElementById("pdfModal");
const pdfPages = document.getElementById("pdfPages");
const closeBtn = document.getElementById("closeBtn");

pdfjsLib.GlobalWorkerOptions.workerSrc =
    "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";

readButtons.forEach(function (button) {

    button.addEventListener("click", async function () {

        const pdfFile = button.dataset.pdf;

        pdfPages.innerHTML = '<div class="pdf-loading">Loading PDF...</div>';
        pdfModal.classList.add("active");

        try {

            const pdf = await pdfjsLib.getDocument(pdfFile).promise;

            pdfPages.innerHTML = "";

            for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber++) {

                const page = await pdf.getPage(pageNumber);

                const originalViewport = page.getViewport({ scale: 1 });

                const availableWidth = pdfPages.clientWidth - 24;

                const scale = availableWidth / originalViewport.width;

                const viewport = page.getViewport({ scale: scale });

                const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);

                const canvas = document.createElement("canvas");

                canvas.className = "pdf-page";

                const context = canvas.getContext("2d");

                canvas.width = viewport.width * pixelRatio;
                canvas.height = viewport.height * pixelRatio;

                canvas.style.width = "100%";
                canvas.style.height = "auto";

                pdfPages.appendChild(canvas);

                await page.render({
                    canvasContext: context,
                    viewport: viewport,
                    transform: pixelRatio !== 1
                        ? [pixelRatio, 0, 0, pixelRatio, 0, 0]
                        : null
                }).promise;

            }

        } catch (error) {

            console.error("PDF error:", error);

            pdfPages.innerHTML =
                '<div class="pdf-error">Unable to load PDF.</div>';

        }

    });

});


/* CLOSE PDF */

function closePdf() {

    pdfModal.classList.remove("active");
    pdfPages.innerHTML = "";

}

closeBtn.addEventListener("click", closePdf);


/* DOWNLOAD BUTTON */

const downloadButtons = document.querySelectorAll(".download-btn");

downloadButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const pdfFile = button.dataset.pdf;

        const link = document.createElement("a");

        link.href = pdfFile;
        link.download = pdfFile.split("/").pop();

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

    });

});
