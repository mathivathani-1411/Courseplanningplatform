import "./pages.css";
import { useParams } from "react-router-dom";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function Certificate() {
  const { id } = useParams();

  const userName = localStorage.getItem("userName") || "Student";
  const courseName =
    localStorage.getItem("completedCourse") || `Course ${id}`;
  const issuedDate = new Date().toLocaleDateString();

  const downloadPDF = () => {
    const cert = document.getElementById("certificate-box");
    if (!cert) return;

    html2canvas(cert, { scale: 3 }).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF("landscape", "mm", "a4");
      const width = pdf.internal.pageSize.getWidth();
      const height = pdf.internal.pageSize.getHeight();
      pdf.addImage(imgData, "PNG", 0, 0, width, height);
      pdf.save("Certificate.pdf");
    });
  };

  return (
    <div className="page">
      <h1>Your Certificate</h1>

      <div id="certificate-box" className="certificate-wrapper">
        <div className="certificate-border">
          <h2 className="cert-title">Certificate of Completion</h2>

          <p className="cert-subtext">This is to certify that</p>

          <h1 className="cert-name">{userName}</h1>

          <p className="cert-subtext">has successfully completed the course</p>

          <h2 className="cert-course">{courseName}</h2>

          <p className="cert-date">Issued on: {issuedDate}</p>
        </div>
      </div>

      <button className="cert-download-btn" onClick={downloadPDF}>
        Download Certificate (PDF)
      </button>
    </div>
  );
}
