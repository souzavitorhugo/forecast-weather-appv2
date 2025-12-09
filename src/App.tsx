import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { useState } from "react";
import "./App.css";
import reactLogo from "./assets/react.svg";

const App = () => {
    const [count, setCount] = useState(0);

    const testeTeste = "teste";

    return (
        <MantineProvider>
            <div>
                {testeTeste}
                <a href="https://vite.dev" target="_blank" rel="noreferrer">
                    teste
                </a>
                <a href="https://react.dev" target="_blank" rel="noreferrer">
                    <img
                        src={reactLogo}
                        className="logo react"
                        alt="React logo"
                    />
                </a>
            </div>
            <h1>Vite + React</h1>
            <button type="button" onClick={() => setCount(count + 1)}>
                count is {count}
            </button>
            <div className="card">
                <p>
                    Edit <code>src/App.tsx</code> and save to test HMR
                </p>
            </div>
            <p className="read-the-docs">
                Click on the Vite and React logos to learn more
            </p>
        </MantineProvider>
    );
};

export default App;
