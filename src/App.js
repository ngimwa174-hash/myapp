import 'bootstrap/dist/css/bootstrap.min.css'; 
import './App.css';
import Firstcomponent from './components/Firstcomponent';
import Secondcomponent from './components/Secondcomponent';
import Thirdcomponent from './components/Thirdcomponent';
import Home from './components/Home';
import Fourthcomponent from './components/Fourthcomponent';
import About from './components/About';





function App() {
  return (
    <div className="App">
      <header className="">
        <h1 className='text-sucesss  text-center'>Welcome to Reactjs</h1>
        </header>
        
        {/* first component goes here  */}
        <Firstcomponent/>
        {/* second component goes here */}
        <Secondcomponent/>
        {/* Home goes here  */}
        <Home/>
        {/* third component goes here */}
        <Thirdcomponent/>
        {/* fourh component goes here */}
        <Fourthcomponent/>
        {/* About COMPONENT GOES HERE  */}
        <About/>
    </div>
  );
}

export default App;
