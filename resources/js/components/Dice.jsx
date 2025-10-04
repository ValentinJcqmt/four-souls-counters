
import '../../css/components/Dice.scss';
import clsx from 'clsx';

import { useEffect, useState } from "react";

const N_ROLL_ANIMATION = 30;
const ROLL_ANIMATION_DURATION = 1000;

export default function Dice({maxRoll}){
	const [isRolling, setIsRolling] = useState(false);
	const [diceValue, setDiceValue] = useState(null);
	const [history, setHistory] = useState(['-', '-', '-', '-', '-', '-']);

	useEffect(() => {
		if( isRolling ){
			for(let iRoll = 0; iRoll < N_ROLL_ANIMATION; iRoll++){
				setTimeout(
					() => {
						setDiceValue(Math.floor(Math.random() * maxRoll) + 1);
						if( iRoll == N_ROLL_ANIMATION-1 ){
							setIsRolling(false);
						}
					},
					iRoll * (ROLL_ANIMATION_DURATION / N_ROLL_ANIMATION)
				);
			}
		} else if(diceValue) {
			// Update roll history
			const newHistory = history;
			newHistory.push(diceValue);
			if( newHistory.length > 6 ){
				newHistory.shift();
				setHistory([...newHistory]);
			}
		}
	}, [isRolling]);

	return <div className={clsx("dice", "dice--"+maxRoll)} onClick={() => {!isRolling && setIsRolling(true)}}>
		<span className='dice__max'>
			D{maxRoll}
		</span>
		<span className='dice__value'>
			{diceValue === null ? maxRoll : parseInt(diceValue) }
		</span>
		<span className='dice__history'>
			{history.map(historyRoll => <span className='dice__history__roll'>
				{historyRoll}
			</span>)}
		</span>
	</div>;
}