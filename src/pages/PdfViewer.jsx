import { useLocation, Navigate } from "react-router-dom";

function PdfViewer() {
  const location = useLocation();
  const pdfUrl = location.state?.pdfUrl;

  // If no URL provided → redirect home
  if (!pdfUrl) {
    return <Navigate to="/" replace />;
  }

  return (
    <div style={{ height: "100vh", width: "100%" }}>
      <iframe
        src={pdfUrl}
        title="PDF Viewer"
        width="100%"
        height="100%"
        style={{ border: "none" }}
      />
    </div>
  );
}

export default PdfViewer;