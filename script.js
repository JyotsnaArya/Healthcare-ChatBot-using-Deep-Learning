async function analyzeSymptoms(symptomText, weatherTemp) {
    addMessage("Analyzing symptoms using AI...", "bot");

    const response = await fetch("http://localhost:3000/api/doctor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            symptoms: symptomText,
            weather: weatherTemp
        })
    });

    const data = await response.json();
    addMessage(data.reply, "bot");
}
