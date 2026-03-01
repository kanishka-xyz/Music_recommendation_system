import pandas as pd
import json
import firebase_admin
from firebase_admin import credentials, firestore
import json


df = pd.read_csv('dataset/dataset.csv')


selected_columns = ["track_id", "track_name", "artists", "album_name", "tempo", "liveness", "instrumentalness", "acousticness"]
df_selected = df[selected_columns]
df_selected = df.sample(n=5000, random_state=42)  # Randomly selects 5000 rows


print(df_selected.index.size)

songs_json = df_selected.to_json(orient="records", indent=4)
with open("songs.json", "w") as file:
    file.write(songs_json)

print("✅ Data extracted and saved as songs.json")



# Initialize Firebase
cred = credentials.Certificate('dataset/music-database-7fe72-firebase-adminsdk-fbsvc-e8dcc1bbb2.json')  # Replace with your Firebase credentials
firebase_admin.initialize_app(cred)

db = firestore.client()

# Load JSON Data
with open("songs.json", "r") as file:
    songs_data = json.load(file)

# Upload to Firestore
for song in songs_data:
    song_id = song["track_id"]  # Use Spotify's unique ID as Firestore document ID
    db.collection("songs").document(song_id).set(song)
    print(f"✅ Uploaded: {song['track_name']}")

print("🔥 All songs uploaded successfully!")
