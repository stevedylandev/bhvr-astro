import { useState } from "react";
import beaver from "../assets/beaver.svg";
import type { ApiResponse } from "shared";
import "../styles/App.css";

const SERVER_URL = import.meta.env.DEV ? "http://localhost:3000/api" : "/api";

function App() {
	const [data, setData] = useState<ApiResponse | undefined>();

	async function sendRequest() {
		try {
			const req = await fetch(`${SERVER_URL}/hello`);
			const res: ApiResponse = await req.json();
			setData(res);
		} catch (error) {
			console.log(error);
		}
	}

	return (
		<div className="container">
			<div>
				<a href="https://github.com/stevedylandev/bhvr" target="_blank">
					<img src={beaver.src} className="logo" alt="beaver logo" />
				</a>
			</div>
			<h1>bhva</h1>
			<h2>Bun + Hono + Vite + Astro</h2>
			<p>A typesafe fullstack monorepo</p>
			<div className="card">
				<div className="button-container">
					<button onClick={sendRequest}>Call API</button>
					<a className="docs-link" target="_blank" href="https://bhvr.dev">
						Docs
					</a>
				</div>
				{data && (
					<pre className="response">
						<code>
							Message: {data.message} <br />
							Success: {data.success.toString()}
						</code>
					</pre>
				)}
			</div>
		</div>
	);
}

export default App;
