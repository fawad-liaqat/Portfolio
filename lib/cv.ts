/*
 * The CV. The site links to the /cv/ page, which shows the CV as an image
 * first and offers the PDF as a download.
 *
 * To update the CV: replace public/cv/Fawad_Liaqat_CV.pdf with a file of the
 * same name, run `bash scripts/make-cv-image.sh` from the site folder to
 * redraw public/cv/Fawad_Liaqat_CV.png, update CV_IMAGE.alt below if the
 * content changed, and rebuild.
 */

export interface CvLink {
  /** The CV page. Header, phone menu and contact links go here. */
  page: string;
  /** The PDF itself, for the Download button on the CV page. */
  pdf: string;
  /** File name suggested to the browser when downloading. */
  fileName: string;
}

const FILE = "Fawad_Liaqat_CV.pdf";

export function cvLink(): CvLink {
  return { page: "/cv/", pdf: `/cv/${FILE}`, fileName: FILE };
}

/** The rendered first page of the CV. Size matches the PNG from make-cv-image.sh. */
export const CV_IMAGE = {
  src: "/cv/Fawad_Liaqat_CV.png",
  width: 1275,
  height: 1650,
  alt:
    "One page CV. Headline: digital payments and open banking, digital public infrastructure and financial inclusion. " +
    "Sections: professional summary; skills in digital public infrastructure, payments, open banking and embedded finance, product thinking, and data tools; " +
    "selected projects in three groups: the whole system (Pakistan's Digital Public Infrastructure and How Pakistan's DPI Fits Together), the evidence behind it (the Pakistan Open Banking Regulatory Timeline, the Raast Adoption Gap Tracker and The Behavioral Last Mile), and applied to one company (the Neem business architecture team project); " +
    "experience (moderator of an industry panel at FAST NUCES with JazzCash and Jazz product managers, and an AI research internship at Texinity Technologies); " +
    "education and courses (BS Financial Technology at FAST NUCES Islamabad, December 2026, the Oxford Saïd specialization AI in Financial Services, and ISO 20022 Essentials). " +
    "The PDF download has the same content as selectable text.",
};
