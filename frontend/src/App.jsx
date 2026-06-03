import { useState } from "react";

function App() {
  const [formData, setFormData] = useState({
    height_cm: "",
    shoulder_inches: "",
    chest_inches: "",
    waist_inches: "",
  });

  const [result, setResult] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const predictSize = async () => {
    const response = await fetch("http://127.0.0.1:5000/predict", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        height_cm: Number(formData.height_cm),
        shoulder_inches: Number(formData.shoulder_inches),
        chest_inches: Number(formData.chest_inches),
        waist_inches: Number(formData.waist_inches),
      }),
    });

    const data = await response.json();
    setResult(data.predicted_size);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>Men's Size Predictor</h1>

      <input
        type="number"
        name="height_cm"
        placeholder="Height (cm)"
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="number"
        name="shoulder_inches"
        placeholder="Shoulder (inches)"
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="number"
        name="chest_inches"
        placeholder="Chest (inches)"
        onChange={handleChange}
      />
      <br /><br />

      <input
        type="number"
        name="waist_inches"
        placeholder="Waist (inches)"
        onChange={handleChange}
      />
      <br /><br />

      <button onClick={predictSize}>
        Predict Size
      </button>

      <h2>{result && `Recommended Size: ${result}`}</h2>
    </div>
  );
}

export default App;