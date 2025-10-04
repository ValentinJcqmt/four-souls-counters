
import '../../css/components/Counter.scss';
import clsx from 'clsx';

import { useEffect, useState } from "react";

const heartCounterTypes = ['monster', 'character'];
const MAX_HEARTS = 6;

export default function Counter({type = 'default'}){
	const [counter, setCounter] = useState(0);
	const [isHeartCounter, setIsHeartCounter] = useState(false);

	useEffect(() => {
		setIsHeartCounter(heartCounterTypes.includes(type));
	}, [type])

	const increment = () => {
		setCounter(prevValue => {
			let newValue = prevValue+1;
			return ( isHeartCounter && newValue > MAX_HEARTS ) ? MAX_HEARTS : newValue;
		});
	}
	const decrement = () => {
		setCounter(prevValue => {
			const newValue = prevValue-1;
			return newValue < 0 ? 0 : newValue;
		});
	}

	return <div className={clsx('counter', 'counter--'+type)}>
		<div className="counter__top">
			<img className='counter__symbol' src={'../../img/'+type+'.png'}/>
			{isHeartCounter
				? <div className='counter__hearts'>
					{Array(MAX_HEARTS).fill(0).map((e, i) =>  i+1 <= counter ? <img src="/img/heart.png"/> : <img src="/img/empty-heart.png"/>)}
				</div>
				: <span className='counter__value'>{parseInt(counter)}</span>
			}
		</div>
		<div className="counter__bottom">
			<button className='counter__action counter__action--decrement' disabled={counter<=0} onClick={decrement}>-</button>
			<button className='counter__action counter__action--increment' disabled={isHeartCounter && counter>=6} onClick={increment}>+</button>
		</div>
	</div>;
}