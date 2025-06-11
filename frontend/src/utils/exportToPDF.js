import jsPDF from "jspdf";
import "jspdf-autotable";
import logo from "/logo.png";
import QRCode from "qrcode";

const getBase64ImageFromURL = async (url) => {
    const res = await fetch(url);
    const blob = await res.blob();
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onloadend = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(blob);
    });
};

export const exportToPDF = async (user, order) => {
    const doc = new jsPDF();
    const marginX = 15;
    let cursorY = 20;

    try {
        const imgData = await getBase64ImageFromURL(logo);
        doc.addImage(imgData, "PNG", marginX, 10, 30, 15);
        doc.setFontSize(22);
        doc.setTextColor(0, 102, 204);
        doc.text("Facture MediMarket", doc.internal.pageSize.getWidth() / 2, 30, { align: "center" });
    } catch (e) {
        console.error("Erreur chargement logo :", e);
    }

    cursorY = 40;

    doc.autoTable({
        startY: cursorY,
        theme: "grid",
        head: [["Informations Client", ""]],
        body: [
            ["Nom", user.fullName],
            ["Email", user.email],
            ["Téléphone", user.phone],
        ],
        styles: { halign: "left", fontSize: 11 },
        headStyles: { fillColor: [70, 130, 180], textColor: 255 },
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 45 }, 1: { cellWidth: 'auto' } }
    });

    cursorY = doc.lastAutoTable.finalY + 10;

    doc.autoTable({
        startY: cursorY,
        theme: "grid",
        head: [["Détails Commande", ""]],
        body: [
            ["Commande #", order.id],
            ["Date", order.orderDate],
            ["Statut", order.statut],
            ["Adresse Livraison", order.adresseLivraison || "N/A"],
            ["Montant Total", `${order.totalAmount} DH`],
        ],
        styles: { halign: "left", fontSize: 11 },
        headStyles: { fillColor: [0, 150, 136], textColor: 255 },
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 }, 1: { cellWidth: 'auto' } }
    });

    cursorY = doc.lastAutoTable.finalY + 10;

    const rows = (order.ligneCommandes || []).map(item => [
        item.produit.name,
        item.quantite,
        `${item.price.toFixed(2)} DH`,
        `${(item.price * item.quantite).toFixed(2)} DH`,
    ]);

    doc.autoTable({
        head: [["Produit", "Quantité", "Prix U.", "Total"]],
        body: rows,
        startY: cursorY,
        theme: "striped",
        styles: { fontSize: 10, halign: "center" },
        headStyles: { fillColor: [33, 150, 243], textColor: 255 },
    });

    const finalY = doc.lastAutoTable.finalY || cursorY + 20;

    // ✅ Mentions légales + signature + QR
    const pageHeight = doc.internal.pageSize.getHeight();
    doc.setFontSize(9);
    doc.setTextColor(100);
    const mention = "Cette facture est générée électroniquement. Aucun cachet ou signature manuscrite n’est requis.\nLes produits livrés ne peuvent être retournés sans accord préalable de MediMarket.";
    doc.text(mention, marginX, pageHeight - 30, { maxWidth: 180 });

    // Signature électronique
    doc.setFontSize(10);
    doc.setTextColor(80);
    doc.text("Signé électroniquement par MediMarket", marginX, pageHeight - 15);

    // QR Code
    try {
        const qrData = await QRCode.toDataURL(`https://medimarket.com/commande/${order.id}`);
        doc.addImage(qrData, "PNG", doc.internal.pageSize.getWidth() - 45, pageHeight - 40, 30, 30);
    } catch (err) {
        console.error("Erreur QRCode :", err);
    }

    doc.save(`facture_commande_${order.id}.pdf`);
};
