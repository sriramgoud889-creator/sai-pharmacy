// 1. EXISTING AI SYMPTOM CHECKER CODE
function checkSymptoms() {
    let symptom = document.getElementById("symptom").value;
    let result = document.getElementById("result");

    if (symptom == "") {
        result.innerHTML = "<p style='color:red;'><b>Please select a symptom.</b></p>";
    }
    else if (symptom == "fever") {
        result.innerHTML = `
        <h3>Fever</h3>
        <p><b>Possible Advice:</b> Take rest and drink plenty of water.</p>
        <p><b>Suggested OTC Medicine:</b> Paracetamol (General Suggestion)</p>
        <p>If fever is above 102°F or lasts more than 3 days, consult a doctor immediately.</p>
        `;
    }
    else if (symptom == "cold") {
        result.innerHTML = `
        <h3>Cold</h3>
        <p><b>Possible Advice:</b> Drink warm water and take steam inhalation.</p>
        <p><b>Suggested OTC Medicine:</b> Cetirizine (General Suggestion)</p>
        <p>If symptoms continue for more than 5 days, consult a doctor.</p>
        `;
    }
    else if (symptom == "headache") {
        result.innerHTML = `
        <h3>Headache</h3>
        <p><b>Possible Advice:</b> Rest in a quiet room and stay hydrated.</p>
        <p><b>Suggested OTC Medicine:</b> Paracetamol (General Suggestion)</p>
        <p>If headache is severe or frequent, consult a doctor.</p>
        `;
    }
    else if (symptom == "stomach") {
        result.innerHTML = `
        <h3>Stomach Pain</h3>
        <p><b>Possible Advice:</b> Avoid spicy food and drink ORS.</p>
        <p><b>Suggested OTC Medicine:</b> ORS or Antacid (General Suggestion)</p>
        <p>If pain is severe or continuous, consult a doctor immediately.</p>
        `;
    }
    else if (symptom == "cough") {
        result.innerHTML = `
        <h3>Cough</h3>
        <p><b>Possible Advice:</b> Drink warm water and honey.</p>
        <p><b>Suggested OTC Medicine:</b> Cough Syrup (General Suggestion)</p>
        <p>If cough lasts more than one week, consult a doctor.</p>
        `;
    }
    else if (symptom == "allergy") {
        result.innerHTML = `
        <h3>Allergy</h3>
        <p><b>Possible Advice:</b> Avoid allergens and keep surroundings clean.</p>
        <p><b>Suggested OTC Medicine:</b> Cetirizine (General Suggestion)</p>
        <p>If swelling or breathing difficulty occurs, consult a doctor immediately.</p>
        `;
    }
    else if (symptom == "chest") {
        result.innerHTML = `
        <h3 style="color:red;">⚠ Chest Pain</h3>
        <p><b>This may be a serious medical emergency.</b></p>
        <p>Please consult a doctor immediately or visit the nearest hospital.</p>
        <p>Do not self-medicate.</p>
        `;
    }
    else if (symptom == "breathing") {
        result.innerHTML = `
        <h3 style="color:red;">🚨 Difficulty Breathing</h3>
        <p><b>Emergency!</b></p>
        <p>Please consult a doctor immediately or call 108.</p>
        <p>This requires immediate medical attention.</p>
        `;
    }

    result.innerHTML += `
    <hr>
    <small>
    <b>Disclaimer:</b> This AI Symptom Checker provides only general health information.
    Always consult a qualified doctor before taking any medicine.
    </small>
    `;
}

// 2. NEW ORDER POPUP + WHATSAPP CODE - I add chesa
const popup = document.getElementById("orderPopup");
const orderBtn = document.getElementById("orderBtn");

// Open Popup when "Order Medicines Now" clicked
orderBtn.onclick = function() {
  popup.style.display = "block";
}

// Close Popup when X clicked
function closePopup(){
  popup.style.display = "none";
}

// Close Popup when clicking outside
window.onclick = function(event) {
  if (event.target == popup) {
    popup.style.display = "none";
  }
}

// Form Submit -> Send to WhatsApp
document.getElementById("orderForm").onsubmit = function(e){
  e.preventDefault();
  
  let name = document.getElementById("name").value;
  let phone = document.getElementById("phone").value;
  let address = document.getElementById("address").value;
  let items = document.getElementById("items").value;
  let qty = document.getElementById("quantity").value;
  
  // YOUR WHATSAPP NUMBER
  let whatsappNumber = "918897907797"; 
  
  let message = `*New Order - Sai Pharmacy*%0A%0A`+
                `*Name:* ${name}%0A`+
                `*Phone:* ${phone}%0A`+
                `*Address:* ${address}%0A`+
                `*Items:* ${items}%0A`+
                `*Quantity:* ${qty} tablets max`;
  
  let url = `https://wa.me/${whatsappNumber}?text=${message}`;
  window.open(url, '_blank');
  
  alert("Order details sent to WhatsApp!");
  closePopup();
  document.getElementById("orderForm").reset();
}