import Contact from './components/Contact'
import Footer from './components/Footer'
import Work from './components/Work'
import ProjectCard from './components/ProjectCard'
import Services from './components/Services'
import About from './components/About'
import TechStack from './components/TechStack.tsx'
import Header from './components/Header'
import Navbar from './components/Navbar'
import LenisScroll from './components/LenisScroll'

export default function App() {
    return (
        <>
            <LenisScroll />
            <Navbar />
            <Header />
            <About /> 
            <TechStack />
            <Services />  
            <ProjectCard />    
            <Work />
            <Contact />
            <Footer />
        </>
    )
}