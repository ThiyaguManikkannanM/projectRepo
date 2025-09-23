import * as React from "react";
import PropTypes from "prop-types";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 3 }}>{children}</Box>}
    </div>
  );
}

CustomTabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}

export default function BasicTabs() {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: "100%" }}>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Description" {...a11yProps(0)} />
          <Tab label="Review" {...a11yProps(1)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        The Yamaha RX 100 was a two-stroke motorcycle made by Yamaha from 1985
        to 1996 with technical collaboration and distributed in India by the
        Escorts Group. At the initial stage, Yamaha Japan was exporting all
        bikes from Japan to India. Talking about the price, the starting price
        of Yamaha RX100 2025 can be around Rs 1.30 lakh to Rs 1.50 lakh
        (ex-showroom). The company will launch it in the mid-range segment so
        that young riders can easily buy it.
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        Yamaha RX 100 is expected to launch in India in January 2027 in the
        expected price range of ₹ 1,40,000 to ₹ 1,50,000. Currently available
        bikes which are ... yamaha rx100 revival details from www.bikewale.com
        ₹1,40,000.00 to ₹1,50,000.00 · 4.9
      </CustomTabPanel>
    </Box>
  );
}
