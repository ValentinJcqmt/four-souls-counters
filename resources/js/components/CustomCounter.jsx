
import '../../css/components/Counter.scss';

const MAX_NAME_LENGTH = 12;

export default function CustomCounter({counter, updateCounter, deleteCounter}){

	const handleNameChange = e => {
		let newName = e.target.value;
		newName = newName.length > MAX_NAME_LENGTH
			? newName.substring(0, MAX_NAME_LENGTH)
			: newName;

		updateCounter({
			...counter,
			name: newName
		});
	}

	const increment = () => {
		updateCounter({
			...counter,
			value: counter.value+1
		});
	}
	const decrement = () => {
		const newValue = counter.value-1;
		updateCounter({
			...counter,
			value:  newValue < 0 ? 0 : newValue
		});
	}

	return <div className="counter counter--custom">
		<button className='counter__delete' onClick={() => deleteCounter(counter.key)}>x</button>
		<div className="counter__top">
			<input type="text" value={counter.name} onChange={handleNameChange} placeholder={'Counter '+counter.key}/>
		</div>
		<div className="counter__bottom">
			<button className='counter__action counter__action--decrement' disabled={counter.value==0} onClick={decrement}>-</button>
			<span className='counter__value'>{parseInt(counter.value)}</span>
			<button className='counter__action counter__action--increment' onClick={increment}>+</button>
		</div>
	</div>;
}