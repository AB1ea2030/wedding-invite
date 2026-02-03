function updateName() {
  const value = document.getElementById("nameInput").value;
  document.getElementById("nameText").innerText =
    value || "فاتي و إبراهيم";
}

function downloadImage() {
  html2canvas(document.getElementById("invite")).then(canvas => {
    const link = document.createElement("a");
    link.download = "دعوة.png";
    link.href = canvas.toDataURL();
    link.click();
  });
}

function downloadPDF() {
  const { jsPDF } = window.jspdf;

  html2canvas(document.getElementById("invite")).then(canvas => {
    const pdf = new jsPDF("p","mm","a4");
    const img = canvas.toDataURL("image/png");
    pdf.addImage(img, "PNG", 15, 20, 180, 0);
    pdf.save("دعوة.pdf");
  });
}
