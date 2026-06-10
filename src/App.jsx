import { useState, useRef, useCallback } from "react";
import {
  Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Paper, Typography, Box, Chip
} from "@mui/material";

const ROWS = [
  { id: 1, name: "Anna Müller",     role: "Engineering",  status: "Active",   location: "Berlin",    salary: "€92,000" },
  { id: 2, name: "Ben Schneider",   role: "Design",       status: "Active",   location: "München",   salary: "€78,000" },
  { id: 3, name: "Clara Fischer",   role: "Product",      status: "Inactive", location: "Hamburg",   salary: "€85,000" },
  { id: 4, name: "David Wagner",    role: "Engineering",  status: "Active",   location: "Frankfurt", salary: "€98,000" },
  { id: 5, name: "Eva Becker",      role: "Marketing",    status: "Active",   location: "Köln",      salary: "€71,000" },
  { id: 6, name: "Felix Hoffmann",  role: "Engineering",  status: "Active",   location: "Stuttgart", salary: "€95,000" },
  { id: 7, name: "Greta Koch",      role: "Design",       status: "Inactive", location: "Leipzig",   salary: "€74,000" },
  { id: 8, name: "Hans Richter",    role: "Product",      status: "Active",   location: "Dresden",   salary: "€88,000" },
];

const COLUMNS = [
  { id: "name",     label: "Name",       defaultWidth: 180 },
  { id: "role",     label: "Abteilung",  defaultWidth: 150 },
  { id: "status",   label: "Status",     defaultWidth: 110 },
  { id: "location", label: "Standort",   defaultWidth: 140 },
  { id: "salary",   label: "Gehalt",     defaultWidth: 120 },
];

function ResizableHeaderCell({ col, width, onResize }) {
  const isResizing = useRef(false);
  const startX = useRef(0);
  const startWidth = useRef(0);

  const handleMouseDown = useCallback((e) => {
    e.preventDefault();
    isResizing.current = true;
    startX.current = e.clientX;
    startWidth.current = width;

    const handleMouseMove = (e) => {
      if (!isResizing.current) return;
      const delta = e.clientX - startX.current;
      onResize(col.id, Math.max(60, startWidth.current + delta));
    };

    const handleMouseUp = () => {
      isResizing.current = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };

    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
  }, [col.id, width, onResize]);

  return (
    <TableCell
      sx={{
        width,
        minWidth: width,
        maxWidth: width,
        position: "relative",
        padding: "12px 16px",
        fontWeight: 700,
        fontSize: "0.75rem",
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        color: "#6b7280",
        backgroundColor: "#f9fafb",
        borderBottom: "2px solid #e5e7eb",
        whiteSpace: "nowrap",
        overflow: "hidden",
        textOverflow: "ellipsis",
        boxSizing: "border-box",
        userSelect: "none",
      }}
    >
      {col.label}

      {/* Resize handle */}
      <Box
        onMouseDown={handleMouseDown}
        sx={{
          position: "absolute",
          right: 0,
          top: "20%",
          height: "60%",
          width: "4px",
          cursor: "col-resize",
          borderRadius: "2px",
          backgroundColor: "transparent",
          transition: "background-color 0.15s",
          "&:hover": {
            backgroundColor: "#6366f1",
          },
          "&:active": {
            backgroundColor: "#4f46e5",
          },
          // Wider invisible hit area
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0,
            bottom: 0,
            left: "-4px",
            right: "-4px",
          },
        }}
      />
    </TableCell>
  );
}

export default function App() {
  const [colWidths, setColWidths] = useState(
    Object.fromEntries(COLUMNS.map((c) => [c.id, c.defaultWidth]))
  );

  const handleResize = useCallback((colId, newWidth) => {
    setColWidths((prev) => ({ ...prev, [colId]: newWidth }));
  }, []);

  const totalWidth = Object.values(colWidths).reduce((a, b) => a + b, 0);

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundColor: "#f3f4f6",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-start",
        padding: "48px 24px",
        fontFamily: "'Inter', system-ui, sans-serif",
      }}
    >
      {/* Header */}
      <Box sx={{ width: "100%", maxWidth: 960, mb: 4 }}>
        <Typography
          variant="h5"
          sx={{ fontWeight: 800, color: "#111827", letterSpacing: "-0.02em", mb: 0.5 }}
        >
          CSS Table Resizing - Made with ❤️ by Beni with the help of Claude
        </Typography>
        <Typography variant="body2" sx={{ color: "#9ca3af" }}>
          Spalten durch Ziehen am Rand anpassen · {ROWS.length} Einträge
        </Typography>
      </Box>

      {/* Hint bar */}
      <Box
        sx={{
          width: "100%",
          maxWidth: 960,
          mb: 2,
          display: "flex",
          alignItems: "center",
          gap: 1,
          padding: "10px 16px",
          backgroundColor: "#eef2ff",
          borderRadius: "8px",
          border: "1px solid #c7d2fe",
        }}
      >
        <Box
          sx={{
            width: 8, height: 8, borderRadius: "50%",
            backgroundColor: "#6366f1", flexShrink: 0,
          }}
        />
        <Typography variant="caption" sx={{ color: "#4338ca", fontWeight: 500 }}>
          Bewege den Mauszeiger an den rechten Rand einer Spaltenüberschrift und ziehe zum Skalieren
        </Typography>
      </Box>

      {/* Table */}
      <Paper
        elevation={0}
        sx={{
          width: "100%",
          maxWidth: 960,
          border: "1px solid #e5e7eb",
          borderRadius: "12px",
          overflow: "hidden",
        }}
      >
        <TableContainer sx={{ overflowX: "auto" }}>
          <Table sx={{ width: totalWidth, tableLayout: "fixed", borderCollapse: "collapse" }}>
            <TableHead>
              <TableRow>
                {COLUMNS.map((col) => (
                  <ResizableHeaderCell
                    key={col.id}
                    col={col}
                    width={colWidths[col.id]}
                    onResize={handleResize}
                  />
                ))}
              </TableRow>
            </TableHead>

            <TableBody>
              {ROWS.map((row, i) => (
                <TableRow
                  key={row.id}
                  sx={{
                    backgroundColor: i % 2 === 0 ? "#ffffff" : "#fafafa",
                    "&:hover": { backgroundColor: "#f0f4ff" },
                    "&:last-child td": { borderBottom: "none" },
                    transition: "background-color 0.1s",
                  }}
                >
                  {COLUMNS.map((col) => (
                    <TableCell
                      key={col.id}
                      sx={{
                        width: colWidths[col.id],
                        minWidth: colWidths[col.id],
                        maxWidth: colWidths[col.id],
                        padding: "12px 16px",
                        fontSize: "0.875rem",
                        color: col.id === "name" ? "#111827" : "#374151",
                        fontWeight: col.id === "name" ? 600 : 400,
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        borderBottom: "1px solid #f3f4f6",
                        boxSizing: "border-box",
                      }}
                    >
                      {col.id === "status" ? (
                        <Chip
                          label={row[col.id]}
                          size="small"
                          sx={{
                            fontSize: "0.7rem",
                            fontWeight: 600,
                            height: 22,
                            backgroundColor: row[col.id] === "Active" ? "#dcfce7" : "#f3f4f6",
                            color: row[col.id] === "Active" ? "#15803d" : "#6b7280",
                            border: "none",
                          }}
                        />
                      ) : (
                        row[col.id]
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Width debug bar */}
      <Box sx={{ mt: 3, width: "100%", maxWidth: 960, display: "flex", gap: 1, flexWrap: "wrap" }}>
        {COLUMNS.map((col) => (
          <Box
            key={col.id}
            sx={{
              fontSize: "0.7rem",
              color: "#9ca3af",
              backgroundColor: "#fff",
              border: "1px solid #e5e7eb",
              borderRadius: "6px",
              padding: "4px 10px",
              fontFamily: "monospace",
            }}
          >
            {col.label}: <strong style={{ color: "#6366f1" }}>{colWidths[col.id]}px</strong>
          </Box>
        ))}
      </Box>
    </Box>
  );
}
