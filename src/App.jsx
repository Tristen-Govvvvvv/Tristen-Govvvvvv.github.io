import Navbar from './components/Navbar.jsx'
import Home from './pages/Home.jsx'

// The top of the app: the navigation bar plus the homepage.
// Later, this file will also hold the routes for the project detail pages.
function App() {
  return (
    <>
      <Navbar />
      <Home />
    </>
  )
}

export default App