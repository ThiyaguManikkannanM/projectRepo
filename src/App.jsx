import { useState } from "react";

import "./App.css";
import Button from "../button";
import RowRadioButtonsGroup from "../src/radio";
import CustomizedRating from "../src/rating";
import MultipleSelectCheckmarks from "../src/select";
import DiscreteSliderMarks from "../src/customermark";
import CustomizedSwitches from "../src/switch";
import ColorTextFields from "../src/textfield";
import CustomizedDividers from "../src/togglebutton";
import ImageAvatars from "../src/avatar";
import BadgeVisibility from "../src/badge";
import Header from "./website";
import Footer from "./footer";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <Header />
      <Footer />
    </>

    // <div
    //   style={{
    //     display: "flex",
    //     flexDirection: "column",
    //     gap: "20px",
    //     padding: "20px",
    //   }}
    // >
    //   <div style={{ display: "flex", gap: "20px" }}>
    //     <Button />
    //     <RowRadioButtonsGroup />
    //     <DiscreteSliderMarks />
    //     <ColorTextFields />
    //     <BadgeVisibility />
    //   </div>

    //   <div style={{ display: "flex", gap: "20px" }}>
    //     <CustomizedRating />
    //     <MultipleSelectCheckmarks />
    //     <CustomizedSwitches />
    //     <CustomizedDividers />
    //     <ImageAvatars />
    //   </div>
    // </div>
  );
}

export default App;
