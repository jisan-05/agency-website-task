import "./App.css";
import Banner from "./components/Banner";
import BlogSection from "./components/BlogSection";
import ContactSection from "./components/ContactSection";
import CreativeInnovationSection from "./components/CreativeInnovationSection";
import CustomCursor from "./components/CustomCursor";
import { ExpertiseAccordion } from "./components/ExpertiseAccordion";
import FAQSection from "./components/FAQSection";
import FlokaAboutSection from "./components/FlokaAboutSection/FlokaAboutSection";
import { FunFacts } from "./components/FunFacts";
import PortfolioSection from "./components/PortfolioSection";
import ScrollingText from "./components/ScrollingText";
import TeamSection from "./components/TeamSection";
import TestimonialSection from "./components/testimonials";
import FooterSection from "./components/FooterSection";
import ScrollToTop from "react-scroll-to-top";
import ScrollTo from "./components/scroll";
import LogoGrid from "./components/LogoGrid";

import ImageHoverSection from "./components/ImageHoverSection.jsx";
import Navbar from "./components/Navbar.jsx";


function App() {
  return <>
  <Navbar></Navbar>
  <CustomCursor></CustomCursor>
  <Banner></Banner>
  <FlokaAboutSection></FlokaAboutSection>
  <ScrollingText></ScrollingText>
  <PortfolioSection></PortfolioSection>
  <ExpertiseAccordion></ExpertiseAccordion>
  <FunFacts></FunFacts>
  <LogoGrid></LogoGrid>
  <ImageHoverSection></ImageHoverSection>
  <TestimonialSection></TestimonialSection>
  <ContactSection></ContactSection>
  <CreativeInnovationSection></CreativeInnovationSection>
  <TeamSection></TeamSection>
  <FAQSection></FAQSection>
  <BlogSection></BlogSection>
  <FooterSection></FooterSection>
  <ScrollTo></ScrollTo>
  </>;
}

export default App;
