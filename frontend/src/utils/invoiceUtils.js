import { brandName, brandTagline } from "../data/brandContent";
import { invoiceConfig } from "../data/invoiceConfig";
import { getItemOptionLabels } from "./cartUtils";

const roundMoney = (value) =>
  Math.round((Number(value) || 0) * 100) / 100;

const formatPdfPrice = (amount) =>
  `Rs. ${roundMoney(amount).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const formatPdfDate = (value) => {
  if (!value) return "-";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "-";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

// Supports both nested and flat backend address structures.
const getOrderAddress = (order) => {
  const address = order?.address ?? order?.shippingAddress ?? {};

  return {
    fullName:
      address.fullName ??
      address.customerName ??
      order?.customerName ??
      "Customer",

    addressLine1:
      address.addressLine1 ??
      address.addressLine ??
      address.address_line1 ??
      order?.addressLine1 ??
      "",

    addressLine2:
      address.addressLine2 ?? order?.addressLine2 ?? "",

    city: address.city ?? order?.city ?? "",
    state: address.state ?? order?.state ?? "",

    postalCode:
      address.postalCode ??
      address.pincode ??
      address.postal_code ??
      order?.postalCode ??
      "",

    country: address.country ?? order?.country ?? "",
    phone: address.phone ?? order?.customerPhone ?? "",
  };
};

const getPaymentLabel = (order) => {
  const method = String(
    order?.paymentMethod ?? order?.payment_method ?? ""
  ).trim().toLowerCase();

  if (method === "cod") return "Cash on Delivery";
  if (method === "card") return "Card (Razorpay)";
  if (method === "upi") return "UPI (Razorpay)";
  if (method === "razorpay") return "Online Payment (Razorpay)";

  if (!method && (order?.paymentId || order?.gatewayPaymentId)) {
    return "Online Payment (Razorpay)";
  }

  return method
    ? method.replace(/_/g, " ").replace(/\b\w/g, (char) => char.toUpperCase())
    : "Not specified";
};

// Never assume that Razorpay means payment completed.
const getPaymentStatus = (order) => {
  const status = String(
    order?.paymentStatus ?? ""
  ).trim().toUpperCase();

  if (["SUCCESS", "PAID", "CAPTURED"].includes(status)) {
    return "PAID";
  }

  if (["FAILED", "FAILURE"].includes(status)) {
    return "FAILED";
  }

  if (status === "REFUNDED") {
    return "REFUNDED";
  }

  if (status === "PENDING" || !status) {
    return "PENDING";
  }

  return status;
};

// Supports productTitle, selectedColor and selectedSize.
const getItemDescription = (item) => {
  const title =
    item?.productTitle ??
    item?.productName ??
    item?.name ??
    item?.title ??
    "Product";

  let labels = [];

  try {
    labels = getItemOptionLabels(item) ?? [];
  } catch {
    labels = [];
  }

  if (!labels.length) {
    if (item?.selectedColor) {
      labels.push(`Color: ${item.selectedColor}`);
    }

    if (item?.selectedSize) {
      labels.push(`Size: ${item.selectedSize}`);
    }
  }

  return labels.length
    ? `${title}\n(${labels.join(", ")})`
    : title;
};

const buildTaxLine = ({
  description,
  quantity,
  unitPrice,
  net,
  rate,
}) => {
  const safeRate = Number(rate) || 0;
  const taxable = roundMoney(net / (1 + safeRate / 100));

  return {
    description,
    quantity,
    unitPrice: roundMoney(unitPrice),
    taxable,
    rate: safeRate,
    gst: roundMoney(net - taxable),
    net: roundMoney(net),
  };
};

const buildInvoiceLines = (order) => {
  const items = Array.isArray(order?.items)
    ? order.items
    : Array.isArray(order?.orderItems)
      ? order.orderItems
      : [];

  const shipping = roundMoney(
    order?.shippingAmount ??
    order?.summary?.deliveryFee ??
    0
  );

  const lines = items.map((item) => {
    const quantity = Math.max(
      1,
      Number(item?.quantity) || 1
    );

    const unitPrice = roundMoney(
      item?.unitPrice ??
      item?.price ??
      (Number(item?.totalPrice) || 0) / quantity
    );

    const lineTotal = roundMoney(
      item?.totalPrice ?? unitPrice * quantity
    );

    return buildTaxLine({
      description: getItemDescription(item),
      quantity,
      unitPrice,
      net: lineTotal,
      rate:
        item?.gstRate ??
        invoiceConfig.defaultGstRate,
    });
  });

  if (shipping > 0) {
    lines.push(
      buildTaxLine({
        description: "Delivery charges",
        quantity: 1,
        unitPrice: shipping,
        net: shipping,
        rate: invoiceConfig.defaultGstRate,
      })
    );
  }

  return lines;
};

const isSameState = (first, second) =>
  Boolean(first && second) &&
  first.trim().toLowerCase() ===
    second.trim().toLowerCase();

export const downloadOrderInvoice = async (order) => {
  if (!order) {
    throw new Error(
      "Order details are not available for this invoice."
    );
  }

  const [{ jsPDF }, { default: autoTable }] =
    await Promise.all([
      import("jspdf"),
      import("jspdf-autotable"),
    ]);

  const doc = new jsPDF();

  const address = getOrderAddress(order);
  const lines = buildInvoiceLines(order);

  const calculatedTotal = roundMoney(
    lines.reduce((sum, line) => sum + line.net, 0)
  );

  const grandTotal = roundMoney(
    order?.totalAmount ??
    order?.summary?.total ??
    calculatedTotal
  );

  const taxableTotal = roundMoney(
    lines.reduce((sum, line) => sum + line.taxable, 0)
  );

  const totalGst = roundMoney(
    lines.reduce((sum, line) => sum + line.gst, 0)
  );

  const isIntraState = isSameState(
    invoiceConfig.sellerState ?? "",
    address.state
  );

  const orderId =
    order?.orderId ??
    order?.id ??
    order?.orderNumber ??
    "ORDER";

  const invoiceNumber = `INV-${orderId}`;

  const orderDate =
    order?.placedAt ??
    order?.createdAt ??
    order?.orderDate ??
    order?.updatedAt;

  // HEADER
  doc.setFillColor(7, 38, 22);
  doc.rect(0, 0, 210, 28, "F");

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.text(String(brandName).toUpperCase(), 14, 14);

  doc.setTextColor(221, 185, 97);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");

  doc.text(
    String(brandTagline).replace(/·/g, "|").toUpperCase(),
    14,
    21
  );

  doc.setTextColor(255, 255, 255);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("TAX INVOICE", 196, 14, {
    align: "right",
  });

  doc.setFontSize(8.5);
  doc.setFont("helvetica", "normal");
  doc.text("(Original for Recipient)", 196, 20, {
    align: "right",
  });

  // SELLER DETAILS
  doc.setTextColor(20, 30, 24);
  doc.setFontSize(9.5);
  doc.setFont("helvetica", "bold");
  doc.text("Sold By:", 14, 38);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);

  const sellerLines = [
    invoiceConfig.sellerName,
    ...doc.splitTextToSize(
      invoiceConfig.sellerAddress ?? "",
      90
    ),
    invoiceConfig.sellerGstin
      ? `GSTIN: ${invoiceConfig.sellerGstin}`
      : "",
    invoiceConfig.sellerEmail
      ? `Support: ${invoiceConfig.sellerEmail}`
      : "",
  ].filter(Boolean);

  doc.text(sellerLines, 14, 43);

  // INVOICE DETAILS
  doc.setFontSize(9.5);
  doc.setFont("helvetica", "bold");
  doc.text("Invoice Details:", 120, 38);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);

  doc.text(`Invoice Number: ${invoiceNumber}`, 120, 43);
  doc.text(`Order ID: ${orderId}`, 120, 48);
  doc.text(`Order Date: ${formatPdfDate(orderDate)}`, 120, 53);
  doc.text(
    `Invoice Date: ${formatPdfDate(new Date())}`,
    120,
    58
  );
  doc.text(
    `Payment Method: ${getPaymentLabel(order)}`,
    120,
    63
  );
  doc.text(
    `Payment ID: ${
      order?.paymentId ??
      order?.gatewayPaymentId ??
      "-"
    }`,
    120,
    68
  );
  doc.text(
    `Payment Status: ${getPaymentStatus(order)}`,
    120,
    73
  );
  doc.text(
    `Place of Supply: ${address.state || "-"}`,
    120,
    78
  );

  // BILLING AND SHIPPING ADDRESS
  const addressStartY = Math.max(
    48 + sellerLines.length * 4.5,
    85
  );

  doc.setDrawColor(230, 226, 211);
  doc.line(14, addressStartY, 196, addressStartY);

  doc.setFontSize(9.5);
  doc.setFont("helvetica", "bold");
  doc.text(
    "Billing & Shipping Address:",
    14,
    addressStartY + 7
  );

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8.5);

  const addressText = [
    address.fullName,
    address.addressLine1,
    address.addressLine2,
    [
      address.city,
      address.state,
      address.postalCode,
    ].filter(Boolean).join(", "),
    address.country,
  ]
    .filter(Boolean)
    .join("\n") || "Address not available";

  const wrappedAddress = doc.splitTextToSize(
    addressText,
    100
  );

  doc.text(wrappedAddress, 14, addressStartY + 12);

  const phoneY =
    addressStartY +
    12 +
    wrappedAddress.length * 4.5 +
    2;

  doc.text(
    `Phone: ${address.phone || "-"}`,
    14,
    phoneY
  );

  // PRODUCT TABLE
  const tableLines = lines.length
    ? lines
    : [
        {
          description: "Order item details unavailable",
          quantity: 0,
          unitPrice: 0,
          taxable: 0,
          rate: Number(invoiceConfig.defaultGstRate) || 0,
          gst: 0,
          net: 0,
        },
      ];

  autoTable(doc, {
    startY: phoneY + 8,

    head: [[
      "#",
      "Description",
      "Qty",
      "Unit Price",
      "Taxable",
      "GST %",
      "GST",
      "Total",
    ]],

    body: tableLines.map((line, index) => [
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

    styles: {
      fontSize: 8,
      cellPadding: 2.5,
      textColor: [20, 30, 24],
      overflow: "linebreak",
    },

    columnStyles: {
      0: { cellWidth: 8, halign: "center" },
      2: { cellWidth: 10, halign: "center" },
      3: { cellWidth: 24, halign: "right" },
      4: { cellWidth: 24, halign: "right" },
      5: { cellWidth: 12, halign: "center" },
      6: { cellWidth: 22, halign: "right" },
      7: { cellWidth: 26, halign: "right" },
    },

    margin: {
      left: 14,
      right: 14,
    },
  });

  // TOTALS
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
    doc.text(value, valueX, summaryY, {
      align: "right",
    });

    summaryY += 5.5;
  };

  const mrpTotal = roundMoney(
    order?.mrpTotal ??
    order?.summary?.mrpTotal ??
    order?.subtotal ??
    grandTotal
  );

  const discount = roundMoney(
    order?.discountAmount ??
    order?.summary?.discount ??
    0
  );

  writeRow(
    "MRP / Subtotal:",
    formatPdfPrice(mrpTotal)
  );

  if (discount > 0) {
    writeRow(
      "Discount:",
      `- ${formatPdfPrice(discount)}`
    );
  }

  writeRow(
    "Delivery Fee:",
    roundMoney(order?.shippingAmount) === 0
      ? "FREE"
      : formatPdfPrice(order.shippingAmount)
  );

  writeRow(
    "Taxable Value:",
    formatPdfPrice(taxableTotal)
  );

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
  doc.text(
    formatPdfPrice(grandTotal),
    valueX,
    summaryY + 2,
    { align: "right" }
  );

  // FOOTER
  const footerY = summaryY + 20;

  if (footerY > 275) {
    doc.addPage();
  }

  const finalFooterY =
    footerY > 275 ? 20 : footerY;

  doc.setDrawColor(230, 226, 211);
  doc.line(14, finalFooterY, 196, finalFooterY);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(102, 117, 107);

  doc.text(
    "This is a computer-generated invoice and does not require a physical signature.",
    105,
    finalFooterY + 6,
    { align: "center" }
  );

  doc.text(
    `Thank you for shopping with ${brandName}!`,
    105,
    finalFooterY + 11,
    { align: "center" }
  );

  doc.save(`Invoice-${orderId}.pdf`);
};