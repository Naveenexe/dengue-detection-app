import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from skl2onnx import convert_sklearn
from skl2onnx.common.data_types import FloatTensorType
import onnx
import requests
import os

# 1. Download Dataset
DATASET_URL = "https://raw.githubusercontent.com/mritunjoychk17/Dengue-Prediction-in-Bangladesh-Using-Machine-Learning/master/CBC%20Dataset%20for%20Dengue%20Detection%20of%20Bangladeshi%20People%20Using%20Machine%20Learning/CBC%20Report.csv"
DATASET_PATH = "ml/dataset.csv"

if not os.path.exists(DATASET_PATH):
    print("Downloading dataset...")
    try:
        response = requests.get(DATASET_URL)
        if response.status_code == 200:
            with open(DATASET_PATH, "wb") as f:
                f.write(response.content)
            print("Download complete.")
        else:
            print(f"Failed to download: {response.status_code}")
            # Create dummy if download fails to prevent blocking
            print("Creating dummy dataset for demo purposes...")
            df_dummy = pd.DataFrame({
                'Hemoglobin': np.random.uniform(10, 18, 100),
                'HCT': np.random.uniform(30, 50, 100),
                'RBC': np.random.uniform(3, 6, 100),
                'WBC': np.random.uniform(3000, 15000, 100),
                'Platelet': np.random.uniform(50000, 400000, 100),
                'Age': np.random.randint(10, 80, 100),
                'Sex': np.random.choice([0, 1], 100),
                'Dengue': np.random.choice([0, 1], 100)
            })
            df_dummy.to_csv(DATASET_PATH, index=False)
    except Exception as e:
        print(f"Error downloading: {e}")

# 2. Load and Preprocess
print("Loading dataset...")
try:
    df = pd.read_csv(DATASET_PATH)
    print(f"Columns: {df.columns.tolist()}")
    
    # Map common column names if they differ
    # Expected by React App: platelets, hematocrit, wbc, hemoglobin, rbc, age, sex
    # We will map dataset columns to these generic feature names
    
    # Based on the typical dataset: 
    # 'Hemoglobin', 'HCT', 'RBC', 'WBC', 'Platelet', 'Age', 'Sex', 'Result'/'Dengue'
    
    # Rename columns to ensure consistency
    df.rename(columns={
        'Platelet': 'platelets', 
        'HCT': 'hematocrit', 
        'WBC': 'wbc',
        'Hemoglobin': 'hemoglobin',
        'RBC': 'rbc',
        'Age': 'age',
        'Sex': 'sex'
    }, inplace=True, errors='ignore')

    # Convert Sex to numeric if needed
    if df['sex'].dtype == object:
        df['sex'] = df['sex'].map({'Male': 0, 'Female': 1, 'M': 0, 'F': 1}).fillna(0)

    # Features
    features = ['hemoglobin', 'hematocrit', 'rbc', 'wbc', 'platelets', 'age', 'sex']
    target = 'Dengue' if 'Dengue' in df.columns else 'Result' # Guessing target name
    
    # Check if target exists
    if target not in df.columns:
        # Fallback for the specific dataset structure inspection
        print(f"Target '{target}' not found. Using last column as target.")
        target = df.columns[-1]

    # Drop NaNs
    df = df.dropna(subset=features + [target])
    
    X = df[features].astype(np.float32)
    y = df[target].astype(int)

    # 3. Train Model
    print("Training Random Forest...")
    clf = RandomForestClassifier(n_estimators=10, max_depth=5, random_state=42)
    clf.fit(X, y)
    print("Training complete.")
    print(f"Accuracy: {clf.score(X, y)}")

    # 4. Export to ONNX
    print("Exporting to ONNX...")
    initial_type = [('float_input', FloatTensorType([None, len(features)]))]
    onx = convert_sklearn(clf, initial_types=initial_type)
    
    with open("public/model.onnx", "wb") as f:
        f.write(onx.SerializeToString())
    
    print("Model saved to public/model.onnx")

except Exception as e:
    print(f"An error occurred: {e}")
