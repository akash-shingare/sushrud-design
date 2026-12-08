import Hero from "@/components/home/Hero"
import StudioStats from "@/components/home/StudioStats"
import ServicesSection from "@/components/home/ServicesSection"
import WhyChooseUs from "@/components/home/WhyChooseUs"
import Testimonials from "@/components/home/Testimonials"

export default function Home(){
  return(
    <>
    <Hero/>
    <StudioStats/>
    <ServicesSection/>
    <WhyChooseUs/>
    <Testimonials/>
    </>
  )
}