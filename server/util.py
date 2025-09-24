import json
import pickle
import numpy as np

__locations = None
__data_columns = None
__model = None

def get_estimated_price(location, sqft, bhk, bath):
    try:
        loc_index = __data_columns.index(location.lower())
    except ValueError:
        loc_index = -1
   
    z = np.zeros(len(__data_columns))
    z[0] = sqft
    z[1] = bath
    z[2] = bhk
    
    # Check if a valid location index was found before trying to access it
    if loc_index >= 0:
        z[loc_index] = 1
    
    return round(__model.predict([z])[0], 2)

def get_location_names():
    return __locations

def load_saved_artifacts():
    print("Loading saved artifacts...")
    global __data_columns
    global __locations
    global __model

    try:
        # Use relative path
        with open("./artifacts/columns.json", 'r') as f:
            __data_columns = json.load(f)['data_columns']
            __locations = __data_columns[3:]

        with open("./artifacts/banglore_home_prices_model.pickle", "rb") as f:
            __model = pickle.load(f)
            
        print("Loading saved artifacts...done")
        
    except FileNotFoundError as e:
        print(f"Error: Could not find file - {e}")
        raise
    except json.JSONDecodeError as e:
        print(f"Error: Could not parse JSON file - {e}")
        raise
    except Exception as e:
        print(f"Error loading artifacts: {e}")
        raise

if __name__ == "__main__":
    load_saved_artifacts()
    print(get_location_names())
    print(get_estimated_price('1st Phase JP Nagar', 1000, 3, 3))
    print(get_estimated_price('1st Phase JP Nagar', 1000, 2, 2))
    print(get_estimated_price('Kalhalli', 1000, 2, 2))
    print(get_estimated_price('Ejipura', 1000, 2, 2))