import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.model_selection import train_test_split
import joblib

# Sample Dataset

data = {
    'hours_studied': [2, 3, 4, 5, 6, 7, 8, 9],
    'attendance': [60, 65, 70, 75, 80, 85, 90, 95],
    'sleep_hours': [5, 6, 7, 6, 8, 7, 8, 9],
    'internet_usage': [6, 5, 4, 4, 3, 2, 2, 1],
    'previous_score': [40, 45, 50, 60, 70, 75, 85, 90],
    'final_score': [45, 50, 55, 65, 72, 80, 88, 95]
}


df = pd.DataFrame(data)

X = df[[
    'hours_studied',
    'attendance',
    'sleep_hours',
    'internet_usage',
    'previous_score'
]]
y = df['final_score']

X_train, X_test, y_train, y_test = train_test_split(
    X,
    y,
    test_size=0.2,
    random_state=42
)

model = LinearRegression()
model.fit(X_train, y_train)

joblib.dump(model, 'saved_model.pkl')

print("Model Trained Successfully")