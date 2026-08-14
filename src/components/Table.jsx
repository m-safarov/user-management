import {
  AccountCircle,
  ArrowUpward,
  Delete,
  Edit,
  Info,
  Lock,
  MoreVert,
  Person,
  Phone,
} from "@mui/icons-material";
import {
  Avatar,
  Box,
  Divider,
  IconButton,
  Menu,
  MenuItem,
  Table as MuiTable,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
const MENU_PAPER_SX = {
  width: 220,
  bgcolor: "#ffffff",
  borderRadius: "4px",
  boxShadow:
    "0px 5px 5px -3px rgba(0,0,0,0.2), 0px 8px 10px 1px rgba(0,0,0,0.14), 0px 3px 14px 2px rgba(0,0,0,0.12)",
};

const MENU_ITEM_SX = {
  padding: "12px 16px",
};

const TEXT_SX = {
  fontFamily: "Roboto",
  fontWeight: 400,
  fontSize: "16px",
  lineHeight: 1.5,
  letterSpacing: "0.15px",
  color: "rgba(0,0,0,0.87)",
};

const ICON_SX = {
  fontSize: 24,
  mr: "32px",
  color: "rgba(0,0,0,0.54)",
};

export default function Table({ users, onDelete, onEdit, onView }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const open = Boolean(anchorEl);
  const handleOpenMenu = (e, user) => {
    setAnchorEl(e.currentTarget);
    setSelectedUser(user);
  };
  const handleCloseMenu = () => {
    setAnchorEl(null);
    setSelectedUser(null);
  };
  return (
    <>
      <TableContainer
        sx={{
          border: "1px solid #d5dbe1",
          borderRadius: "8px",
          bgcolor: "white",
          overflow: "hidden",
        }}
      >
        <MuiTable sx={{ minWidth: 800 }}>
          <TableHead sx={{ bgcolor: "#f8f9fd" }}>
            <TableRow>
              <TableCell
                sx={{
                  color: "#40464c",
                  fontSize: "13px",
                  borderBottom: "1px solid #d5dbe1",
                  py: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Person fontSize="small" sx={{ color: "#8b95a1" }} /> Name
                </Box>
              </TableCell>

              <TableCell
                sx={{
                  color: "#40464c",
                  fontSize: "13px",
                  borderBottom: "1px solid #d5dbe1",
                  py: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Lock fontSize="small" sx={{ color: "#8b95a1" }} /> Город
                </Box>
              </TableCell>

              <TableCell
                sx={{
                  color: "#40464c",
                  fontSize: "13px",
                  borderBottom: "1px solid #d5dbe1",
                  py: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Info fontSize="small" sx={{ color: "#8b95a1" }} /> Status
                  <ArrowUpward sx={{ color: "#8b95a1", fontSize: "16px" }} />
                </Box>
              </TableCell>

              <TableCell
                sx={{
                  color: "#40464c",
                  fontSize: "13px",
                  borderBottom: "1px solid #d5dbe1",
                  py: 2,
                }}
              >
                <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                  <Phone fontSize="small" sx={{ color: "#8b95a1" }} /> Phone
                </Box>
              </TableCell>

              <TableCell sx={{ borderBottom: "1px solid #d5dbe1", width: 60, py: 2 }} />
            </TableRow>
          </TableHead>
          <TableBody>
            {users.map((user) => (
              <TableRow
                key={user.id}
                sx={{
                  height: "94px",
                  bgcolor: "#fbfbfb",
                  "& td": { borderBottom: "1px solid #d5dbe1" },
                  "&:last-child td": { borderBottom: 0 },
                }}
              >
                <TableCell>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar src={user.img} sx={{ width: 60, height: 60 }} />
                    <Box>
                      <Typography sx={{ fontSize: "15px", fontWeight: "bold", color: "#40464c" }}>
                        {user.name}
                      </Typography>
                      <Typography sx={{ fontSize: "12px", color: "#696c71" }}>
                        {user.email}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>

                <TableCell>
                  <Typography sx={{ fontSize: "14px", color: "#40464c" }}>{user.city}</Typography>
                </TableCell>

                <TableCell>
                  <Box
                    component="span"
                    sx={{
                      display: "inline-block",
                      px: "8px",
                      py: "2px",
                      borderRadius: "16px",
                      bgcolor: user.status === "ACTIVE" ? "#259323" : "#748998",
                      color: "white",
                      fontSize: "11px",
                      fontWeight: "bold",
                      textTransform: "uppercase",
                    }}
                  >
                    {user.status}
                  </Box>
                </TableCell>

                <TableCell>
                  <Typography sx={{ fontSize: "14px", fontWeight: "bold", color: "#40464c" }}>
                    {user.phone}
                  </Typography>
                </TableCell>

                <TableCell>
                  <IconButton onClick={(e) => handleOpenMenu(e, user)}>
                    <MoreVert sx={{ color: "#cfd6dc" }} />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </MuiTable>
      </TableContainer>
      {/* ========== Меню — ЯК дона, БЕРУН аз map ========== */}
      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleCloseMenu}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
        slotProps={{
          paper: { sx: MENU_PAPER_SX },
          list: { sx: { padding: "8px 0" } },
        }}
      >
        <MenuItem
          onClick={() => {
            onView(selectedUser);
            handleCloseMenu();
          }}
          sx={MENU_ITEM_SX}
        >
          <AccountCircle sx={ICON_SX} />
          <Typography sx={TEXT_SX}>View profile</Typography>
        </MenuItem>
        <MenuItem
          onClick={() => {
            onEdit(selectedUser);
            handleCloseMenu();
          }}
          sx={MENU_ITEM_SX}
        >
          <Edit sx={ICON_SX} />
          <Typography sx={TEXT_SX}>Edit</Typography>
        </MenuItem>
        <Divider />
        <MenuItem
          onClick={() => {
            onDelete(selectedUser.id);
            handleCloseMenu();
          }}
          sx={MENU_ITEM_SX}
        >
          <Delete sx={{ ...ICON_SX, color: "#ef4444" }} />
          <Typography sx={{ ...TEXT_SX, color: "#ef4444" }}>Delete</Typography>
        </MenuItem>
      </Menu>
    </>
  );
}
