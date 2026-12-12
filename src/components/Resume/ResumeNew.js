import React, { useEffect, useRef, useState } from "react";
import { Container, Row, Button } from "react-bootstrap";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import Particle from "../Particle";
import pdf from "../../Assets/Ramesh_Sakhare_Resume.pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `https://cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const [pageCount, setPageCount] = useState(0);
  const [pageWidth, setPageWidth] = useState(0);
  const previewRef = useRef(null);

  useEffect(() => {
    const preview = previewRef.current;
    const measure = () => setPageWidth(Math.min(preview.clientWidth, 960));

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  return (
    <Container fluid className="resume-section portfolio-page">
      <Particle />
      <Container>
        <h1 className="project-heading">My <strong className="purple">Resume</strong></h1>
        <Row className="justify-content-center mx-0">
          <Button href={pdf} download="Ramesh_Sakhare_Resume.pdf" className="w-auto">
            <AiOutlineDownload aria-hidden="true" /> Download CV
          </Button>
        </Row>
        <div ref={previewRef} className="resume">
          {pageWidth > 0 && (
            <Document
              file={pdf}
              onLoadSuccess={({ numPages }) => setPageCount(numPages)}
              error="The preview could not load. Use Download CV to open the PDF."
              className="d-flex flex-column align-items-center gap-3"
            >
              {Array.from({ length: pageCount }, (_, index) => (
                <Page key={index + 1} pageNumber={index + 1} width={pageWidth} />
              ))}
            </Document>
          )}
        </div>
      </Container>
    </Container>
  );
}

export default ResumeNew;
