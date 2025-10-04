import '../../css/pages/Main.scss';
import { useEffect } from "react";
import setTitle from "../helpers/setTitle";
import Dice from "../components/Dice";
import Counter from "../components/Counter";
import CustomCounters from '../components/CustomCounters';

/* TODO :
- CSS
- Possibility to hide dices and pennies
- localstorage save/load data ?
- Auto handle char and monster HP when rolling ?
- Dice animation
- Max-roll and min-roll animation ?
- Dynamic pennies icons depending on counter value
- Character and monster image change when 0 HP
- Paper style for cards
- Isaac fonts
- D6 and D8 dices icons
- Untoggle fullscreen
*/

export default function Main(){
  useEffect(() => {
    setTitle("Who am I ?");
  }, []);

  const handleFullscreen = () => {
    document.body.requestFullscreen();
  }

  return <main className="mainPage">
    <div className="mainPage__container">
      <button className='mainPage__fullscreen' onClick={handleFullscreen}>⛶</button>
      <aside className="mainPage__dices">
          <Dice maxRoll={6}/>
          <Dice maxRoll={8}/>
      </aside>
      <div className="mainPage__counters">
        <div className="mainPage__counters__base">
          <Counter type='character'/>
          <Counter type='pennies'/>
          <Counter type='monster'/>
        </div>
        <div className="mainPage__counters__others">
          <CustomCounters />
        </div>
      </div>
    </div>
  </main>
}