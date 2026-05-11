
import Header from './Header.tsx'
import Footer from './Footer.tsx'
import Button from './Button.tsx'
import Food from './Food.tsx'
import Card from './Card.tsx'

function App() {
  return (
    <>
    
    <Header/>
    <Button/>
    <Food></Food>
    <Card/>
    <Footer/>
    
    <div className="min-h-screen flex items-center justify-center bg-slate-900">
      <h1 className="text-4xl font-bold text-white">
        Tailwind is working
      </h1>
    </div>
    </>
  )
}

export default App