import React, { useMemo, useState } from "react";
import { DataGrid } from "@mui/x-data-grid";
import {
  Avatar,
  Box,
  Chip,
  TextField,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
} from "@mui/material";

import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";

import customers from "../data/customers.json";

function CustomerGrid() {
  const [search, setSearch] = useState("");
  const [segment, setSegment] = useState("All");

  const rows = useMemo(() => {
    return customers.filter((item) => {
      const searchText = search.toLowerCase();

      const searchableText = [
        item.customer,
        item.lastSeen,
        item.orders,
        item.totalSpent,
        item.totalSpent.toFixed
          ? item.totalSpent.toFixed(2)
          : item.totalSpent,
        item.latestPurchase,
        item.segment,
        item.news ? "yes" : "no",
      ]
        .join(" ")
        .toLowerCase();

      const matchSearch = searchableText.includes(searchText);

      const matchSegment =
        segment === "All" || item.segment === segment;

      return matchSearch && matchSegment;
    });
  }, [search, segment]);

  const columns = [
    {
      field: "customer",
      headerName: "Customer",
      flex: 1.5,
      renderCell: (params) => (
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            height: "100%",
          }}
        >
          <Avatar
            src={params.row.avatar}
            alt={params.row.customer}
            sx={{ width: 32, height: 32 }}
          />

          <span
            style={{
              color: "#1976d2",
              fontWeight: 500,
            }}
          >
            {params.row.customer}
          </span>
        </Box>
      ),
    },

    {
      field: "lastSeen",
      headerName: "Last Seen",
      width: 130,
    },

    {
      field: "orders",
      headerName: "Orders",
      width: 90,
      type: "number",
    },

    {
      field: "totalSpent",
      headerName: "Total Spent",
      width: 150,
      renderCell: (params) => (
        <strong>£{Number(params.row.totalSpent).toFixed(2)}</strong>
      ),
    },

    {
      field: "latestPurchase",
      headerName: "Latest Purchase",
      width: 190,
    },

    {
      field: "news",
      headerName: "News",
      width: 90,
      align: "center",
      headerAlign: "center",
      renderCell: (params) =>
        params.row.news ? (
          <CheckCircleIcon color="success" />
        ) : (
          <CancelIcon color="error" />
        ),
    },

    {
      field: "segment",
      headerName: "Segment",
      width: 150,
      renderCell: (params) =>
        params.row.segment ? (
          <Chip
            label={params.row.segment}
            size="small"
            sx={{
              background: "#eeeeee",
              borderRadius: "16px",
            }}
          />
        ) : null,
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          gap: 2,
          mb: 2,
        }}
      >
        <TextField
          label="Search Customer"
          variant="outlined"
          size="small"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ width: 300 }}
        />

        <FormControl size="small" sx={{ width: 180 }}>
          <InputLabel>Segment</InputLabel>

          <Select
            value={segment}
            label="Segment"
            onChange={(e) => setSegment(e.target.value)}
          >
            <MenuItem value="All">All</MenuItem>
            <MenuItem value="Regular">Regular</MenuItem>
            <MenuItem value="VIP">VIP</MenuItem>
          </Select>
        </FormControl>
      </Box>

      <div style={{ height: 650, width: "100%" }}>
        <DataGrid
          rows={rows}
          columns={columns}
          checkboxSelection
          disableRowSelectionOnClick
          pageSizeOptions={[5, 10, 20]}
          initialState={{
            pagination: {
              paginationModel: {
                pageSize: 10,
              },
            },
          }}
        />
      </div>
    </Box>
  );
}

export default CustomerGrid;
