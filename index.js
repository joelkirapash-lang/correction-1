
// index.js
const weatherApi = "https://api.weather.gov/alerts/active?area="

// Your code here!
function displayAlerts(data) {

    const alertDisplay = document.getElementById('alerts-display')
    const errorMeesage = document.getElementById('error-message')

    errorMeesage.classList.add('hidden');
    errorMeesage.textContent = ""; 

    
    alertDisplay.innerHTML = "";
    
    const summary = document.createElement('h2');
    summary.textContent = `Weather Alerts: ${data.features.length}`;
    alertDisplay.appendChild(summary);

    data.features.forEach(feature=> {
        
   

    const title =document.createElement('h3')
    title.textContent = feature.properties.event

    const alerts =document.createElement("p")
    alerts.textContent = feature.properties.headline

    alertDisplay.appendChild(title)
    alertDisplay.appendChild( alerts)
     });

}


async function fetchWeatherAlerts() {
    const stateFech = document.getElementById('state-input')
    const abbr = stateFech.value
    const errorMeesage = document.getElementById('error-message');
    try {
    const response = await fetch(`${weatherApi}${abbr}`)
    if(!response.ok){
        throw error(`Error fetching data,${response.status}`)
    }
    const data = await response.json();

        stateFech.value = '';
        
        displayAlerts(data);

    } catch (error) {
        errorMeesage.classList.remove('hidden');
        errorMeesage.textContent = error.message; 
        console.error('Error fetching data', error);
    }
        
       
}

document.getElementById('fetch-alerts').addEventListener("click", fetchWeatherAlerts);