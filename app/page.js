import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import Eventos from './sections/Eventos'
import Sobre from './sections/Sobre'

import Contato from './sections/Contato'
import InstagramGrid from './sections/InstagramGrid'

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Eventos />
        <Sobre />

        <Contato />
        <InstagramGrid />
      </main>
      <Footer />
    </>
  )
}