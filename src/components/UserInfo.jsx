import * as React from "react";
import { Drawer, Box, Typography, Avatar, Divider, Button, IconButton } from "@mui/material";
import { Close, LocationOn, Info, Phone, Edit, Delete } from "@mui/icons-material";

export default function UserInfo({ open, onClose, user, onEdit, onDelete }) {
  if (!user) {
    return null;
  }

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: 480,
            bgcolor: "#ffffff",
            padding: "24px",
          },
        },
      }}
    >
      {/* Header */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <IconButton onClick={onClose} sx={{ color: "rgba(0,0,0,0.54)" }} size="small">
          <Close sx={{ fontSize: 24 }} />
        </IconButton>
        <Typography
          sx={{
            fontFamily: "Roboto",
            fontWeight: 500,
            fontSize: 16,
            color: "#40464c",
          }}
        >
          User info
        </Typography>
      </Box>

      {/* Avatar */}
      <Avatar
        src={user.img}
        sx={{
          width: 120,
          height: 120,
          margin: "32px auto 0 auto",
        }}
      />

      {/* Name */}
      <Typography
        sx={{
          textAlign: "center",
          marginTop: "20px",
          fontFamily: "Roboto",
          fontWeight: 500,
          fontSize: 24,
          color: "#40464c",
        }}
      >
        {user.name}
      </Typography>

      {/* Email */}
      <Typography
        sx={{
          textAlign: "center",
          marginTop: "4px",
          fontFamily: "Roboto",
          fontWeight: 400,
          fontSize: 14,
          color: "#696c71",
        }}
      >
        {user.email}
      </Typography>

      <Divider sx={{ marginTop: "28px" }} />

      {/* Row 1: City */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 0",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <LocationOn sx={{ fontSize: 20, color: "#8b95a1" }} />
          <Typography
            sx={{ fontFamily: "Roboto", fontWeight: 400, fontSize: 14, color: "#696c71" }}
          >
            City
          </Typography>
        </Box>
        <Typography sx={{ fontFamily: "Roboto", fontWeight: 400, fontSize: 14, color: "#40464c" }}>
          {user.city}
        </Typography>
      </Box>

      <Divider />

      {/* Row 2: Status */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 0",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Info sx={{ fontSize: 20, color: "#8b95a1" }} />
          <Typography
            sx={{ fontFamily: "Roboto", fontWeight: 400, fontSize: 14, color: "#696c71" }}
          >
            Status
          </Typography>
        </Box>
        <Box
          component="span"
          sx={{
            display: "inline-block",
            padding: "2px 8px",
            borderRadius: "16px",
            bgcolor: user.status === "ACTIVE" ? "#259323" : "#748998",
            color: "#ffffff",
            fontSize: "11px",
            fontWeight: "bold",
            textTransform: "uppercase",
          }}
        >
          {user.status}
        </Box>
      </Box>

      <Divider />

      {/* Row 3: Phone */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 0",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: "12px" }}>
          <Phone sx={{ fontSize: 20, color: "#8b95a1" }} />
          <Typography
            sx={{ fontFamily: "Roboto", fontWeight: 400, fontSize: 14, color: "#696c71" }}
          >
            Phone
          </Typography>
        </Box>
        <Typography sx={{ fontFamily: "Roboto", fontWeight: 400, fontSize: 14, color: "#40464c" }}>
          {user.phone}
        </Typography>
      </Box>

      {/* Buttons */}
      <Box sx={{ display: "flex", gap: "12px", marginTop: "28px" }}>
        <Button
          variant="contained"
          startIcon={<Edit />}
          onClick={onEdit}
          sx={{
            bgcolor: "#2196f3",
            color: "#ffffff",
            fontFamily: "Roboto",
            fontWeight: 500,
            fontSize: 13,
            letterSpacing: "0.46px",
            textTransform: "uppercase",
            padding: "6px 16px",
            borderRadius: "4px",
            boxShadow: "none",
            "&:hover": { bgcolor: "#1976d2", boxShadow: "none" },
          }}
        >
          Edit
        </Button>

        <Button
          variant="outlined"
          startIcon={<Delete />}
          onClick={onDelete}
          sx={{
            color: "#ef4444",
            borderColor: "#ef4444",
            fontFamily: "Roboto",
            fontWeight: 500,
            fontSize: 13,
            letterSpacing: "0.46px",
            textTransform: "uppercase",
            padding: "6px 16px",
            borderRadius: "4px",
            boxShadow: "none",
            "&:hover": { borderColor: "#ef4444", bgcolor: "#fdeaea" },
          }}
        >
          Delete
        </Button>
      </Box>
    </Drawer>
  );
}
