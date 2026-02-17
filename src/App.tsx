import "./App.css"
import "bootstrap/dist/css/bootstrap.min.css"
import "bootstrap-icons/font/bootstrap-icons.css"
import SpaceNavBar from "./Components/SpaceNavBar"

import SpaceFooter from "./Components/SpaceFooter"
import SpaceArticles from "./Components/SpaceArticles"

import { BrowserRouter, Route, Routes } from "react-router-dom"

function App() {
  return (
    <>
      <BrowserRouter>
        <div className="d-flex flex-column min-vh-100">
          <SpaceNavBar />

          <main className=" flex-grow-1">
            <Routes>
              <Route path="/" element={<SpaceArticles />} />
            </Routes>
          </main>
          <div className="bg-black mt-4">
            <SpaceFooter />
          </div>
        </div>
      </BrowserRouter>
    </>
  )
}

export default App
