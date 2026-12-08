import Hero from "@/components/Hero"
import Navbar from "@/components/Navbar"
import StudioStats from "@/components/StudioStats"
import ServicesSection from "@/components/ServicesSection"
import WhyChooseUs from "@/components/WhyChooseUs"
import Testimonials from "@/components/Testimonials"
import Footer from  "@/components/Footer"

export default function Home(){
  return(
    <>
    <Navbar/>
    <Hero/>
    <StudioStats/>
    <ServicesSection/>
    <WhyChooseUs/>
    <Testimonials/>
    <Footer/>
    </>
  )
}