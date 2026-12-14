import { DynamicIcon } from 'lucide-react/dynamic';
import LiveDateTime from './DateTime';

import { CityContext } from '../Context/CityContext';
import { useState, useContext } from 'react';
import axios from 'axios';

function SearchBar() {

    const { selectedCity, setSelectedCity } = useContext(CityContext);

    const [searchInput, setSearchInput] = useState('');

    function searchCity() {

        if (!searchInput.trim()) return;

        axios.get("https://geocoding-api.open-meteo.com/v1/search", {
            params: {
                name: searchInput,
                count: 1,
                language: "en",
                format: "json"
            }
        })
        .then((res) => {

            const item = res.data.results?.[0];

            if (item) {
                setSelectedCity({
                    name: item.name,
                    state: item.admin1 || "",
                    country: item.country || "",
                    latitude: item.latitude,
                    longitude: item.longitude
                });

                setSelectedCity(city);
                console.log("Selected city:", city);
                setSearchInput('');
            } else {
                console.log("City not found");
            }

        })
        .catch((error) => {
            console.log(error);
        });
    }

    function handleInput(event) {

        if (event.key === 'Enter') {
            searchCity();
        }
    }

    return (
        <div className="search-bar flex flex-col lg:flex-row gap-2 justify-between text-black">

            <div className='flex flex-col gap-2'>

                <div className='flex gap-2 items-center'>
                    <DynamicIcon name="map-pin" size={20} color='#000' />

                    <h2 className='text-xl font-bold'>
                        {selectedCity.name}, {selectedCity.state}, {selectedCity.country}
                    </h2>
                </div>

                <LiveDateTime />

            </div>

            <div className="search-input">
                <DynamicIcon name='search' strokeWidth={2} className='w-20'/>
            <input
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                onKeyDown={handleInput}
                
                type="text"
                placeholder="Search city..."
            />
            </div>

        </div>
    );
}

export default SearchBar;