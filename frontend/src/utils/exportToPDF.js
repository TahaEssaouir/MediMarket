// utils/exportToPDF.js
import jsPDF from "jspdf";
import "jspdf-autotable";
import logo from "/Logo1.png";

/* -------- Helpers -------- */
const fmtMoney = (v) => {
    const s = Number(v || 0).toLocaleString("fr-FR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });
    return s.replace(/\u202F/g, " ").replace(/\u00A0/g, " ");
};

const getBase64ImageFromURL = async (url) => {
    const res = await fetch(url);
    const blob = await res.blob();
    return new Promise((resolve, reject) => {
        const r = new FileReader();
        r.onloadend = () => resolve(r.result);
        r.onerror = reject;
        r.readAsDataURL(blob);
    });
};

const makeGradientBanner = (w, h, left = "#14b8a6", right = "#0ea5e9") => {
    const c = document.createElement("canvas");
    c.width = Math.max(2, Math.floor(w));
    c.height = Math.max(2, Math.floor(h));
    const g = c.getContext("2d");
    const grd = g.createLinearGradient(0, 0, c.width, 0);
    grd.addColorStop(0, left);
    grd.addColorStop(1, right);
    g.fillStyle = grd;
    g.fillRect(0, 0, c.width, c.height);
    return c.toDataURL("image/png");
};

const drawPill = (doc, x, y, text) => {
    doc.setFillColor(255, 255, 255);
    const padX = 6, padY = 3;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    const textW = doc.getTextWidth(text);
    const w = textW + padX * 2;
    const h = 12 + padY * 2;
    doc.roundedRect(x, y, w, h, 10, 10, "F");
    doc.setTextColor(14, 165, 233);
    doc.text(text, x + padX, y + h - padY - 3.5);
};

/* -------- Export PDF -------- */
export const exportToPDF = async (user, order) => {
    const doc = new jsPDF({ unit: "mm", format: "a4" });
    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();
    const margin = 15;

    // ===== Header =====
    const bannerH = 32;
    const banner = makeGradientBanner(pageWidth, bannerH);
    doc.addImage(banner, "PNG", 0, 0, pageWidth, bannerH);

    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.setTextColor(255, 255, 255);
    doc.text("MediTimo", margin, 16);
    doc.setFontSize(11);
    doc.text("FACTURE", margin, 22);

    drawPill(doc, pageWidth - margin - 48, 6, `Commande #${order?.id ?? ""}`);

    let y = bannerH + 12;

    // ===== Intro =====
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    const nom = user?.fullName ? ` ${user.fullName} ` : " ";
    doc.text(`Commande de${nom},`, margin, y);
    y += 8;
    doc.setFontSize(11);
    doc.text("Voici le récapitulatif de votre commande.", margin, y);
    y += 12;

    // ===== Infos Client =====
    const clientStartY = y;
    doc.autoTable({
        startY: clientStartY,
        theme: "plain",
        styles: { fontSize: 11, cellPadding: 2 },
        head: [["Informations Client", ""]],
        headStyles: { fontStyle: "bold", fillColor: [246, 247, 251], textColor: [15, 23, 42] },
        body: [
            ["Nom", user?.fullName ?? ""],
            ["Email", user?.email ?? ""],
        ],
        columnStyles: { 0: { fontStyle: "bold", cellWidth: 40 } },
        margin: { left: margin, right: margin },
    });
    let tbl = doc.lastAutoTable;
    if (tbl) y = (tbl.finalY ?? clientStartY) + 10;

    // ===== Produits =====
    const rows =
        order?.items?.map((it) => [
            it.productName ?? "",
            String(it.quantity ?? 1),
            `${fmtMoney(it.price)} DH`,
            `${fmtMoney((it.price || 0) * (it.quantity || 1))} DH`,
        ]) ?? [];

    if (rows.length) {
        doc.autoTable({
            startY: y,
            theme: "grid",
            head: [["Produit", "Quantité", "Prix Unitaire", "Prix Total"]],
            body: rows,
            styles: { fontSize: 10 },
            headStyles: { fillColor: [20, 184, 166], textColor: 255 },
            margin: { left: margin, right: margin },
        });
        y = (doc.lastAutoTable?.finalY ?? y) + 6;
    }

    // ===== Montants (CARTE) =====
    const sousTotal = Number(order?.totalAmount || 0);
    const livraison = Number(order?.fraisLivraison || 0);
    const totalTTC  = sousTotal + livraison;

    // Dimensions de la carte
    const cardX = margin;
    const cardY = y;
    const cardW = pageWidth - margin * 2;
    const labelW = Math.min(110, cardW * 0.55);   // colonne labels
    const padX = 8, padY = 8;
    const rowH = 14;                              // hauteur d’une ligne
    const cardH = padY * 2 + rowH * 3;

    // Contour de la carte
    doc.setDrawColor(226, 232, 240);
    doc.setFillColor(255, 255, 255);
    doc.roundedRect(cardX, cardY, cardW, cardH, 4, 4, "S");

    // Zones colorées côté droit (valeurs)
    const valueX = cardX + padX + labelW;
    const valueW = cardW - (valueX - cardX) - padX;

    // Sous-total (bleu très clair)
    doc.setFillColor(238, 242, 255);
    doc.rect(valueX, cardY + padY + 0 * rowH, valueW, rowH, "F");
    // Frais Livraison (jaune pâle)
    doc.setFillColor(254, 249, 195);
    doc.rect(valueX, cardY + padY + 1 * rowH, valueW, rowH, "F");
    // Total TTC (vert pâle)
    doc.setFillColor(220, 252, 231);
    doc.rect(valueX, cardY + padY + 2 * rowH, valueW, rowH, "F");

    // Libellés (colonne gauche)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.setTextColor(71, 85, 105);
    doc.text("Sous-total", cardX + padX, cardY + padY + 5 + 0 * rowH);
    doc.text("Frais Livraison", cardX + padX, cardY + padY + 5 + 1 * rowH);
    doc.setTextColor(17, 24, 39);
    doc.text("Total TTC", cardX + padX, cardY + padY + 5 + 2 * rowH);

    // Valeurs (alignées à droite dans les badges)
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    // Sous-total
    doc.setTextColor(55, 48, 163);
    doc.text(`${fmtMoney(sousTotal)} DH`, valueX + valueW - 2, cardY + padY + 5 + 0 * rowH, { align: "right" });
    // Livraison
    doc.setTextColor(133, 77, 14);
    doc.text(`${fmtMoney(livraison)} DH`, valueX + valueW - 2, cardY + padY + 5 + 1 * rowH, { align: "right" });
    // Total TTC
    doc.setTextColor(22, 101, 52);
    doc.text(`${fmtMoney(totalTTC)} DH`, valueX + valueW - 2, cardY + padY + 5 + 2 * rowH, { align: "right" });

    y = cardY + cardH + 8;

    // ===== Mentions & Signature =====
    doc.setFontSize(9);
    doc.setTextColor(100);
    doc.text(
        "Cette facture est générée électroniquement. Aucun cachet ni signature manuscrite n’est requis.",
        margin,
        pageHeight - 24
    );
    doc.setFontSize(10);
    doc.text("Merci pour votre achat sur MediTimo.", margin, pageHeight - 20);
    doc.setFontSize(11);
    doc.text("Signé électroniquement par MediTimo", margin, pageHeight - 10);

    try {
        const img = await getBase64ImageFromURL(logo);
        doc.addImage(img, "PNG", pageWidth - 40, pageHeight - 28, 25, 12);
    } catch {}

    doc.save(`facture_commande_${order?.id ?? "x"}.pdf`);
};
