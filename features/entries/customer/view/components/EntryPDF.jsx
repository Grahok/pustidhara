import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Image,
  Font,
} from "@react-pdf/renderer";

import formatDate from "@/utils/formatDate";

Font.register({
  family: "SolaimanLipi",
  fonts: [
    {
      src: "/fonts/SolaimanLipi_22-02-2012.ttf",
      fontWeight: "normal",
    },
    {
      src: "/fonts/SolaimanLipi_Bold_10-03-12.ttf",
      fontWeight: "bold",
    },
  ],
});

const COLORS = {
  obsidian: "#111827",
  slateDark: "#1e293b",
  slateMid: "#475569",
  slateLight: "#64748b",
  border: "#e2e8f0",
  borderDark: "#cbd5e1",
  surface: "#f8fafc",
  white: "#ffffff",
  accent: "#b45309",
  accentLight: "#fef3c7",
};

const styles = StyleSheet.create({
  page: {
    padding: 16,
    fontSize: 8.5,
    fontFamily: "SolaimanLipi",
    flexDirection: "row",
    backgroundColor: COLORS.white,
    color: COLORS.obsidian,
  },

  half: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: 10,
    flexDirection: "column",
  },

  divider: {
    width: 1,
    borderLeftWidth: 1,
    borderLeftColor: COLORS.borderDark,
    borderStyle: "dashed",
    marginHorizontal: 4,
  },

  // Top Header (ink-efficient, no dark fill)
  headerBanner: {
    borderBottomWidth: 2,
    borderBottomColor: COLORS.obsidian,
    paddingBottom: 8,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },

  brandBlock: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
  },

  logoWrapper: {
    width: 34,
    height: 34,
    marginRight: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  logo: {
    width: 32,
    height: 32,
  },

  brandName: {
    fontSize: 15,
    fontWeight: "bold",
    color: COLORS.obsidian,
    letterSpacing: 0.5,
  },

  brandContact: {
    fontSize: 7.5,
    color: COLORS.slateMid,
    marginTop: 1,
  },

  headerRight: {
    flexShrink: 0,
    alignItems: "flex-end",
    marginLeft: 8,
  },

  copyPill: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 2,
    borderWidth: 1,
    borderColor: COLORS.obsidian,
  },

  copyPillText: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: COLORS.obsidian,
    letterSpacing: 0.4,
  },

  cnNumber: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: "bold",
    color: COLORS.obsidian,
  },

  // Meta Strip (Order Date, Shipping Method, Status)
  metaStrip: {
    flexDirection: "row",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 3,
    paddingVertical: 5,
    paddingHorizontal: 8,
    marginBottom: 8,
    alignItems: "center",
  },

  metaItem: {
    flex: 1,
    minWidth: 0,
  },

  metaItemBorder: {
    borderRightWidth: 1,
    borderRightColor: COLORS.border,
    paddingRight: 6,
    marginRight: 6,
  },

  metaLabel: {
    fontSize: 7,
    color: COLORS.slateLight,
    marginBottom: 1,
  },

  metaValue: {
    fontSize: 8.5,
    fontWeight: "bold",
    color: COLORS.obsidian,
  },

  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 2,
  },

  statusText: {
    fontSize: 7.5,
    fontWeight: "bold",
  },

  // Customer Card
  customerCard: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderLeftWidth: 3,
    borderLeftColor: COLORS.accent,
    borderRadius: 3,
    paddingVertical: 6,
    paddingHorizontal: 8,
    marginBottom: 9,
    backgroundColor: COLORS.white,
  },

  customerHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 3,
  },

  customerTag: {
    fontSize: 7,
    fontWeight: "bold",
    color: COLORS.accent,
    letterSpacing: 0.5,
  },

  customerPhone: {
    fontSize: 8.5,
    fontWeight: "bold",
    color: COLORS.slateDark,
  },

  customerName: {
    fontSize: 10.5,
    fontWeight: "bold",
    color: COLORS.obsidian,
    marginBottom: 2,
  },

  customerAddress: {
    fontSize: 8,
    color: COLORS.slateMid,
    lineHeight: 1.35,
  },

  // Product Table
  tableSection: {
    marginBottom: 8,
  },

  tableHeader: {
    flexDirection: "row",
    borderBottomWidth: 1.5,
    borderBottomColor: COLORS.obsidian,
    paddingBottom: 4,
    paddingHorizontal: 4,
    marginBottom: 2,
  },

  headerText: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: COLORS.slateMid,
  },

  tableRow: {
    flexDirection: "row",
    paddingVertical: 4.5,
    paddingHorizontal: 4,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
    alignItems: "center",
  },

  tableRowAlt: {},

  col0: { width: "7%", textAlign: "left" },
  col1: { width: "39%", textAlign: "left", paddingRight: 4 },
  col2: { width: "10%", textAlign: "center" },
  col3: { width: "14%", textAlign: "right" },
  col4: { width: "14%", textAlign: "right" },
  col5: { width: "16%", textAlign: "right" },

  tableIndex: {
    fontSize: 7.5,
    color: COLORS.slateLight,
  },

  tableCell: {
    fontSize: 8,
    color: COLORS.slateDark,
  },

  tableTotal: {
    fontWeight: "bold",
    color: COLORS.obsidian,
  },

  // Bottom Split: Note (left) + Summary (right)
  bottomSplit: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginTop: 2,
    marginBottom: 8,
  },

  noteBox: {
    flex: 1,
    minWidth: 0,
    marginRight: 10,
    borderWidth: 1,
    borderColor: COLORS.borderDark,
    borderStyle: "dashed",
    borderRadius: 3,
    padding: 6,
  },

  noteLabel: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: COLORS.accent,
    marginBottom: 2,
  },

  noteText: {
    fontSize: 8,
    color: COLORS.slateDark,
    lineHeight: 1.35,
  },

  summaryBox: {
    width: "48%",
    marginLeft: "auto",
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 3,
    overflow: "hidden",
  },

  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 3.5,
    paddingHorizontal: 7,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },

  summaryLabel: {
    fontSize: 8,
    color: COLORS.slateMid,
  },

  summaryValue: {
    fontSize: 8,
    fontWeight: "bold",
    color: COLORS.obsidian,
  },

  grandTotalRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    borderTopWidth: 1.5,
    borderTopColor: COLORS.obsidian,
    paddingVertical: 5,
    paddingHorizontal: 7,
  },

  grandTotalLabel: {
    fontSize: 9,
    fontWeight: "bold",
    color: COLORS.obsidian,
  },

  grandTotalValue: {
    fontSize: 10.5,
    fontWeight: "bold",
    color: COLORS.obsidian,
  },

  // Footer
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: "auto",
  },

  generatedAt: {
    flexShrink: 1,
  },

  generatedAtText: {
    fontSize: 7,
    color: COLORS.slateLight,
  },

  generatedAtValue: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: COLORS.slateDark,
  },

  signature: {
    width: 90,
    flexShrink: 0,
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: COLORS.slateMid,
    paddingTop: 3,
  },

  signatureText: {
    fontSize: 7.5,
    color: COLORS.slateMid,
  },
});

const statusConfig = {
  Pending: { bg: "#fef3c7", color: "#92400e" },
  Confirmed: { bg: "#dbeafe", color: "#1e40af" },
  Shipped: { bg: "#e0f2fe", color: "#075985" },
  Delivered: { bg: "#dcfce7", color: "#166534" },
};

const SITE_NAME = "Pustidhara";
const CONTACT_MOBILE = process.env.NEXT_PUBLIC_CONTACT_MOBILE_NUMBER;
const CONTACT_ADDRESS = process.env.NEXT_PUBLIC_CONTACT_ADDRESS;

// Date formatter
function formatOrderDate(orderDate) {
  if (!orderDate) {
    return "N/A";
  }

  if (typeof orderDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(orderDate)) {
    const [year, month, day] = orderDate.split("-");
    return `${day}/${month}/${year}`;
  }

  const formatted = formatDate(orderDate);

  if (!formatted || formatted === "Invalid Date") {
    return "N/A";
  }

  return formatted;
}

// Generated timestamp (Bangladesh time)
function getGeneratedAt() {
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
    timeZone: "Asia/Dhaka",
  }).format(new Date());
}

// Main PDF component
export default function EntryPDF({ entry }) {
  if (!entry) {
    return null;
  }

  // Calculate once so both copies have the same timestamp
  const generatedAt = getGeneratedAt();

  return (
    <Document>
      <Page size="A4" orientation="landscape" style={styles.page}>
        <EntryPDFContent
          entry={entry}
          isCustomerCopy={true}
          generatedAt={generatedAt}
        />

        <View style={styles.divider} />

        <EntryPDFContent
          entry={entry}
          isCustomerCopy={false}
          generatedAt={generatedAt}
        />
      </Page>
    </Document>
  );
}

// Individual copy component
function EntryPDFContent({ entry, isCustomerCopy, generatedAt }) {
  const status = statusConfig[entry.orderStatus] || {
    bg: "#f3f4f6",
    color: "#374151",
  };

  const orderStatus = String(entry.orderStatus || "Pending");

  const grandTotal =
    Number(entry.subtotal || 0) +
    Number(entry.shippingCustomer || 0) -
    Number(entry.overallDiscount || 0);

  const products = Array.isArray(entry.products) ? entry.products : [];

  const trimmedNote = entry.note == null ? "" : String(entry.note).trim();

  const shouldShowNote =
    entry.addNoteInInvoice === true && trimmedNote.length > 0;

  return (
    <View style={styles.half}>
      {/* Dark Header Banner */}
      <View style={styles.headerBanner}>
        <View style={styles.brandBlock}>
          <View style={styles.logoWrapper}>
            <Image src="/logo.png" style={styles.logo} />
          </View>

          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={styles.brandName}>{SITE_NAME}</Text>

            <Text style={styles.brandContact}>{CONTACT_MOBILE || "N/A"}</Text>

            <Text style={styles.brandContact}>{CONTACT_ADDRESS || "N/A"}</Text>
          </View>
        </View>

        <View style={styles.headerRight}>
          <View style={styles.copyPill}>
            <Text style={styles.copyPillText}>
              {isCustomerCopy ? "CUSTOMER COPY" : "OFFICE COPY"}
            </Text>
          </View>

          {entry.cnNumber && (
            <Text style={styles.cnNumber}>{entry.cnNumber}</Text>
          )}
        </View>
      </View>

      {/* Order Meta Strip */}
      <View style={styles.metaStrip}>
        <View style={[styles.metaItem, styles.metaItemBorder]}>
          <Text style={styles.metaLabel}>Order Date</Text>
          <Text style={styles.metaValue}>
            {formatOrderDate(entry.orderDate)}
          </Text>
        </View>

        <View style={[styles.metaItem, styles.metaItemBorder]}>
          <Text style={styles.metaLabel}>Shipping Method</Text>
          <Text style={styles.metaValue}>{entry.shippingMethod || "N/A"}</Text>
        </View>

        <View style={styles.metaItem}>
          <Text style={styles.metaLabel}>Status</Text>
          <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
            <Text style={[styles.statusText, { color: status.color }]}>
              {orderStatus.charAt(0).toUpperCase() + orderStatus.slice(1)}
            </Text>
          </View>
        </View>
      </View>

      {/* Customer Card */}
      {entry.customer && (
        <View style={styles.customerCard}>
          <View style={styles.customerHeaderRow}>
            <Text style={styles.customerTag}>CUSTOMER</Text>
          </View>

          <Text style={styles.customerName}>
            {entry.customer.name || "N/A"}
          </Text>
          <Text style={styles.customerPhone}>
            {entry.customer.mobileNumber || "N/A"}
          </Text>
          <Text style={styles.customerAddress}>
            {entry.customer.address || "N/A"}
          </Text>
        </View>
      )}

      {/* Product Table */}
      <View style={styles.tableSection}>
        <View style={styles.tableHeader}>
          <Text style={[styles.col0, styles.headerText]}>SL</Text>
          <Text style={[styles.col1, styles.headerText]}>Product</Text>
          <Text style={[styles.col2, styles.headerText]}>Qty</Text>
          <Text style={[styles.col3, styles.headerText]}>Price</Text>
          <Text style={[styles.col4, styles.headerText]}>Discount</Text>
          <Text style={[styles.col5, styles.headerText]}>Total</Text>
        </View>

        {products.map((item, index) => (
          <View
            key={item.id || index}
            style={[styles.tableRow, index % 2 === 1 && styles.tableRowAlt]}
          >
            <Text style={[styles.col0, styles.tableIndex]}>
              {String(index + 1).padStart(2, "0")}
            </Text>

            <Text style={[styles.col1, styles.tableCell]}>
              {item.product?.name || `Product ${index + 1}`}
            </Text>

            <Text style={[styles.col2, styles.tableCell]}>{item.quantity}</Text>

            <Text style={[styles.col3, styles.tableCell]}>
              {item.sellPrice}
            </Text>

            <Text style={[styles.col4, styles.tableCell]}>{item.discount}</Text>

            <Text style={[styles.col5, styles.tableCell, styles.tableTotal]}>
              {item.subtotal}
            </Text>
          </View>
        ))}
      </View>

      {/* Bottom Split: Note + Summary */}
      <View style={styles.bottomSplit}>
        {shouldShowNote && (
          <View style={styles.noteBox}>
            <Text style={styles.noteLabel}>NOTE</Text>
            <Text style={styles.noteText}>{trimmedNote}</Text>
          </View>
        )}

        <View style={styles.summaryBox}>
          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Subtotal</Text>
            <Text style={styles.summaryValue}>{entry.subtotal}</Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Shipping</Text>
            <Text style={styles.summaryValue}>
              {entry.shippingCustomer > 0 ? entry.shippingCustomer : "Free"}
            </Text>
          </View>

          <View style={styles.summaryRow}>
            <Text style={styles.summaryLabel}>Discount</Text>
            <Text style={styles.summaryValue}>{entry.totalDiscount}</Text>
          </View>

          {entry.courierTax > 0 && (
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Courier Tax</Text>
              <Text style={styles.summaryValue}>{entry.courierTax}</Text>
            </View>
          )}

          <View style={styles.grandTotalRow}>
            <Text style={styles.grandTotalLabel}>TOTAL</Text>
            <Text style={styles.grandTotalValue}>{grandTotal}</Text>
          </View>
        </View>
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.generatedAt}>
          <Text style={styles.generatedAtText}>Generated at</Text>
          <Text style={styles.generatedAtValue}>{generatedAt}</Text>
        </View>

        <View style={styles.signature}>
          <Text style={styles.signatureText}>Signature</Text>
        </View>
      </View>
    </View>
  );
}
