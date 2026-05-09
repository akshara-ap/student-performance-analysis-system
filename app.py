from flask import Flask, jsonify, request
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

model = joblib.load('saved_model.pkl')

@app.route('/')
def home():
    return jsonify({
        "message": "Student Performance Prediction API Running"
    })

@app.route('/predict', methods=['POST'])
def predict():

    data = request.json

    sample = [[
        float(data['hours_studied']),
        float(data['attendance']),
        float(data['sleep_hours']),
        float(data['internet_usage']),
        float(data['previous_score'])
    ]]

    prediction = model.predict(sample)

    return jsonify({
        "predicted_score": round(float(prediction[0]), 2)
    })

if __name__ == '__main__':
    app.run(debug=True)