import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import FirstSection from './components/FirstSection'
import SecondSection from './components/SecondSection'
import Savings from './components/Savings'
import Card from './components/Card'
import Credit from './components/Credit'
import Cashback from './components/Cashback'
import Insurance from './components/Insurance'
import Licence from './components/Licence'
import Rating from './components/Rating'
import Download from './components/Download'
import Footer from './components/Footer'


const App = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <FirstSection />
      <SecondSection />
      <Savings />
      <Card />
      <Credit />
      <Cashback />
      <Insurance />
      <Licence />
      <Rating />
      <Download />
      <Footer />
    </>
  )
}

export default App