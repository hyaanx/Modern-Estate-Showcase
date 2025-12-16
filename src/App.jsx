import './App.css'
import Header from "./components/header";
import Hero from './components/hero';
import Companies from './components/companies';
import MySlider from './components/swiper'
import Value from './components/value';
import Contact from './components/contact';
import GetStarted from './components/getStarted';
import Footer from './components/footer';


function App() {
  return (
    <div className="App">
      <div className="circle-white absolute w-[230px] h-[230px] bg-white rounded-full blur-[120px]"></div>
      <div className="hero bg-[#131110] overflow-clip">
        <Header />
        <Hero />
      </div>
      <Companies />
      <MySlider />
      <Value />
      <Contact />
      <GetStarted />
      <Footer />
    </div>
  );
}

export default App


