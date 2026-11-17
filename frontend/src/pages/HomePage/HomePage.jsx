import React from 'react'
import Navbar from '../../components/Navbar/Navbar'
import HeroSlider from '../../components/HeroSlider/HeroSlider'
import BookList from '../../components/BookList/BookList'

function HomePage() {
  return (
    <>
      <Navbar />
      <HeroSlider />
      <BookList />
    </>
  )
}

export default HomePage
