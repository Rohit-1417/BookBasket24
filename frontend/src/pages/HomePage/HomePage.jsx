import React, { Component } from 'react'
import Navbar from '../../components/Navbar/Navbar'
import HeroSlider from '../../components/HeroSlider/HeroSlider'

export class HomePage extends Component {
  render() {
    return (
      <>
      <Navbar/>
      <HeroSlider/>
      
      </>
    )
  }
}

export default HomePage