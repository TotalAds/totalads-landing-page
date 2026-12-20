import React from "react";

import { HomeAudience } from "@/components/home/HomeAudience";
import { HomeCta } from "@/components/home/HomeCta";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomeHero } from "@/components/home/HomeHero";
import { HomePricing } from "@/components/home/HomePricing";
import { HomeProblems } from "@/components/home/HomeProblems";
import { HomeSetup } from "@/components/home/HomeSetup";
import { HomeWorkflow } from "@/components/home/HomeWorkflow";
import Footer from "@/components/sections/Footer";
import SEO from "@/components/SEO";
import { Navbar } from "@/components/ui/navbar";

export default function Home() {
  return (
    <>
      <SEO pageKey="home" />
      <Navbar />
      <main>
        <HomeHero />
        <HomeProblems />
        <HomeAudience />
        <HomeWorkflow />
        <HomeSetup />
        <HomePricing />
        <HomeFaq />
        <HomeCta />
      </main>
      <Footer />
    </>
  );
}
