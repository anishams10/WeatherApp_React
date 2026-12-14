import background from './assets/background.jpg'
import './App.css'
import Navbar from './components/Navbar'
import SearchBar from './components/SearchBar'
import LiveWeather from './components/Liveweather'
import HourlyForecast from './components/Hourlyforecast'
import CityProvider  from './Context/CityContext'

function App() {
  return (
    <CityProvider>
        <div className="app">
              <img className="bgimg" src={background} />

              <div className="container">
                  <Navbar />

                  <div className="main-content">
                      <SearchBar />

                      <div className="report-container">
                          <LiveWeather />
                          <HourlyForecast />
                          {/* Other weather components */}
                      </div>
                  </div>
              </div>
          </div>
    </CityProvider>
  )
}

export default App