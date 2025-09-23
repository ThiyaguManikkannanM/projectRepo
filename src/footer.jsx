import { Box, Container, Grid, Link, Typography } from "@mui/material";

function Footer() {
  return (
    <Box
      sx={{
        bgcolor: "gray",
        color: "black",
        mt: 4,
        py: 3,
      }}
      component="footer"
    >
      <Container maxWidth="lg">
        <Grid
          container
          spacing={4}
          display={"flex"}
          justifyContent={"space-between"}
        >
          <Grid item xs={12} sm={6} md={4}>
            <Typography variant="h6" gutterBottom>
              COMPANY INFO
            </Typography>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Link href="/" color="inherit" underline="hover">
                Home
              </Link>
              <Link href="/products" color="inherit" underline="hover">
                Products
              </Link>
              <Link href="/Last Post" color="inherit" underline="hover">
                Last Post
              </Link>
              <Link href="/about" color="inherit" underline="hover">
                About
              </Link>
              <Link href="/contact" color="inherit" underline="hover">
                Contact
              </Link>
            </Box>
          </Grid>
          <Grid container spacing={4}>
            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Typography variant="h6" gutterBottom>
                  HELP LINK
                </Typography>
                <Typography variant="body2">Tracking</Typography>
                <Typography variant="body2">Order Status</Typography>
                <Typography variant="body2">Delivery</Typography>
                <Typography variant="body2">Shipping Info</Typography>
                <Typography variant="body2">FAQ</Typography>
              </Box>
            </Grid>
          </Grid>

          <Grid container spacing={4}>
            <Grid item xs={12} sm={6} md={4}>
              <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
                <Typography variant="h6" gutterBottom>
                  USEFUL LINK
                </Typography>
                <Typography variant="body2">Spical Offer</Typography>
                <Typography variant="body2">Gift Cards</Typography>
                <Typography variant="body2">Advetising</Typography>
                <Typography variant="body2">Team Use</Typography>
              </Box>
            </Grid>
          </Grid>

          <Grid item xs={12} sm={12} md={4}>
            <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
              <Typography variant="h6" gutterBottom>
                CONTACT
              </Typography>
              <Typography variant="body2">
                Email: support@example.com
              </Typography>
              <Typography variant="body2">Phone: +91 98765 43210</Typography>
              <Typography variant="body2">Location: Chennai, India</Typography>
            </Box>
          </Grid>
        </Grid>

        <Box
          sx={{
            textAlign: "start",
            borderTop: "1px solid rgba(255,255,255,0.2)",
            mt: 3,
            pt: 2,
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <Typography variant="body2">
            © {new Date().getFullYear()} MyShop. All rights reserved.
          </Typography>
          <Typography variant="body2">
            Privacy Policy | Terms of Conditions
          </Typography>
          <div>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png"
              alt="Visa"
              width="60"
              height="40"
              style={{ objectFit: "contain" }}
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png"
              alt="MasterCard"
              width="60"
              height="40"
              style={{ objectFit: "contain" }}
            />
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg"
              alt="PayPal"
              width="80"
              height="40"
              style={{ objectFit: "contain" }}
            />
          </div>
        </Box>
      </Container>
    </Box>
  );
}

export default Footer;
