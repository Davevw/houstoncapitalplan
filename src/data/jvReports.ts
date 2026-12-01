export interface JVReport {
  id: string;
  title: string;
  supplement: number;
  month: string;
  year: number;
  badge?: string;
  driveId: string;
  htmlFile: string;
  pdfFile?: string;
  docFile?: string;
  subtitle?: string;
}

export const jvReports: JVReport[] = [
  {
    id: "apr-2026",
    title: "ITPH, Houston TX — Monthly Report",
    supplement: 0,
    month: "April",
    year: 2026,
    driveId: "",
    htmlFile: "/assets/jv-report-apr-2026.html",
    subtitle: "April 2026 Monthly Project Report",
  },
  {
    id: "may-2026",
    title: "ITPH, Houston TX — Monthly Report",
    supplement: 8,
    month: "May",
    year: 2026,
    badge: "Final v3",
    driveId: "1ANBHkESoQZZe9NFOJVnY92N9BnBYmTuP",
    htmlFile: "/assets/jv-report-may-2026.html",
    subtitle: "May 2026 — JV Development Status",
  },
  {
    id: "jun-2026",
    title: "ITPH, Houston TX — Monthly Report",
    supplement: 9,
    month: "June",
    year: 2026,
    badge: "Final",
    driveId: "",
    htmlFile: "/assets/jv-report-jun-2026.html",
    subtitle: "June 2026 Monthly Project Report",
  },
  {
    id: "jul-2026",
    title: "ITPH, Houston TX — Monthly Report",
    supplement: 10,
    month: "July",
    year: 2026,
    badge: "Final",
    driveId: "",
    htmlFile: "/assets/jv-report-jul-2026.html",
    pdfFile: "/downloads/ITP_Houston_JV_Report_July_2026.pdf",
    docFile: "/downloads/ITP_Houston_JV_Report_July_2026.doc",
    subtitle: "July 2026 Monthly Project Report",
  },
  {
    id: "aug-2026",
    title: "ITPH, Houston TX — Monthly Report",
    supplement: 11,
    month: "August",
    year: 2026,
    badge: "Final",
    driveId: "",
    htmlFile: "/assets/jv-report-aug-2026.html",
    pdfFile: "/downloads/ITP_Houston_JV_Report_August_2026.pdf",
    docFile: "/downloads/ITP_Houston_JV_Report_August_2026.doc",
    subtitle: "August 2026 Monthly Project Report",
  },
  {
    id: "sep-2026",
    title: "ITPH, Houston TX — Monthly Report",
    supplement: 12,
    month: "September",
    year: 2026,
    badge: "Final",
    driveId: "",
    htmlFile: "/assets/jv-report-sep-2026.html",
    pdfFile: "/downloads/ITP_Houston_JV_Report_September_2026.pdf",
    docFile: "/downloads/ITP_Houston_JV_Report_September_2026.doc",
    subtitle: "September 2026 Monthly Project Report",
  },
  {
    id: "oct-2026",
    title: "ITPH, Houston TX — Monthly Report",
    supplement: 13,
    month: "October",
    year: 2026,
    driveId: "",
    htmlFile: "/assets/jv-report-oct-2026.html",
    pdfFile: "/downloads/ITP_Houston_JV_Report_October_2026.pdf",
    docFile: "/downloads/ITP_Houston_JV_Report_October_2026.doc",
    subtitle: "October 2026 Monthly Project Report",
  },
  {
    id: "nov-2026",
    title: "ITPH, Houston TX — Monthly Report",
    supplement: 14,
    month: "November",
    year: 2026,
    badge: "Current",
    driveId: "",
    htmlFile: "/assets/jv-report-nov-2026.html",
    pdfFile: "/downloads/ITP_Houston_JV_Report_November_2026.pdf",
    subtitle: "November 2026 Monthly Project Report",
  },
];
