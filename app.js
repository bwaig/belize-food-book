
const data = {
    "Corozal": ["Corozal Town"],
    "Orange Walk": ["Orange Walk Town"],
    "Belize District": ["Belize City", "San Pedro"],
    "Cayo": ["San Ignacio", "Belmopan"],
    "Stann Creek": ["Dangriga", "Placencia"],
    "Toledo": ["Punta Gorda"]
};

const districtList = document.getElementById('districtList');
const vendorList = document.getElementById('vendorList');

Object.keys(data).forEach(district => {
    const districtDiv = document.createElement('div');
    districtDiv.className = 'card district';
    districtDiv.innerText = district;
    districtDiv.onclick = () => showCities(district);
    districtList.appendChild(districtDiv);
});

function showCities(district) {
    vendorList.innerHTML = '';
    data[district].forEach(city => {
        const cityDiv = document.createElement('div');
        cityDiv.className = 'card city';
        cityDiv.innerText = city;
        cityDiv.onclick = () => alert(`Showing vendors in ${city}, ${district}`);
        vendorList.appendChild(cityDiv);
    });
}

document.getElementById('submissionForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('vendorName').value;
    const type = document.getElementById('foodType').value;
    const district = document.getElementById('district').value;
    const city = document.getElementById('city').value;
    alert(`Submitted: ${name}, ${type}, ${city}, ${district}`);
    this.reset();
});
