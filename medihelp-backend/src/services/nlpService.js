// Start with diabetes medicine dictionary
const diabetesMeds = ["Metformin", "Insulin", "Glipizide", "Glyburide", "Sitagliptin"];

function extractPrescriptionData(rawText) {
  let medicines = [];

  diabetesMeds.forEach(med => {
    const regex = new RegExp(`${med}`, "i");
    if (regex.test(rawText)) {
      // capture dosage
      const dosageMatch = rawText.match(/(\d+\s?mg|\d+\s?ml)/i);
      const freqMatch = rawText.match(/once|twice|daily|morning|night/i);

      medicines.push({
        medicineName: med,
        dosage: dosageMatch ? dosageMatch[0] : "Not detected",
        frequency: freqMatch ? freqMatch[0] : "Not detected"
      });
    }
  });

  return medicines;
}

module.exports = { extractPrescriptionData };