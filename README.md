# Credit Risk Analysis & Prediction

## 📌 Overview
This project analyzes customer financial data to understand **credit risk patterns** and predict whether a customer is **Low Risk (Good)** or **High Risk (Bad)**.

The focus is on **data analysis, feature engineering, and model-driven insights** to support better financial decision-making.

---

## 🎯 Objectives
- Analyze customer financial and behavioral data
- Identify key factors affecting credit risk
- Handle imbalanced datasets using SMOTE
- Build predictive models for credit classification
- Provide insights for loan approval decisions

---

## 📊 Key Analysis Performed
- Data cleaning and preprocessing
- Handling missing values and categorical encoding
- Exploratory Data Analysis (EDA)
- Feature selection using RFE
- Dimensionality reduction using PCA
- Class imbalance handling using SMOTE

---

## 📈 Models Used
- Random Forest
- XGBoost
- LSTM (Deep Learning)
- LSTM with Attention (Best Performing Model)

---

## 🛠️ Tech Stack
- Python
- Pandas, NumPy
- Scikit-learn
- TensorFlow / Keras
- XGBoost
- SHAP (Model Explainability)
- Matplotlib & Seaborn (Visualization)
- Flask (for prediction interface)

---


## 📂 Project Structure
```
credit_scoring/
├── app/            # Flask web app for prediction
├── notebooks/      # Analysis & modeling notebook
├── model/          # Trained model
├── data/           # Sample dataset
├── requirements.txt
├── README.md
```

---

## 📊 Dataset
The dataset used in this project contains customer financial and behavioral information relevant to credit risk analysis.

Due to data privacy considerations, the full dataset is not included in this repository. A sample dataset is provided for demonstration purposes.
---

## 🔍 Key Insights
- Credit risk is influenced by factors like income, loan amount, and employment length
- Imbalanced data can significantly affect model performance
- Feature selection improves model efficiency and accuracy

---

## ▶️ How to Run

### Install dependencies
```
pip install -r requirements.txt
```

### Run notebook
```
jupyter notebook
```

### Run web app
```
python app/app.py
```
---

## 📌 Business Impact
- Helps financial institutions assess borrower risk
- Supports data-driven loan approval decisions
- Reduces default risk through better classification

---

## 👨‍💻 Author
Varshini Kandian