import { AppBar, Button, Toolbar, Typography, Box } from "@mui/material";
import AccountBoxIcon from "@mui/icons-material/AccountBox";
import MenuIcon from "@mui/icons-material/Menu";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { Link } from "react-router-dom";
import IconButton from "@mui/material/IconButton";
import TwoWheelerIcon from "@mui/icons-material/TwoWheeler";

function Header() {
  return (
    <AppBar position="static" sx={{ bgcolor: "#c3c6c7ff", width: "100%" }}>
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography
          variant="h6"
          sx={{ fontWeight: "bold", color: "#030404ff" }}
        >
          <TwoWheelerIcon
            sx={{ verticalAlign: "middle", fontSize: 50, mr: 2 }}
          />
          Yamaha RX 100
        </Typography>

        <Box sx={{ display: "flex", gap: 4 }}>
          <Button
            component={Link}
            to="/home"
            sx={{ fontWeight: "bold", color: "black" }}
          >
            HOME
          </Button>

          <Button
            component={Link}
            to="/products"
            sx={{ fontWeight: "bold", color: "black" }}
          >
            Products
          </Button>
          <Button
            component={Link}
            to="/about"
            sx={{ fontWeight: "bold", color: "black" }}
          >
            ABOUT US
          </Button>
          <Button
            component={Link}
            to="/contact"
            sx={{ fontWeight: "bold", color: "black" }}
          >
            CONTACT
          </Button>
        </Box>

        <Box sx={{ display: "flex", gap: 2 }}>
          <IconButton component={Link} to="/profile">
            <AccountBoxIcon sx={{ color: "black" }} />
          </IconButton>

          <IconButton component={Link} to="/settings">
            <MenuIcon sx={{ color: "black" }} />
          </IconButton>

          <IconButton component={Link} to="/cart">
            <ShoppingCartIcon sx={{ color: "black" }} />
          </IconButton>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Header;
