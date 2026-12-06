import { toPng, toJpeg } from "html-to-image";

const PAGE_WIDTH = 816;
const PAGE_HEIGHT = 1056;

async function exportNode(
  node: HTMLElement,
  format: "png" | "jpeg",
  filename: string
) {
  if (!node) {
    throw new Error("No se encontró el CV para exportar.");
  }

  // Esperamos a que fuentes e imágenes terminen de cargar.
  await document.fonts.ready;

  const images = Array.from(node.querySelectorAll("img"));

  await Promise.all(
    images.map((img) => {
      if (img.complete) return Promise.resolve();

      return new Promise<void>((resolve) => {
        img.addEventListener("load", () => resolve(), { once: true });
        img.addEventListener("error", () => resolve(), { once: true });
      });
    })
  );

  const options = {
    width: PAGE_WIDTH,
    height: PAGE_HEIGHT,

    canvasWidth: PAGE_WIDTH * 2,
    canvasHeight: PAGE_HEIGHT * 2,

    pixelRatio: 1,

    backgroundColor: "#ffffff",

    cacheBust: true,

    style: {
      transform: "none",
      transformOrigin: "top left",
    },
  };

  const dataUrl =
    format === "png"
      ? await toPng(node, options)
      : await toJpeg(node, {
          ...options,
          quality: 0.95,
        });

  const link = document.createElement("a");

  link.download = filename;
  link.href = dataUrl;

  document.body.appendChild(link);
  link.click();
  link.remove();
}

export const exportAsPNG = (
  node: HTMLElement,
  name = "cv"
) => exportNode(node, "png", `${name}.png`);

export const exportAsJPG = (
  node: HTMLElement,
  name = "cv"
) => exportNode(node, "jpeg", `${name}.jpg`);

export const exportAsPDF = () => {
  window.print();
};

export const shareByEmail = (subject: string) => {
  window.location.href = `mailto:?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(
    "Adjunto mi CV — generado con CV Builder."
  )}`;
};