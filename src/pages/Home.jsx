import Contacts from '../components/Contacts'
import Hero from '../components/Hero'
import Memories from '../components/Memories'
import NextEvent from '../components/NextEvent'

function Home() {
  return (
    <>
      <Hero />
      <NextEvent />
      <Memories />
      <Contacts />
    </>
  )
}

export default Home