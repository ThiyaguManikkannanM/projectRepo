import {
  Box,
  Grid,
  Typography,
  TextField,
  IconButton,
  Link,
} from "@mui/material";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

function Footer() {
  return (
    <Box sx={{ background: "#d9d4d4ff", p: 5, mt: 5 }}>
      <Grid container spacing={4}>
        {/* Company Info */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
            COMPANY INFO
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Link href="#" underline="hover" color="inherit">
              About Us
            </Link>
            <Link href="#" underline="hover" color="inherit">
              Latest Posts
            </Link>
            <Link href="#" underline="hover" color="inherit">
              Contact Us
            </Link>
            <Link href="#" underline="hover" color="inherit">
              Shop
            </Link>
          </Box>
        </Grid>

        {/* Help Links */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
            HELP LINKS
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Link href="#" underline="hover" color="inherit">
              Tracking
            </Link>
            <Link href="#" underline="hover" color="inherit">
              Order Status
            </Link>
            <Link href="#" underline="hover" color="inherit">
              Delivery
            </Link>
            <Link href="#" underline="hover" color="inherit">
              Shipping Info
            </Link>
            <Link href="#" underline="hover" color="inherit">
              FAQ
            </Link>
          </Box>
        </Grid>

        {/* Useful Links */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
            USEFUL LINKS
          </Typography>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
            <Link href="#" underline="hover" color="inherit">
              Special Offers
            </Link>
            <Link href="#" underline="hover" color="inherit">
              Gift Cards
            </Link>
            <Link href="#" underline="hover" color="inherit">
              Advertising
            </Link>
            <Link href="#" underline="hover" color="inherit">
              Terms of Use
            </Link>
          </Box>
        </Grid>

        {/* Newsletter */}
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="h6" sx={{ fontWeight: "bold", mb: 2 }}>
            GET IN THE KNOW
          </Typography>
          <Box sx={{ display: "flex", alignItems: "center" }}>
            <TextField
              placeholder="Enter email"
              variant="standard"
              sx={{ flex: 1, mr: 1 }}
            />
            <IconButton color="primary">
              <ArrowForwardIcon />
            </IconButton>
          </Box>
        </Grid>
      </Grid>

      {/* Bottom Footer */}
      <Box
        sx={{
          borderTop: "1px solid #ccc",
          mt: 4,
          pt: 2,
          textAlign: "center",
          color: "gray",
        }}
      >
        <Typography variant="body2">
          © {new Date().getFullYear()} NorthStar eCommerce
        </Typography>
        <Typography variant="body2">
          <Link href="#" underline="hover" color="inherit">
            Privacy Policy
          </Link>{" "}
          |{" "}
          <Link href="#" underline="hover" color="inherit">
            Terms & Conditions
          </Link>
        </Typography>
      </Box>
    </Box>
  );
}

export default Footer;
