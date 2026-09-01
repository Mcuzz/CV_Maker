import { toPng, toJpeg } from "html-to-image";

async function exportNode(node: HTMLElement, format: "png" | "jpeg", filename: string) {
  const dataUrl =
    format === "png" ? await toPng(node, { pixelRatio: 2 }) : await toJpeg(node, { quality: 0.95, pixelRatio: 2 });

  const link = document.createElement("a");
  link.download = filename;
  link.href = dataUrl;
  link.click();
}

export const exportAsPNG = (node: HTMLElement, name = "cv") => exportNode(node, "png", `${name}.png`);
export const exportAsJPG = (node: HTMLElement, name = "cv") => exportNode(node, "jpeg", `${name}.jpg`);

// Para PDF reutilizamos el diálogo de impresión nativo del navegador
// (con las reglas @media print en index.css) — cero dependencias extra.
export const exportAsPDF = () => window.print();

export const shareByEmail = (subject: string) => {
  window.location.href = `mailto:?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
    "Adjunto mi CV — generado con CV Builder."
  )}`;
};
