// JavaScript source code
import './Main.css';
import Card from './Card';
function Main(props)
{
	console.log(props.db);
	return (
		<main>
			{
				Object.keys(props.db).map
				(
					index =>
					{
						return (
							<div key={index }>
								<Card human={props.db[index] }></Card>
								{/*<img src={props.db[index].photo}></img>*/}
							</div>
						)
					}
				)
			}
		</main>
	)
}

export default Main;