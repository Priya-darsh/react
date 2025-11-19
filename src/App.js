import './index.css';
import Card from './Components/Card';
import pharmacy from './asset/img/pharmacy.png';
import Counter from './Components/Counter';
import Textbox from './Components/Textbox';
import Statehandling from './Components/Statehandling';
import Welcome from './Welcome';
import Loginpage from './Components/Loginpage'
import Popupform from './Popupform';
import The from './Components/The';


function App() {
  return (
    <div>
      <Statehandling />
      <Card title="Medicine" description="img elements must have an alt prop" src={pharmacy} />
      <Card title="Medical Shop" description="img elements must have an alt prop" src={pharmacy} />
      <Counter />
      <Textbox />
      <Welcome/>
      <Loginpage/>
      <Popupform/>
      <The/>
      
    </div>
  );
}

export default App;