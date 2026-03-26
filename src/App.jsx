import Navbar from "./componentes/Navbar"
import Footer from "./componentes/Footer"
import Container from "./componentes/Container"
import Fyp from "./componentes/Fyp"
import Options from "./componentes/Options"


export default function App() {
  return (
    <>
      <Navbar />
      
       <div className="w3-container w3-content" style={{ maxWidth: '1400px', marginTop: '80px' }}>

        <div className="w3-row" />

          <div className="w3-col m3"/>
            <Container />
        
          <div className="w3-col m7"/>
            <Fyp />
          
          <div className="w3-col m2"/>
            <Options />
          
        

       </div>
        
      <Footer />
    </>
  )
}
