
import { useState } from "react";
import CustomCounter from './CustomCounter';

const MAX_CUSTOM_COUNTERS = 8;

export default function CustomCounters(){
	const [customCounters, setCustomCounters] = useState([]);

	const handleAddCounter = () => {
		const newCustomCounters = [...customCounters];
		const higherKey = newCustomCounters.reduce(
			(acc, counter) => parseInt(counter.key) > parseInt(acc) ? counter.key : acc,
			0
		);
		newCustomCounters.push({
			'name': '',
			'value': 0,
			'key': higherKey + 1
		});

		while(newCustomCounters.length > MAX_CUSTOM_COUNTERS){
			newCustomCounters.pop();
		}

		setCustomCounters(newCustomCounters);
	}

	const updateCounter = newCounterData => {
		const newCustomCounters = [...customCounters];
		newCustomCounters.map((counter, index) => {
			if( counter.key == newCounterData.key ){
				newCustomCounters[index] = newCounterData
			}
		});
		setCustomCounters(newCustomCounters);
	}

	const deleteCounter = key => {
		const newCustomCounters = [...customCounters];
		setCustomCounters(newCustomCounters.filter(counter => counter.key != key));
	}

	return <>
		{customCounters.map(counter => <CustomCounter counter={counter} updateCounter={updateCounter} deleteCounter={deleteCounter}/>)}
    {customCounters.length < MAX_CUSTOM_COUNTERS && <button className='mainPage__counters__others__add' onClick={handleAddCounter}>+</button>}
	</>;
}