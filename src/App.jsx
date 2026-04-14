// Importacion de los componentes de cada seccion
import Header from './components/header_components/Header'  
import Navbar from './components/navbar_components/Navbar'
import Sectionone from './components/sectionone_components/Sectionone'
import Sectiontwo from './components/sectiontwo_components/Sectiontwo'
import { Aside } from './components/aside_components/Aside'
import { Footer } from './components/footer_components/Footer'
import './App.css'

// Componente principal que arma el layout con CSS Grid
function App() {

  return (
    <div className='container'>
      <Navbar/>
      <Header/>
      <Sectionone/>
      <Sectiontwo/>
      <Aside/>
      <Footer/>
    </div>
  )
}

export default App
