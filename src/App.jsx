import React from "react";
import PolymerHeroNavbar from "./components/PolymerHeroNavbar";
import Companies from "./components/Companies";
import ThreeCardsSection from "./components/ThreeCardsSection";
import LeftToRightSection from "./components/LeftToRightSection";
import Card2 from "./components/Card2";
import Card3 from "./components/Card3";
import DarkSection from "./components/DarkSection";
import IntegrateSection from "./components/IntergrateSection";
import HiringInMinutes from "./components/HiringInMinutes";
import BuildBeforeYouBuy from "./components/BuildBeforeYouBuy";
import ShortCard from "./components/ShortCard";
import Footer from "./components/Footer";

function App() {
  return (
    <main className="w-full min-h-screen bg-white flex flex-col items-center">
      <div className="w-full flex flex-col items-center space-y-8 md:space-y-12">
        <PolymerHeroNavbar />
        <Companies />
        <ThreeCardsSection />
        <LeftToRightSection />
        <Card2 />
        <Card3 />
        <DarkSection />
        <IntegrateSection />
        <HiringInMinutes />
        <BuildBeforeYouBuy />
        <ShortCard />
        <Footer />
      </div>
    </main>
  );
}

export default App;
