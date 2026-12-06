import React from 'react'
import './Home.css'
import Hero_Section from '../../Components/Hero_Section/Hero_SEction'
import Features_Section from '../../Components/Features_Section/Features_Section'
import Programs_Section from '../../Components/Programs_Section/Programs_Section'

const Home = () => {
  return (
    <div className="home-page">
      <Hero_Section />

      {/* The hero's down arrow scrolls to this id */}
      <div id="next">
        <Features_Section />
      </div>

      <Programs_Section />
    </div>
  )
}

export default Home