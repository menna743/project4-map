import { BrowserRouter, Routes, Route } from "react-router-dom";
import CrudPage from "./Pages/CrudPage";
import InstaPage from "./Pages/InstaPage";

export default function App() {
	// const [userInfo, setUserInfo] = useState({
	// 	name: 'Ahmed',
	// 	age: '30',
	// 	country: 'Egypt',
	// });
	// const changeName = () => { 
	// 	let newName = prompt('please enter new name');
	// 	let copy = { ...userInfo };
	// 	copy.name = newName
	// 	setUserInfo(copy);
	// }
	// const changeAge = () => {
	// 	let newAge = prompt('Enter new age');
	// 	let copy = { ...userInfo };
	// 	copy.age = newAge;
	// 	setUserInfo(copy);
	// }
	// const changeCountry = () => {
	// 	let newCountry = prompt('Enter new country');
	// 	let copy = { ...userInfo };
	// 	copy.country = newCountry;
	// 	setUserInfo(copy);
	// }

	return (
		<div className='w-full h-full flex justify-center py-4'>


			<BrowserRouter>
				<Routes>
					<Route path="/" element={<CrudPage/>} />
					<Route path="/insta" element={<InstaPage/>} />
				</Routes>
			</BrowserRouter>

			{/* <table className="table ">
				<thead>
					<tr>
						<th>User Name</th>
						<td>{userInfo.name}</td>
						<td><button className="btn btn-warning" onClick={changeName}>Edit Name</button></td>
					</tr>
					<tr>
						<th>User Age</th>
						<td>{userInfo.age}</td>
						<td><button className="btn btn-warning" onClick={changeAge}>Edit Age</button></td>

					</tr>
					<tr>
						<th>User Country</th>
						<td>{userInfo.country}</td>
						<td><button className="btn btn-warning" onClick={changeCountry}>Edit Country</button></td>

					</tr>
				</thead>

			</table> */}
		</div>
	)
}
