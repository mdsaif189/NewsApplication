import React, { useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Home from './Home'

export default function App() {
    let [language, setLanguage] = useState("hi")
    let [search, setSearch] = useState("")

    function changeLanguage(input) {
        setLanguage(input)
    }
    function changeSearch(input) {
        setSearch(input)
    }

    return (
        <BrowserRouter>
            <Navbar changeLanguage={changeLanguage} />
            <br />
            <Routes>
                <Route path='' element={<Home language={language} />} />
                <Route path='/*' element={<Home language={language} />} />


            </Routes>
            <br />
            <Footer />
        </BrowserRouter>
    )
}

