import React from "react";
import Header from "./header/Header";
import Footer from "./footer/Footer";
import Card1 from "./advanced/Advanced";
import Hero from "./hero/Hero";
import Card2 from "./boostLinks/BootLinks";

export default function App() {
  return (
    <div>
      <Header></Header>
      <Hero></Hero>
      <Card1></Card1>
      <Card2></Card2>
      <Footer></Footer>
    </div>
  );
}
