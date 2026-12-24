// JavaScript source code
import './Card.css';
import male from '../icons/male.png'
import female from '../icons/female.png'

function Card(props)
{
	return (
		<div className="card">
			<img src={props.human.photo}></img>
			<img src={props.human.pol == 'male' ? male : female} className="pol"></img>
			<card>{props.human.name} {props.human.surname} { props.human.age}</card>
		</div>
	)
}

export default Card;