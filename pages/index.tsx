import React from "react";

import { HomeAudience } from "@/components/home/HomeAudience";
import { HomeCta } from "@/components/home/HomeCta";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomeHero } from "@/components/home/HomeHero";
import { HomePricing } from "@/components/home/HomePricing";
import { HomeSetup } from "@/components/home/HomeSetup";
import { HomeWorkflow } from "@/components/home/HomeWorkflow";
import Footer from "@/components/sections/Footer";
import SEO from "@/components/SEO";

export default function Home() {
  return (
    <>
      <SEO pageKey="home" />
      <main className="bg-white">
        <HomeHero />
        <HomeWorkflow />
        <HomeAudience />
        <HomeSetup />
        <HomePricing />
        <HomeFaq />
        <HomeCta />
      </main>
      <Footer />
    </>
  );
}
