import jsPDF from "jspdf";
import "jspdf-autotable";
import logo from "/Logo1.png";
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
    const pageWidth = doc.internal.pageSize.getWidth();
    const margin = 15;
    let cursorY = 20;

    // Bandeau supérieur
    doc.setFillColor(0, 150, 136);
    doc.rect(0, 0, pageWidth, 40, 'F');

    // Logo + Titre
    try {
        const imgData = await getBase64ImageFromURL(logo);
        doc.addImage(imgData, "PNG", margin, 10, 30, 15);
    } catch (e) {
        console.error("Erreur chargement logo :", e);
    }

    doc.setFontSize(20);
    doc.setTextColor(255);
    doc.setFont("helvetica", "bold");
    doc.text("FACTURE MedTimo", pageWidth / 2, 25, { align: "center" });

    cursorY = 50;

    // Infos client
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
        headStyles: { fillColor: [0, 150, 136], textColor: 255 },
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 45 }, 1: { cellWidth: 'auto' } }
    });

    cursorY = doc.lastAutoTable.finalY + 10;

    // Infos commande
    const fraisLivraison = order.fraisLivraison || 0;
    const totalTTC = Number(order.totalAmount) + Number(fraisLivraison);

    doc.autoTable({
        startY: cursorY,
        theme: "grid",
        head: [["Détails Commande", ""]],
        body: [
            ["Commande #", order.id],
            ["Date", order.orderDate],
            ["Statut", order.statut],
            ["Adresse Livraison", order.adresseLivraison || "N/A"],
            ["Sous-total", `${order.totalAmount.toFixed(2)} DH`],
            ["Frais de livraison", `${fraisLivraison.toFixed(2)} DH`],
            ["Total TTC", `${totalTTC.toFixed(2)} DH`],
        ],
        styles: { halign: "left", fontSize: 11 },
        headStyles: { fillColor: [33, 150, 243], textColor: 255 },
        columnStyles: { 0: { fontStyle: 'bold', cellWidth: 50 }, 1: { cellWidth: 'auto' } }
    });

    cursorY = doc.lastAutoTable.finalY + 10;

    // 🛒 Tableau des articles commandés
    const items = order.items?.map((item) => [
        item.productName,
        item.quantity,
        `${item.price.toFixed(2)} DH`,
        `${(item.price * item.quantity).toFixed(2)} DH`,
    ]) || [];

    if (items.length > 0) {
        doc.autoTable({
            startY: cursorY,
            theme: "grid",
            head: [["Produit", "Quantité", "Prix Unitaire", "Prix Total"]],
            body: items,
            styles: { fontSize: 11 },
            headStyles: { fillColor: [76, 175, 80], textColor: 255 }
        });

        cursorY = doc.lastAutoTable.finalY + 10;
    }

    const pageHeight = doc.internal.pageSize.getHeight();

    // Mentions légales
    doc.setFontSize(9);
    doc.setTextColor(100);
    const mention = "Cette facture est générée électroniquement. Aucun cachet ou signature manuscrite n’est requis.\nLes produits livrés ne peuvent être retournés sans accord préalable de MedTimo.";
    doc.text(mention, margin, pageHeight - 30, { maxWidth: 180 });

    // Signature
    doc.setFontSize(10);
    doc.setTextColor(80);
    doc.text("Signé électroniquement par MedTimo", margin, pageHeight - 15);

    // QR Code
    try {
        const qrData = await QRCode.toDataURL(`https://medtimo.com/commande/${order.id}`);
        doc.addImage(qrData, "PNG", pageWidth - 45, pageHeight - 40, 30, 30);
    } catch (err) {
        console.error("Erreur QRCode :", err);
    }

    doc.save(`facture_commande_${order.id}.pdf`);
};
