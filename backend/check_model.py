import joblib

model = joblib.load("mens_size_model.pkl")

print("Number of features:", model.n_features_in_)

if hasattr(model, "feature_names_in_"):
    print("Feature names:", model.feature_names_in_)
else:
    print("Feature names not stored in model")