import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import FocusAreas from './components/FocusAreas'
import Visit from './components/Visit'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <FocusAreas />
        <Visit />
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
