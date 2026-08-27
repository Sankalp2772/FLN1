import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

export interface WorksheetMetadata {
  title: string;
  topicName: string;
  grade: string;
  schoolName: string;
  studentName?: string;
  rollNo?: string;
  date?: string;
  totalMarks?: number;
}

export async function exportElementToPDF(elementId: string, filename: string = 'FLN_Maths_Worksheet.pdf') {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id ${elementId} not found`);
    window.print();
    return;
  }

  try {
    const canvas = await html2canvas(element, {
      scale: 2, // High resolution for crisp print
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    const imgData = canvas.toDataURL('image/png');
    const pdf = new jsPDF('p', 'mm', 'a4');
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pdfWidth - 20; // 10mm margins on each side
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 10; // top margin

    // Add first page
    pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
    heightLeft -= (pdfHeight - 20);

    // Add subsequent pages if content is long
    while (heightLeft > 0) {
      position = heightLeft - imgHeight + 10;
      pdf.addPage();
      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= (pdfHeight - 20);
    }

    pdf.save(filename);
  } catch (error) {
    console.error('Failed to export PDF via canvas, falling back to print dialog:', error);
    window.print();
  }
}
