import React, {useState} from 'react';
import Search from "./components/Search.jsx";

const App = () => {
    const [searchTerm , setSearchTerm ] = useState('');
    return (
        <main>
            <div className="pattern">
                <img src="/public/LOGO.png" className="logo" alt="logo" />
            </div>
            <div className="wrapper">
                <header>
                    <img src="public/hero.png" alt="hero" />
                    <h1>Find <span className="text-gradient">Movies</span> You'll Enjoy Without the Hassle </h1>
                </header>

                <Search searchTerm={searchTerm} setsearchTerm={setSearchTerm} />
                {/*<h1 className="text-white" >{searchTerm}</h1>*/}

            </div>
        </main>
    )
}
export default App
