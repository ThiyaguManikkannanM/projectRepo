import {
  Breadcrumbs,
  Button,
  InputLabel,
  Link,
  NativeSelect,
  Rating,
  Typography,
} from "@mui/material";
import HomeIcon from "@mui/icons-material/Home";
import WhatshotIcon from "@mui/icons-material/Whatshot";
import GrainIcon from "@mui/icons-material/Grain";
import { Link as RouterLink } from "react-router-dom";
import BasicTabs from "./producttabs";

function ProductDetails() {
  return (
    <>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <div style={{ flex: "1" }}>
          <img
            src="https://i.pinimg.com/736x/8f/8b/90/8f8b90e7476632050f662f20fb1c70cb.jpg"
            alt="Bike"
            style={{
              width: "90%",
              height: "auto",
              maxWidth: "500px",
              borderRadius: "8px",
              padding: "10px",
            }}
          />
        </div>

        <div style={{ flex: "2", minWidth: "300px" }}>
          <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
            <Link
              component={RouterLink}
              to="/home"
              underline="hover"
              sx={{ display: "flex", alignItems: "center" }}
              color="inherit"
            >
              <HomeIcon sx={{ mr: 0.5 }} fontSize="inherit" />
              Home
            </Link>
            <Link
              component={RouterLink}
              to="/products"
              underline="hover"
              sx={{ display: "flex", alignItems: "center" }}
              color="inherit"
            >
              <WhatshotIcon sx={{ mr: 0.5 }} fontSize="inherit" />
              products
            </Link>
            <Typography
              sx={{
                color: "text.primary",
                display: "flex",
                alignItems: "center",
              }}
            >
              <GrainIcon sx={{ mr: 0.5 }} fontSize="inherit" />
              Yamaha RX 100
            </Typography>
          </Breadcrumbs>

          <Typography variant="h3" gutterBottom>
            Dark Black & Silver
          </Typography>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "8px",
            }}
          >
            <Rating name="size-large" defaultValue={2} size="large" />
            <Typography sx={{ marginLeft: "8px" }}>(12)</Typography>
          </div>

          <Typography variant="h5" color="primary" gutterBottom>
            $788.86
          </Typography>

          <Typography variant="body1" paragraph>
            The Yamaha RX 100 was a two-stroke motorcycle made by Yamaha from
            1985 to 1996 with technical collaboration and distributed in India
            by the Escorts Group. At the initial stage, Yamaha Japan was
            exporting all bikes from Japan to India.
          </Typography>

          <NativeSelect
            defaultValue={1}
            inputProps={{
              name: "color",
              id: "uncontrolled-native",
            }}
            style={{ marginBottom: "16px" }}
          >
            <option value={1}>Select color</option>
            <option value={2}>Black</option>
            <option value={3}>Red</option>
            <option value={4}>Blue</option>
            <option value={5}>White</option>
          </NativeSelect>
          <br />

          <Button variant="contained" size="large" sx={{ mb: 2 }}>
            Add to Cart
          </Button>

          <Typography variant="body2" sx={{ mt: 2 }}>
            <strong>Engine:</strong> 98.2 cc (5.99 cu in) air-cooled, reed valve
            two-stroke single <br />
            <strong>Fuel capacity:</strong> 10.5 L (2.3 imp gal; 2.8 US gal){" "}
            <br />
            <strong>Fuel consumption:</strong> 25-40 kmpl <br />
            <strong>Seat height:</strong> 765 mm (30.1 in) <br />
            <strong>Top speed:</strong> 110 kmph <br />
            <strong>Weight:</strong> 103 Kg (dry) <br />
            <strong>Class:</strong> Commuter Sports
          </Typography>
        </div>
      </div>

      <BasicTabs />
    </>
  );
}

export default ProductDetails;
