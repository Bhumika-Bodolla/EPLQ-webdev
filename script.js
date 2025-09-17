document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("searchForm");
  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const category = document.getElementById("category").value.trim().toLowerCase();
    const location = document.getElementById("location").value.trim();
    const results = document.getElementById("results");
    results.innerHTML = "";

    const data = {
      hospital: ["Apollo Hospital", "City Care Hospital", "Global Health Clinic"],
      school: ["Greenwood School", "City High School", "St. Xavier’s School"],
      petrol: ["IndianOil Petrol Bunk", "HP Petrol Station", "Reliance Fuel"],
      restaurant: ["Spice Hub Restaurant", "Foodie’s Paradise", "Veggie Delight"],
      atm: ["HDFC ATM", "SBI ATM", "ICICI ATM"],
      mall: ["City Center Mall", "MegaMart Mall", "Lifestyle Mall"],
      park: ["Central Park", "Green Valley Park", "Rose Garden"]
    };

    function getRandomDistance() {
      return (Math.random() * 9 + 1).toFixed(1);
    }

    if (data[category]) {
      data[category].forEach(item => {
        let li = document.createElement("li");
        li.className = "list-group-item";
        li.textContent = `${item} - ${location} (Approx. ${getRandomDistance()} km away)`;
        results.appendChild(li);
      });
    } else {
      results.innerHTML = `<li class="list-group-item text-danger">
        No results found for "${category}" in "${location}".
      </li>`;
    }
  });
});
