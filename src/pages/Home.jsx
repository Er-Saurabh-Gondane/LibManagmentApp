import React from 'react'
import NavBar from '../components/NavBar'
import Hero from '../components/Hero'
import BookCard from '../components/BookCard'
import BrowseBooks from './BrowseBooks'
import Famous from '../components/Famous'

function Home() {
  return (
    <div>
        <NavBar />
        <Hero/>
        <Famous />
    
    </div>
  )
}

export default Home