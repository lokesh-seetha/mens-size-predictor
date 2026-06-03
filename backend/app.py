from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib

app = Flask(__name__)
CORS(app)

model = joblib.load("mens_size_model.pkl")
encoder = joblib.load("mens_size_encoder.pkl")

@app.route("/predict", methods=["POST"])
def predict():

    data = request.json

    height_cm = data["height_cm"]
    shoulder_inches = data["shoulder_inches"]
    chest_inches = data["chest_inches"]
    waist_inches = data["waist_inches"]

    prediction = model.predict([
        [
            height_cm,
            shoulder_inches,
            chest_inches,
            waist_inches
        ]
    ])

    size = encoder.inverse_transform(prediction)[0]

    return jsonify({
        "predicted_size": size
    })

if __name__ == "__main__":
    app.run(debug=True)