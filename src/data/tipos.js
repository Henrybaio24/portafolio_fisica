import { FileSpreadsheet, FileText, Image as ImageIcon, Presentation } from "lucide-react";

export const TIPOS = {
    pdf: { label: "PDF", Icon: FileText },
    word: { label: "Word", Icon: FileText },
    excel: { label: "Excel", Icon: FileSpreadsheet },
    powerpoint: { label: "PowerPoint", Icon: Presentation },
    imagen: { label: "Imagen", Icon: ImageIcon },
};