// import { jsPDF } from 'jspdf'
// import autoTable from 'jspdf-autotable'
// import { getItemOptionLabels } from './cartUtils'

// const formatPdfPrice = (amount) =>
//   `Rs. ${Math.round(Number(amount || 0)).toLocaleString('en-IN')}`

// const formatPdfDate = (value) => {
//   if (!value) return '-'
//   return new Date(value).toLocaleDateString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   })
// }

// const getPaymentLabel = (order) => {
//   if (order.paymentMethod === 'cod') return 'Cash on Delivery'
//   if (order.paymentMethod === 'card') return 'Card (Razorpay)'
//   if (order.paymentMethod === 'upi') return 'UPI (Razorpay)'
//   return 'Online Payment (Razorpay)'
// }

// export const downloadOrderInvoice = (order) => {
//   const doc = new jsPDF()
//   const summary = order.summary || {}
//   const address = order.address || {}
//   const grandTotal = summary.total ?? 0
//   const mrpTotal = summary.mrpTotal ?? grandTotal
//   const productDiscount = summary.discount ?? 0
//   const promoDiscount = summary.promoDiscount ?? 0
//   const deliveryFee = summary.deliveryFee ?? 0
//   const taxableTotal = Math.round(grandTotal / 1.12)
//   const totalGst = grandTotal - taxableTotal

//   doc.setFillColor(7, 38, 22)
//   doc.rect(0, 0, 210, 28, 'F')

//   doc.setTextColor(255, 255, 255)
//   doc.setFontSize(20)
//   doc.setFont('helvetica', 'bold')
//   doc.text('ZENVE FASHION', 14, 14)

//   doc.setTextColor(221, 185, 97)
//   doc.setFontSize(9)
//   doc.setFont('helvetica', 'normal')
//   doc.text('PEOPLE  |  PETS  |  TOGETHER', 14, 21)

//   doc.setTextColor(255, 255, 255)
//   doc.setFontSize(14)
//   doc.setFont('helvetica', 'bold')
//   doc.text('TAX INVOICE', 196, 14, { align: 'right' })

//   doc.setFontSize(8.5)
//   doc.setFont('helvetica', 'normal')
//   doc.text('(Original for Recipient)', 196, 20, { align: 'right' })

//   doc.setTextColor(20, 30, 24)
//   doc.setFontSize(9.5)
//   doc.setFont('helvetica', 'bold')
//   doc.text('Sold By:', 14, 38)
//   doc.setFont('helvetica', 'normal')
//   doc.setFontSize(8.5)
//   doc.text('Zenve Fashion Pvt. Ltd.', 14, 43)
//   doc.text('Jayanagar 4th Block, Bengaluru, Karnataka - 560041', 14, 48)
//   doc.text('GSTIN: 29AAACZ1234F1Z5', 14, 53)
//   doc.text('Support: care@zenvefashion.com', 14, 58)

//   doc.setFontSize(9.5)
//   doc.setFont('helvetica', 'bold')
//   doc.text('Invoice Details:', 120, 38)
//   doc.setFont('helvetica', 'normal')
//   doc.setFontSize(8.5)
//   doc.text(`Invoice Number: INV-${order.orderId}`, 120, 43)
//   doc.text(`Order ID: ${order.orderId}`, 120, 48)
//   doc.text(`Order Date: ${formatPdfDate(order.placedAt)}`, 120, 53)
//   doc.text(`Invoice Date: ${formatPdfDate(order.placedAt)}`, 120, 58)
//   doc.text(`Payment Method: ${getPaymentLabel(order)}`, 120, 63)
//   doc.text(
//     `Payment ID: ${order.paymentId || 'Payable on delivery'}`,
//     120,
//     68,
//   )
//   doc.text(
//     `Payment Status: ${
//       order.paymentStatus === 'paid' || order.paymentMethod !== 'cod'
//         ? 'PAID'
//         : 'PENDING (COD)'
//     }`,
//     120,
//     73,
//   )

//   doc.setDrawColor(230, 226, 211)
//   doc.line(14, 78, 196, 78)

//   doc.setFontSize(9.5)
//   doc.setFont('helvetica', 'bold')
//   doc.text('Billing & Shipping Address:', 14, 85)
//   doc.setFont('helvetica', 'normal')
//   doc.setFontSize(8.5)
//   doc.text(address.fullName || '-', 14, 90)
//   const addressLines = doc.splitTextToSize(
//     `${address.addressLine || ''}, ${address.city || ''}, ${address.state || ''} - ${address.pincode || ''}`,
//     120,
//   )
//   doc.text(addressLines, 14, 95)
//   const phoneY = 95 + addressLines.length * 4.5
//   doc.text(`Phone: ${address.phone || '-'}`, 14, phoneY)

//   const tableRows = (order.items || []).map((item, index) => {
//     const unitPrice = item.unitPrice ?? item.price ?? 0
//     const lineTotal = unitPrice * item.quantity
//     const itemTaxable = Math.round(lineTotal / 1.12)
//     const itemGst = lineTotal - itemTaxable
//     const optionsText = getItemOptionLabels(item).join(', ')
//     const description = optionsText ? `${item.name}\n(${optionsText})` : item.name

//     return [
//       index + 1,
//       description,
//       item.quantity,
//       formatPdfPrice(unitPrice),
//       formatPdfPrice(itemTaxable),
//       formatPdfPrice(itemGst),
//       formatPdfPrice(lineTotal),
//     ]
//   })

//   autoTable(doc, {
//     startY: Math.max(phoneY + 7, 110),
//     head: [
//       ['#', 'Item Description', 'Qty', 'Unit Price', 'Taxable', 'GST (12%)', 'Total'],
//     ],
//     body: tableRows,
//     theme: 'grid',
//     headStyles: {
//       fillColor: [7, 38, 22],
//       textColor: [255, 255, 255],
//       fontSize: 8.5,
//       fontStyle: 'bold',
//     },
//     styles: {
//       fontSize: 8.5,
//       cellPadding: 3,
//       textColor: [20, 30, 24],
//     },
//     columnStyles: {
//       0: { cellWidth: 10, halign: 'center' },
//       2: { cellWidth: 14, halign: 'center' },
//       3: { cellWidth: 26, halign: 'right' },
//       4: { cellWidth: 26, halign: 'right' },
//       5: { cellWidth: 24, halign: 'right' },
//       6: { cellWidth: 28, halign: 'right' },
//     },
//     margin: { left: 14, right: 14 },
//   })

//   let summaryY = doc.lastAutoTable.finalY + 10
//   if (summaryY > 235) {
//     doc.addPage()
//     summaryY = 20
//   }

//   const labelX = 128
//   const valueX = 196

//   doc.setFontSize(8.5)
//   doc.setFont('helvetica', 'normal')
//   doc.text('MRP Total:', labelX, summaryY)
//   doc.text(formatPdfPrice(mrpTotal), valueX, summaryY, { align: 'right' })

//   if (productDiscount > 0) {
//     summaryY += 5.5
//     doc.text('Product Discount:', labelX, summaryY)
//     doc.text(`- ${formatPdfPrice(productDiscount)}`, valueX, summaryY, {
//       align: 'right',
//     })
//   }

//   if (promoDiscount > 0) {
//     summaryY += 5.5
//     doc.text(
//       `Promo (${summary.promoCode || 'Applied'}):`,
//       labelX,
//       summaryY,
//     )
//     doc.text(`- ${formatPdfPrice(promoDiscount)}`, valueX, summaryY, {
//       align: 'right',
//     })
//   }

//   summaryY += 5.5
//   doc.text('Delivery Fee:', labelX, summaryY)
//   doc.text(
//     deliveryFee === 0 ? 'FREE' : formatPdfPrice(deliveryFee),
//     valueX,
//     summaryY,
//     { align: 'right' },
//   )

//   summaryY += 5.5
//   doc.text('Total GST (12% included):', labelX, summaryY)
//   doc.text(formatPdfPrice(totalGst), valueX, summaryY, { align: 'right' })

//   summaryY += 4
//   doc.setFillColor(247, 245, 238)
//   doc.rect(labelX - 4, summaryY, 72, 9, 'F')
//   doc.setFont('helvetica', 'bold')
//   doc.setFontSize(10)
//   doc.text('Grand Total:', labelX, summaryY + 6)
//   doc.text(formatPdfPrice(grandTotal), valueX, summaryY + 6, { align: 'right' })

//   const footerY = summaryY + 24
//   doc.setDrawColor(230, 226, 211)
//   doc.line(14, footerY, 196, footerY)
//   doc.setFont('helvetica', 'normal')
//   doc.setFontSize(8)
//   doc.setTextColor(102, 117, 107)
//   doc.text(
//     'This is a computer-generated tax invoice and does not require a physical signature.',
//     105,
//     footerY + 6,
//     { align: 'center' },
//   )
//   doc.text(
//     'Thank you for shopping with Zenve Fashion!',
//     105,
//     footerY + 11,
//     { align: 'center' },
//   )

//   doc.save(`Zenve-Invoice-${order.orderId}.pdf`)
// }

import { brandName, brandTagline } from "../data/brandContent";
import { invoiceConfig } from "../data/invoiceConfig";
import { getItemOptionLabels } from "./cartUtils";

const roundMoney = (value) => Math.round(value * 100) / 100;

const formatPdfPrice = (amount) =>
  `Rs. ${Number(amount || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatPdfDate = (value) => {
  if (!value) return "-";

  return new Date(value).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const getPaymentLabel = (order) => {
  if (order.paymentMethod === "cod") return "Cash on Delivery";
  if (order.paymentMethod === "card") return "Card (Razorpay)";
  if (order.paymentMethod === "upi") return "UPI (Razorpay)";
  return "Online Payment (Razorpay)";
};

const getPaymentStatus = (order) => {
  if (order.paymentStatus === "paid") return "PAID";
  if (order.paymentMethod === "cod") {
    return order.status === "delivered" ? "PAID (COD)" : "PAYABLE ON DELIVERY";
  }
  return "PAID";
};

const buildTaxLine = ({ description, quantity, unitPrice, net, rate }) => {
  const taxable = roundMoney(net / (1 + rate / 100));

  return {
    description,
    quantity,
    unitPrice,
    taxable,
    rate,
    gst: roundMoney(net - taxable),
    net,
  };
};

const buildInvoiceLines = (order) => {
  const items = order.items || [];
  const summary = order.summary || {};
  const promoDiscount = summary.promoDiscount || 0;
  const itemsTotal = items.reduce(
    (sum, item) => sum + (item.unitPrice ?? item.price ?? 0) * item.quantity,
    0,
  );

  const lines = items.map((item) => {
    const unitPrice = item.unitPrice ?? item.price ?? 0;
    const gross = unitPrice * item.quantity;
    const promoShare =
      itemsTotal > 0 ? (gross / itemsTotal) * promoDiscount : 0;
    const optionsText = getItemOptionLabels(item).join(", ");

    return buildTaxLine({
      description: optionsText ? `${item.name}\n(${optionsText})` : item.name,
      quantity: item.quantity,
      unitPrice,
      net: roundMoney(gross - promoShare),
      rate: item.gstRate ?? invoiceConfig.defaultGstRate,
    });
  });

  if (summary.deliveryFee > 0) {
    lines.push(
      buildTaxLine({
        description: "Delivery charges",
        quantity: 1,
        unitPrice: summary.deliveryFee,
        net: summary.deliveryFee,
        rate: invoiceConfig.defaultGstRate,
      }),
    );
  }

  return lines;
};

const isSameState = (first, second) =>
  Boolean(first) &&
  Boolean(second) &&
  first.trim().toLowerCase() === second.trim().toLowerCase();

export const downloadOrderInvoice = async (order) => {
  const [{ jsPDF }, { default: autoTable }] = await Promise.all([
    import("jspdf"),
    import("jspdf-autotable"),
  ]);

  const doc = new jsPDF();
  const summary = order.summary || {};
  const address = order.address || {};
  const lines = buildInvoiceLines(order);

  const grandTotal = roundMoney(lines.reduce((sum, line) => sum + line.net, 0));
  const taxableTotal = roundMoney(
    lines.reduce((sum, line) => sum + line.taxable, 0),
  );
  const totalGst = roundMoney(grandTotal - taxableTotal);
  const isIntraState = isSameState(invoiceConfig.sellerState, address.state);
  const invoiceNumber = `INV-${order.orderId}`;

  doc.setFillColor(7, 38, 22);
  doc.rect(0, 0, 210, 28, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text(brandName.toUpperCase(), 14, 14);

  doc.setTextColor(221, 185, 97);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.text(brandTagline.replace(/·/g, "|").toUpperCase(), 14, 21);

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("TAX INVOICE", 196, 14, { align: "right" });
  doc.setFontSize(8.5);
  doc.setFont("helvetica", "normal");
  doc.text("(Original for Recipient)", 196, 20, { align: "right" });

  doc.setTextColor(20, 30, 24);
  doc.setFontSize(9.5);
  doc.setFont("helvetica", "bold");
  doc.text("Sold By:", 14, 38);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);

  const sellerLines = [
    invoiceConfig.sellerName,
    ...doc.splitTextToSize(invoiceConfig.sellerAddress, 90),
    invoiceConfig.sellerGstin ? `GSTIN: ${invoiceConfig.sellerGstin}` : "",
    invoiceConfig.sellerEmail ? `Support: ${invoiceConfig.sellerEmail}` : "",
  ].filter(Boolean);
  doc.text(sellerLines, 14, 43);

  doc.setFontSize(9.5);
  doc.setFont("helvetica", "bold");
  doc.text("Invoice Details:", 120, 38);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(`Invoice Number: ${invoiceNumber}`, 120, 43);
  doc.text(`Order ID: ${order.orderId}`, 120, 48);
  doc.text(`Order Date: ${formatPdfDate(order.placedAt)}`, 120, 53);
  doc.text(`Payment Method: ${getPaymentLabel(order)}`, 120, 58);
  doc.text(`Payment ID: ${order.paymentId || "-"}`, 120, 63);
  doc.text(`Payment Status: ${getPaymentStatus(order)}`, 120, 68);
  doc.text(`Place of Supply: ${address.state || "-"}`, 120, 73);

  const addressStartY = Math.max(48 + sellerLines.length * 4.5, 80);
  doc.setDrawColor(230, 226, 211);
  doc.line(14, addressStartY, 196, addressStartY);

  doc.setFontSize(9.5);
  doc.setFont("helvetica", "bold");
  doc.text("Billing & Shipping Address:", 14, addressStartY + 7);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);
  doc.text(address.fullName || "-", 14, addressStartY + 12);
  const addressLines = doc.splitTextToSize(
    `${address.addressLine || ""}, ${address.city || ""}, ${address.state || ""} - ${address.pincode || ""}`,
    120,
  );
  doc.text(addressLines, 14, addressStartY + 17);
  const phoneY = addressStartY + 17 + addressLines.length * 4.5;
  doc.text(`Phone: ${address.phone || "-"}`, 14, phoneY);

  autoTable(doc, {
    startY: phoneY + 7,
    head: [
      [
        "#",
        "Description",
        "Qty",
        "Unit Price",
        "Taxable",
        "GST %",
        "GST",
        "Total",
      ],
    ],
    body: lines.map((line, index) => [
      index + 1,
      line.description,
      line.quantity,
      formatPdfPrice(line.unitPrice),
      formatPdfPrice(line.taxable),
      `${line.rate}%`,
      formatPdfPrice(line.gst),
      formatPdfPrice(line.net),
    ]),
    theme: "grid",
    headStyles: {
      fillColor: [7, 38, 22],
      textColor: [255, 255, 255],
      fontSize: 8,
      fontStyle: "bold",
    },
    styles: { fontSize: 8, cellPadding: 2.5, textColor: [20, 30, 24] },
    columnStyles: {
      0: { cellWidth: 8, halign: "center" },
      2: { cellWidth: 10, halign: "center" },
      3: { cellWidth: 24, halign: "right" },
      4: { cellWidth: 24, halign: "right" },
      5: { cellWidth: 12, halign: "center" },
      6: { cellWidth: 22, halign: "right" },
      7: { cellWidth: 26, halign: "right" },
    },
    margin: { left: 14, right: 14 },
  });

  let summaryY = doc.lastAutoTable.finalY + 10;
  if (summaryY > 225) {
    doc.addPage();
    summaryY = 20;
  }

  const labelX = 118;
  const valueX = 196;
  const writeRow = (label, value) => {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8.5);
    doc.text(label, labelX, summaryY);
    doc.text(value, valueX, summaryY, { align: "right" });
    summaryY += 5.5;
  };

  writeRow("MRP Total:", formatPdfPrice(summary.mrpTotal ?? grandTotal));
  if (summary.discount > 0) {
    writeRow("Product Discount:", `- ${formatPdfPrice(summary.discount)}`);
  }
  if (summary.promoDiscount > 0) {
    writeRow(
      `Promo (${summary.promoCode || "Applied"}):`,
      `- ${formatPdfPrice(summary.promoDiscount)}`,
    );
  }
  writeRow("Taxable Value:", formatPdfPrice(taxableTotal));

  if (isIntraState) {
    writeRow("CGST:", formatPdfPrice(totalGst / 2));
    writeRow("SGST:", formatPdfPrice(totalGst / 2));
  } else {
    writeRow("IGST:", formatPdfPrice(totalGst));
  }

  summaryY += 1;
  doc.setFillColor(247, 245, 238);
  doc.rect(labelX - 4, summaryY - 4, 82, 9, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("Grand Total:", labelX, summaryY + 2);
  doc.text(formatPdfPrice(grandTotal), valueX, summaryY + 2, {
    align: "right",
  });

  const footerY = summaryY + 20;
  doc.setDrawColor(230, 226, 211);
  doc.line(14, footerY, 196, footerY);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(102, 117, 107);
  doc.text(
    "This is a computer-generated invoice and does not require a physical signature.",
    105,
    footerY + 6,
    { align: "center" },
  );
  doc.text(`Thank you for shopping with ${brandName}!`, 105, footerY + 11, {
    align: "center",
  });

  doc.save(`Invoice-${order.orderId}.pdf`);
};
