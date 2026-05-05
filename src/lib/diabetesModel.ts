// SVM Linear model trained on PIMA Diabetes Dataset
// Features: Pregnancies, Glucose, BloodPressure, SkinThickness, Insulin, BMI, DiabetesPedigreeFunction, Age

const MODEL = {
  scaler_mean: [3.8450520833333335, 120.89453125, 69.10546875, 20.536458333333332, 79.79947916666667, 31.992578124999998, 0.47187630208333325, 33.240885416666664],
  scaler_scale: [3.3673836124089958, 31.95179590820272, 19.343201628981696, 15.941828626496939, 115.16894926467262, 7.87902573154013, 0.3311128160286291, 11.752572645994181],
  svm_coef: [0.3069273072994599, 1.009945677096243, -0.21146782843355494, 0.00036571975218402386, -0.16754678431091863, 0.6165827333342202, 0.25516051383185334, 0.07388958570058013],
  svm_intercept: -0.7382065636069547,
};

function sigmoid(x: number): number {
  return 1 / (1 + Math.exp(-x));
}

export interface PredictionInput {
  glucose: number;
  bmi: number;
  age: number;
  blood_pressure: number;
}

export interface PredictionResult {
  prediction: "DIABETIC" | "NON-DIABETIC";
  confidence: number;
  glucose: number;
  bmi: number;
  age_factor: number;
}

export function predictDiabetes(input: PredictionInput): PredictionResult {
  // Build full 8-feature vector with defaults for missing features
  // [Pregnancies, Glucose, BloodPressure, SkinThickness, Insulin, BMI, DiabetesPedigreeFunction, Age]
  const features = [
    0,                    // Pregnancies (default)
    input.glucose,
    input.blood_pressure,
    0,                    // SkinThickness (default)
    0,                    // Insulin (default)
    input.bmi,
    0.47,                 // DiabetesPedigreeFunction (mean as default)
    input.age,
  ];

  // Standardize
  const scaled = features.map((val, i) => (val - MODEL.scaler_mean[i]) / MODEL.scaler_scale[i]);

  // Linear SVM decision function: w·x + b
  let decision = MODEL.svm_intercept;
  for (let i = 0; i < scaled.length; i++) {
    decision += MODEL.svm_coef[i] * scaled[i];
  }

  // Convert to probability via sigmoid (Platt scaling approximation)
  const probability = sigmoid(decision);
  const isDiabetic = probability > 0.5;
  const confidence = isDiabetic ? probability * 100 : (1 - probability) * 100;

  // Age factor: normalized impact (0-1 scale)
  const ageFactor = Math.min(1, input.age / 80);

  return {
    prediction: isDiabetic ? "DIABETIC" : "NON-DIABETIC",
    confidence: Math.round(confidence * 10) / 10,
    glucose: input.glucose,
    bmi: input.bmi,
    age_factor: Math.round(ageFactor * 100) / 100,
  };
}
