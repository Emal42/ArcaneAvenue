import './App.css'
import Header from "./components/Header/Header"
import Footer from "./components/Footer/Footer"
import Pages from './routing'

import { useTheme } from './contexts/ThemeContext.jsx'
function App() {
  const { theme } = useTheme();
  
  return (
    <>
    
      <Header />
      <main className={`main-content test bg-paper ${theme}`}>
        <Pages/>
      </main>
      
      <Footer />
    </>
  )
}

export default App
