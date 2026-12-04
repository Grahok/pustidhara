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

const styles = StyleSheet.create({
  page: {
    padding: 18,
    fontSize: 8.5,
    fontFamily: "SolaimanLipi",
    flexDirection: "row",
    backgroundColor: "#f8faf8",
  },

  half: {
    flex: 1,
    minWidth: 0,
    paddingHorizontal: 12,
    flexDirection: "column",
  },

  divider: {
    width: 1,
    borderLeftWidth: 1,
    borderLeftColor: "#bdcbc5",
    marginHorizontal: 3,
  },

  // Header
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#1f625b",
  },

  logoSection: {
    flex: 1,
    minWidth: 0,
    flexDirection: "row",
    alignItems: "center",
    paddingBottom: 7,
  },

  logo: {
    width: 34,
    height: 34,
    marginRight: 8,
  },

  brandName: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#173a3a",
  },

  contactSection: {
    marginTop: 2,
    flexShrink: 1,
  },

  contactRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginTop: 1,
  },

  contactLabel: {
    fontSize: 8,
    color: "#596b68",
    flexShrink: 0,
  },

  contactValue: {
    flex: 1,
    minWidth: 0,
    fontSize: 8,
    color: "#294744",
  },

  copySection: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 2,
    backgroundColor: "#1f4d49",
    alignItems: "center",
    justifyContent: "center",
  },

  copyText: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#ffffff",
  },

  copyDetails: {
    flexShrink: 0,
    alignItems: "flex-end",
    marginLeft: 8,
    paddingBottom: 7,
  },

  cnNumber: {
    marginTop: 4,
    fontSize: 16,
    fontWeight: "bold",
    color: "#173a3a",
  },

  // Sections
  section: {
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 12,
    fontWeight: "bold",
    color: "#173a3a",
  },

  infoHeading: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 2,
    marginBottom: 6,
    paddingHorizontal: 6,
    paddingVertical: 5,
    backgroundColor: "#eaf1ed",
  },

  // Customer and delivery information
  infoRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: 2,
  },

  infoLabel: {
    width: 96,
    flexShrink: 0,
    color: "#596b68",
    fontSize: 10,
  },

  infoValue: {
    flex: 1,
    minWidth: 0,
    flexShrink: 1,
    color: "#243e3b",
    fontSize: 10.5,
    lineHeight: 1.5,
  },

  // General rows
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    paddingVertical: 2.5,
  },

  label: {
    flexShrink: 1,
    color: "#596b68",
    fontSize: 8,
  },

  value: {
    flexShrink: 1,
    color: "#243e3b",
    fontSize: 8.5,
    textAlign: "right",
  },

  // Modern product table
  table: {
    marginTop: 5,
    marginBottom: 8,
    overflow: "hidden",
    borderRadius: 5,
    borderWidth: 1,
    borderColor: "#dce7e1",
    backgroundColor: "#ffffff",
  },

  tableHeader: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#1f4d49",
    paddingVertical: 8,
    paddingHorizontal: 7,
  },

  tableRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    minHeight: 29,
    paddingVertical: 7,
    paddingHorizontal: 7,
    borderBottomWidth: 1,
    borderBottomColor: "#edf2ef",
  },

  tableRowAlt: {
    backgroundColor: "#f5f8f6",
  },

  // Table columns
  col0: {
    width: "5%",
    flexShrink: 0,
    textAlign: "center",
  },

  col1: {
    width: "37%",
    minWidth: 0,
    flexShrink: 1,
    paddingRight: 3,
  },

  col2: {
    width: "9%",
    flexShrink: 1,
    textAlign: "center",
  },

  col3: {
    width: "15%",
    minWidth: 0,
    flexShrink: 1,
    textAlign: "right",
    paddingRight: 3,
  },

  col4: {
    width: "17%",
    minWidth: 0,
    flexShrink: 1,
    textAlign: "right",
    paddingRight: 3,
  },

  col5: {
    width: "17%",
    minWidth: 0,
    flexShrink: 1,
    textAlign: "right",
  },

  headerText: {
    fontWeight: "bold",
    fontSize: 7.5,
    color: "#ffffff",
    flexShrink: 1,
    minWidth: 0,
  },

  tableCell: {
    fontSize: 8,
    color: "#294744",
    flexShrink: 1,
    minWidth: 0,
    lineHeight: 1.4,
  },

  tableIndex: {
    fontSize: 7.5,
    color: "#84958e",
  },

  tableTotal: {
    fontWeight: "bold",
    color: "#173a3a",
  },

  tableFooter: {
    backgroundColor: "#eaf1ed",
    paddingVertical: 6,
    paddingHorizontal: 7,
    borderTopWidth: 1,
    borderTopColor: "#d5e2da",
  },

  // Grand total
  totalSection: {
    marginTop: 3,
    paddingTop: 5,
    paddingHorizontal: 6,
    borderTopWidth: 1,
    borderTopColor: "#1f625b",
    backgroundColor: "#eaf1ed",
  },

  totalLabel: {
    fontSize: 9,
    fontWeight: "bold",
    color: "#173a3a",
  },

  totalValue: {
    fontSize: 10,
    fontWeight: "bold",
    color: "#173a3a",
  },

  // Order status
  statusBadge: {
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    alignSelf: "flex-start",
  },

  statusText: {
    fontSize: 7.5,
    fontWeight: "bold",
  },

  // Order note
  noteSection: {
    marginBottom: 10,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: "#dce7e1",
    backgroundColor: "#f5f8f6",
  },

  noteLabel: {
    fontSize: 8,
    fontWeight: "bold",
    color: "#173a3a",
    marginBottom: 2,
  },

  noteText: {
    fontSize: 8.5,
    color: "#243e3b",
    lineHeight: 1.4,
  },

  // Footer
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-end",
    marginTop: "auto",
    marginBottom: 6,
  },

  generatedAt: {
    paddingTop: 4,
    alignSelf: "flex-start",
    borderTopWidth: 1,
    borderTopColor: "#9bada6",
    flexShrink: 1,
  },

  generatedAtText: {
    fontSize: 7,
    color: "#84958e",
  },

  generatedAtValue: {
    fontSize: 7.5,
    fontWeight: "bold",
    color: "#294744",
  },

  signature: {
    paddingTop: 4,
    width: 82,
    flexShrink: 0,
    alignSelf: "flex-end",
    alignItems: "center",
    borderTopWidth: 1,
    borderTopColor: "#9bada6",
  },

  signatureText: {
    fontSize: 8,
    color: "#596b68",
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

  if (
    typeof orderDate === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(orderDate)
  ) {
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
      <Page
        size="A4"
        orientation="landscape"
        style={styles.page}
      >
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
function EntryPDFContent({
  entry,
  isCustomerCopy,
  generatedAt,
}) {
  const status = statusConfig[entry.orderStatus] || {
    bg: "#f3f4f6",
    color: "#374151",
  };

  const orderStatus = String(entry.orderStatus || "Pending");

  const grandTotal =
    Number(entry.subtotal || 0) +
    Number(entry.shippingCustomer || 0) -
    Number(entry.overallDiscount || 0);

  const products = Array.isArray(entry.products)
    ? entry.products
    : [];

  const trimmedNote =
    entry.note == null ? "" : String(entry.note).trim();

  const shouldShowNote =
    entry.addNoteInInvoice === true && trimmedNote.length > 0;

  return (
    <View style={styles.half}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoSection}>
          <Image src="/logo.png" style={styles.logo} />

          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={styles.brandName}>
              {SITE_NAME}
            </Text>

            <View style={styles.contactSection}>
              <View style={styles.contactRow}>
                <Text style={styles.contactLabel}>
                  Mobile:{" "}
                </Text>

                <Text style={styles.contactValue}>
                  {CONTACT_MOBILE || "N/A"}
                </Text>
              </View>

              <View style={styles.contactRow}>
                <Text style={styles.contactLabel}>
                  Address:{" "}
                </Text>

                <Text style={styles.contactValue}>
                  {CONTACT_ADDRESS || "N/A"}
                </Text>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.copyDetails}>
          <View style={styles.copySection}>
            <Text style={styles.copyText}>
              {isCustomerCopy
                ? "Customer Copy"
                : "Office Copy"}
            </Text>
          </View>

          {entry.cnNumber && (
            <Text style={styles.cnNumber}>
              {entry.cnNumber}
            </Text>
          )}
        </View>
      </View>

      {/* Customer and Delivery Information */}
      <View style={styles.section}>
        <View style={styles.infoHeading}>
          <Text style={styles.sectionTitle}>
            Customer & Delivery Information
          </Text>

          <View
            style={[
              styles.statusBadge,
              { backgroundColor: status.bg },
            ]}
          >
            <Text
              style={[
                styles.statusText,
                { color: status.color },
              ]}
            >
              {orderStatus.charAt(0).toUpperCase() +
                orderStatus.slice(1)}
            </Text>
          </View>
        </View>

        {entry.customer && (
          <>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>
                Name:
              </Text>

              <Text style={styles.infoValue}>
                {entry.customer.name || "N/A"}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>
                Phone:
              </Text>

              <Text style={styles.infoValue}>
                {entry.customer.mobileNumber || "N/A"}
              </Text>
            </View>

            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>
                Address:
              </Text>

              <Text style={styles.infoValue}>
                {entry.customer.address || "N/A"}
              </Text>
            </View>
          </>
        )}

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>
            Shipping Method:
          </Text>

          <Text style={styles.infoValue}>
            {entry.shippingMethod || "N/A"}
          </Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>
            Order Date:
          </Text>

          <Text style={styles.infoValue}>
            {formatOrderDate(entry.orderDate)}
          </Text>
        </View>
      </View>

      {/* Product Table */}
      <View style={styles.section}>
        <View style={styles.table}>
          {/* Table Header */}
          <View style={styles.tableHeader}>
            <Text style={[styles.col0, styles.headerText]}>
              SL
            </Text>

            <Text style={[styles.col1, styles.headerText]}>
              Product
            </Text>

            <Text style={[styles.col2, styles.headerText]}>
              Qty
            </Text>

            <Text style={[styles.col3, styles.headerText]}>
              Price
            </Text>

            <Text style={[styles.col4, styles.headerText]}>
              Discount
            </Text>

            <Text style={[styles.col5, styles.headerText]}>
              Total
            </Text>
          </View>

          {/* Table Rows */}
          {products.map((item, index) => (
            <View
              key={item.id || index}
              style={[
                styles.tableRow,
                index % 2 === 1 && styles.tableRowAlt,
              ]}
            >
              <Text style={[styles.col0, styles.tableIndex]}>
                {String(index + 1).padStart(2, "0")}
              </Text>

              <Text style={[styles.col1, styles.tableCell]}>
                {item.product?.name ||
                  `Product ${index + 1}`}
              </Text>

              <Text style={[styles.col2, styles.tableCell]}>
                {item.quantity}
              </Text>

              <Text style={[styles.col3, styles.tableCell]}>
                {item.sellPrice}
              </Text>

              <Text style={[styles.col4, styles.tableCell]}>
                {item.discount}
              </Text>

              <Text
                style={[
                  styles.col5,
                  styles.tableCell,
                  styles.tableTotal,
                ]}
              >
                {item.subtotal}
              </Text>
            </View>
          ))}
        </View>

        {/* Order Summary */}
        <View style={styles.row}>
          <Text style={styles.label}>
            Subtotal
          </Text>

          <Text style={styles.value}>
            {entry.subtotal}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>
            Shipping Charge
          </Text>

          <Text style={styles.value}>
            {entry.shippingCustomer > 0
              ? entry.shippingCustomer
              : "Free"}
          </Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>
            Total Discount
          </Text>

          <Text style={styles.value}>
            {entry.totalDiscount}
          </Text>
        </View>

        {entry.courierTax > 0 && (
          <View style={styles.row}>
            <Text style={styles.label}>
              Courier Tax
            </Text>

            <Text style={styles.value}>
              {entry.courierTax}
            </Text>
          </View>
        )}

        <View style={[styles.row, styles.totalSection]}>
          <Text style={styles.totalLabel}>
            Total
          </Text>

          <Text style={styles.totalValue}>
            {grandTotal}
          </Text>
        </View>
      </View>

      {/* Order Note */}
      {shouldShowNote && (
        <View style={styles.noteSection}>
          <Text style={styles.noteLabel}>
            Note:
          </Text>

          <Text style={styles.noteText}>
            {trimmedNote}
          </Text>
        </View>
      )}

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.generatedAt}>
          <Text style={styles.generatedAtText}>
            Generated at
          </Text>

          <Text style={styles.generatedAtValue}>
            {generatedAt}
          </Text>
        </View>

        <View style={styles.signature}>
          <Text style={styles.signatureText}>
            Signature
          </Text>
        </View>
      </View>
    </View>
  );
}
