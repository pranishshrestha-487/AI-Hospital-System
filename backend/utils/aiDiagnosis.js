function analyzeSymptoms(symptoms) {
  const input = symptoms.toLowerCase();

  if (input.includes("fever") || input.includes("cough")) {
    return {
      illness: "Flu or viral infection",
      doctor: "General Physician",
      urgency: "Medium"
    };
  }

  if (input.includes("chest pain")) {
    return {
      illness: "Possible heart issue",
      doctor: "Cardiologist",
      urgency: "High"
    };
  }

  if (input.includes("headache")) {
    return {
      illness: "Migraine",
      doctor: "Neurologist",
      urgency: "Low"
    };
  }

  if (input.includes("rash") || input.includes("skin")) {
    return {
      illness: "Skin condition",
      doctor: "Dermatologist",
      urgency: "Low"
    };
  }

  return {
    illness: "General illness",
    doctor: "General Physician",
    urgency: "Unknown"
  };
}

module.exports = analyzeSymptoms;