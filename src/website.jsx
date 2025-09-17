import { AppBar, Button, Toolbar, Typography, Box } from "@mui/material";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";

function Header() {
  return (
    <AppBar position="static" sx={{ bgcolor: "#26b7e3ff" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        {/* Logo */}
        <Typography variant="h4" sx={{ fontWeight: "bold", color: "black" }}>
          North Star
        </Typography>

        {/* Navigation */}
        <Box sx={{ display: "flex", gap: 4 }}>
          <Button sx={{ fontWeight: "bold", color: "black" }}>HOME</Button>
          <Button sx={{ fontWeight: "bold", color: "black" }}>ABOUT US</Button>
          <Button sx={{ fontWeight: "bold", color: "black" }}>CONTACT</Button>
        </Box>

        {/* Icons */}
        <Box sx={{ display: "flex", gap: 2 }}>
          <AccountBoxIcon sx={{ color: "black" }} />
          <MenuIcon sx={{ color: "black" }} />
          <ShoppingCartIcon sx={{ color: "black" }} />
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
