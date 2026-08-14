import CloseIcon from "@mui/icons-material/Close";
import Button from "@mui/material/Button";
import Dialog from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import IconButton from "@mui/material/IconButton";

export default function CustomModal({ open, onClose, title = "Add new", children, onSave }) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      slotProps={{
        paper: {
          sx: {
            width: 480,
            borderRadius: "4px",
            bgcolor: "#ffffff",
            boxShadow:
              "0px 5px 5px -3px rgba(0,0,0,0.2), 0px 8px 10px 1px rgba(0,0,0,0.14), 0px 3px 14px 2px rgba(0,0,0,0.12)",
          },
        },
      }}
    >
      {/* Шапка */}
      <DialogTitle
        sx={{
          padding: "20px 24px",
          fontFamily: "Roboto",
          fontWeight: 500,
          fontSize: "20px",
          color: "#343a40",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        {title}
        <IconButton onClick={onClose} size="small" sx={{ color: "rgba(0,0,0,0.54)" }}>
          <CloseIcon sx={{ fontSize: 20 }} />
        </IconButton>
      </DialogTitle>

      {/* Тело */}
      <DialogContent
        sx={{
          padding: "0 24px 8px 24px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}
      >
        {children}
      </DialogContent>

      {/* Низ */}
      <DialogActions
        sx={{
          padding: "16px 24px 24px 24px",
          justifyContent: "flex-start",
          gap: "8px",
        }}
      >
        <Button
          variant="contained"
          onClick={onSave}
          sx={{
            bgcolor: "#2196f3",
            color: "#ffffff",
            fontFamily: "Roboto",
            fontWeight: 500,
            fontSize: "15px",
            lineHeight: "26px",
            letterSpacing: "0.46px",
            textTransform: "uppercase",
            padding: "8px 22px",
            borderRadius: "4px",
            boxShadow: "none",
            "&:hover": { bgcolor: "#1976d2", boxShadow: "none" },
          }}
        >
          SAVE
        </Button>

        <Button
          variant="text"
          onClick={onClose}
          sx={{
            color: "#2196f3",
            fontFamily: "Roboto",
            fontWeight: 500,
            fontSize: "15px",
            lineHeight: "26px",
            letterSpacing: "0.46px",
            textTransform: "uppercase",
            padding: "8px 22px",
          }}
        >
          CANCEL
        </Button>
      </DialogActions>
    </Dialog>
  );
}
