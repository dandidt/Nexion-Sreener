"use client";

import { useState } from "react";
import Navbar from "@/components/navbar";
import MainSection from "@/components/mainSection";
import Footer from "@/components/footer";
import "./page.css";

export default function Home() {
  const [source, setSource] = useState<"binance" | "hyperliquid">("binance");

  return (
    <div className="container-utama">
      <Navbar source={source} onChangeSource={setSource} />
      <MainSection source={source} />
      <Footer />
    </div>
  );
}
