import { DarkMode, LightMode, Search } from "@mui/icons-material";
import {
  Box,
  Button,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  TextField,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import CustomModal from "./components/CustomModal";
import Table from "./components/Table";
import UserInfo from "./components/UserInfo";
import { users as items } from "./data/data";

export default function App() {
  const [themeMode, setThemeMode] = useState("light");
  const [statusFilter, setStatusFilter] = useState("All status");
  const [cityFilter, setCityFilter] = useState("All cites");

  // ToggleButtonGroup ду аргумент медиҳад: event ва қимати нав
  const handleThemeChange = (e, newMode) => {
    if (newMode !== null) setThemeMode(newMode);
  };

  //ручной
  const [info, setInfo] = useState(false);
  const [infoUser, setInfoUser] = useState(null);
  const [open, setOpen] = useState(false);
  const [Name, setName] = useState("");
  const [Email, setEmail] = useState("");
  const [img, setImg] = useState("");
  const [Phone, setPhone] = useState("");
  const [City, setCity] = useState("Dushanbe");
  const [status, setStatus] = useState(true);
  const [search, setSearch] = useState("");
  const [editopen, setEditOpen] = useState(false);
  const [editName, setEditName] = useState("");
  const [editEmail, setEditEmail] = useState("");
  const [editimg, setEditImg] = useState("");
  const [editPhone, setEditPhone] = useState("");
  const [editCity, setEditCity] = useState("Dushanbe");
  const [editstatus, setEditStatus] = useState(true);
  const [idx, setIdx] = useState(null);
  const [sort, setSort] = useState("none");
  const [users, setUsers] = useState(items);

  //delete
  const deleteUser = (id) => {
    setUsers(users.filter((el) => el.id !== id));
  };

  //add
  const addUsers = () => {
    const user = {
      id: Date.now(),
      name: Name,
      email: Email,
      city: City,
      status: status ? "ACTIVE" : "INACTIVE",
      phone: Phone,
      img: img,
    };
    setUsers([...users, user]);
    setName("");
    setEmail("");
    setImg("");
    setPhone("");
    setCity("Dushanbe");
    setStatus(true);
    setOpen(false);
  };

  //edit
  const editUser = (item) => {
    setEditOpen(true);
    setEditName(item.name);
    setEditEmail(item.email);
    setEditImg(item.img);
    setEditPhone(item.phone);
    setEditCity(item.city);
    setEditStatus(item.status === "ACTIVE");
    setIdx(item.id);
  };

  const onEditSave = () => {
    setUsers(
      users.map((el) => {
        if (el.id === idx) {
          return {
            ...el,
            name: editName,
            email: editEmail,
            img: editimg,
            phone: editPhone,
            city: editCity,
            status: editstatus ? "ACTIVE" : "INACTIVE",
          };
        }
        return el;
      })
    );
    setEditOpen(false);
  };
  const viewUser = (item) => {
    setInfoUser(item);
    setInfo(true);
  };
  //select
  const filterUser = users.filter((el) => {
    const byName = el.name.toLowerCase().includes(search.toLowerCase());
    const byStatus = statusFilter === "All status" || el.status === statusFilter;
    const byCity = cityFilter === "All cites" || el.city === cityFilter;

    return byName && byStatus && byCity;
  });

  //sort
  const handleSort = () => {
    if (sort === "none") setSort("az");
    else if (sort === "az") setSort("za");
    else setSort("none");
  };

  let showUser = filterUser;
  if (sort === "az") {
    showUser = filterUser.toSorted((a, b) => a.name.localeCompare(b.name));
  }
  if (sort === "za") {
    showUser = filterUser.toSorted((a, b) => b.name.localeCompare(a.name));
  }

  return (
    <Box sx={{ bgcolor: "#ffffff", minHeight: "100vh", p: "24px", fontFamily: "sans-serif" }}>
      {/* Top Bar */}
      <Box sx={{
        display: "flex",
        flexWrap: { xs: "wrap", sm: "nowrap" },
        justifyContent: "space-between",
        alignItems: "center",
        gap: { xs: 2, sm: 0 },
        mb: 3,
      }}>
        <Typography sx={{ fontSize: "22px", color: "#40464c", fontWeight: 500 }}>
          User List
        </Typography>

        <Box sx={{ display: "flex", gap: 2, alignItems: "center" }}>
          <Button
            variant="contained"
            onClick={() => setOpen(true)}
            sx={{
              bgcolor: "#2196f3",
              color: "white",
              textTransform: "uppercase",
              borderRadius: "4px",
              fontWeight: "bold",
              boxShadow: "none",
              "&:hover": { bgcolor: "#1976d2", boxShadow: "none" },
            }}
          >
            + New
          </Button>

          <ToggleButtonGroup
            value={themeMode}
            exclusive
            onChange={handleThemeChange}
            size="small"
            sx={{ height: 36 }}
          >
            <ToggleButton
              value="light"
              sx={{ px: 2, display: "flex", gap: 1, textTransform: "none", fontWeight: 600 }}
            >
              <LightMode fontSize="small" /> LIGHT
            </ToggleButton>
            <ToggleButton
              value="dark"
              sx={{ px: 2, display: "flex", gap: 1, textTransform: "none", fontWeight: 600 }}
            >
              <DarkMode fontSize="small" /> DARK
            </ToggleButton>
          </ToggleButtonGroup>
        </Box>
      </Box>

      {/* Filter Row */}
      <Box sx={{
        display: { xs: "grid", md: "flex" },
        gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
        alignItems: "center",
        gap: 2,
        mb: 4,
      }}>
        <Select
          size="small"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          sx={{ width: { xs: "100%", md: "270px" } }}
        >
          <MenuItem value="All status">All status</MenuItem>
          <MenuItem value="ACTIVE">Active</MenuItem>
          <MenuItem value="INACTIVE">Inactive</MenuItem>
        </Select>

        <Select
          size="small"
          value={cityFilter}
          onChange={(e) => setCityFilter(e.target.value)}
          sx={{ width: { xs: "100%", md: "270px" } }}
        >
          <MenuItem value="All cites">All cites</MenuItem>
          <MenuItem value="Dushanbe">Dushanbe</MenuItem>
          <MenuItem value="Kulob">Kulob</MenuItem>
          <MenuItem value="Bokhtar">Bokhtar</MenuItem>
          <MenuItem value="Khujand">Khujand</MenuItem>
          <MenuItem value="Hisor">Hisor</MenuItem>
        </Select>

        <Button
          variant="contained"
          sx={{
            bgcolor: "#2196f3",
            color: "white",
            textTransform: "uppercase",
            borderRadius: "4px",
            boxShadow: "none",
            fontWeight: "bold",
            px: 3,
            "&:hover": { bgcolor: "#1976d2", boxShadow: "none" },
          }}
          onClick={handleSort}
        >
          {sort === "none" ? "SORT" : sort === "az" ? "А-Я" : "Я-А"}
        </Button>

        <Box sx={{ flexGrow: 1, display: { xs: "none", md: "block" } }} />

        <TextField
          size="small"
          placeholder="Name, email, etc..."
          sx={{ width: { xs: "100%", md: "300px" } }}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          slotProps={{
            input: {
              endAdornment: (
                <InputAdornment position="end">
                  <Search sx={{ color: "#9e9e9e" }} />
                </InputAdornment>
              ),
            },
          }}
        />
      </Box>

      <Table users={showUser} onDelete={deleteUser} onEdit={editUser} onView={viewUser} />

      {/* Панели INFO */}
      <UserInfo
        open={info}
        onClose={() => setInfo(false)}
        user={infoUser}
        onEdit={() => {
          setInfo(false);
          editUser(infoUser);
        }}
        onDelete={() => {
          deleteUser(infoUser.id);
          setInfo(false);
        }}
      />

      {/* Модали EDIT */}
      <CustomModal
        title="Edit user"
        onSave={onEditSave}
        open={editopen}
        onClose={() => setEditOpen(false)}
      >
        <TextField
          value={editimg}
          onChange={(e) => setEditImg(e.target.value)}
          label="Image"
          variant="outlined"
        />
        <TextField
          value={editName}
          onChange={(e) => setEditName(e.target.value)}
          label="Name"
          variant="outlined"
        />
        <TextField
          value={editEmail}
          onChange={(e) => setEditEmail(e.target.value)}
          label="E-mail"
          variant="outlined"
        />
        <FormControl fullWidth>
          <InputLabel id="edit-status-label">Status</InputLabel>
          <Select
            labelId="edit-status-label"
            label="Status"
            value={editstatus}
            onChange={(e) => setEditStatus(e.target.value)}
          >
            <MenuItem value={true}>Active</MenuItem>
            <MenuItem value={false}>Inactive</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel id="edit-city-label">City</InputLabel>
          <Select
            labelId="edit-city-label"
            label="City"
            value={editCity}
            onChange={(e) => setEditCity(e.target.value)}
          >
            <MenuItem value="Dushanbe">Dushanbe</MenuItem>
            <MenuItem value="Kulob">Kulob</MenuItem>
            <MenuItem value="Bokhtar">Bokhtar</MenuItem>
            <MenuItem value="Khujand">Khujand</MenuItem>
            <MenuItem value="Hisor">Hisor</MenuItem>
          </Select>
        </FormControl>
        <TextField
          value={editPhone}
          onChange={(e) => setEditPhone(e.target.value)}
          label="Phone"
          variant="outlined"
        />
      </CustomModal>

      {/* Модали ADD */}
      <CustomModal title="Add user" onSave={addUsers} open={open} onClose={() => setOpen(false)}>
        <TextField
          value={img}
          onChange={(e) => setImg(e.target.value)}
          label="Image"
          variant="outlined"
        />
        <TextField
          value={Name}
          onChange={(e) => setName(e.target.value)}
          label="Name"
          variant="outlined"
        />
        <TextField
          value={Email}
          onChange={(e) => setEmail(e.target.value)}
          label="E-mail"
          variant="outlined"
        />
        <FormControl fullWidth>
          <InputLabel id="add-status-label">Status</InputLabel>
          <Select
            labelId="add-status-label"
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <MenuItem value={true}>Active</MenuItem>
            <MenuItem value={false}>Inactive</MenuItem>
          </Select>
        </FormControl>

        <FormControl fullWidth>
          <InputLabel id="add-city-label">City</InputLabel>
          <Select
            labelId="add-city-label"
            label="City"
            value={City}
            onChange={(e) => setCity(e.target.value)}
          >
            <MenuItem value="Dushanbe">Dushanbe</MenuItem>
            <MenuItem value="Kulob">Kulob</MenuItem>
            <MenuItem value="Bokhtar">Bokhtar</MenuItem>
            <MenuItem value="Khujand">Khujand</MenuItem>
            <MenuItem value="Hisor">Hisor</MenuItem>
          </Select>
        </FormControl>
        <TextField
          value={Phone}
          onChange={(e) => setPhone(e.target.value)}
          label="Phone"
          variant="outlined"
        />
      </CustomModal>
    </Box>
  );
}
