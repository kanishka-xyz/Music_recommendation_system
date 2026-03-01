import firebase_admin
from firebase_admin import credentials, firestore
import re 

cred = credentials.Certificate('dataset/music-database-7fe72-firebase-adminsdk-fbsvc-e8dcc1bbb2.json')  # Replace with your Firebase credentials
firebase_admin.initialize_app(cred)
db = firestore.client()

# Step 2: Fetch all songs from Firestore
songs_ref = db.collection("songs")
songs_docs= songs_ref.stream()

artist_map = {}

# Step 3: Process each song
for doc in songs_docs:
    song_data = doc.to_dict()
    artist_name = song_data.get("artists")  # Assuming your Firestore songs have "artist" field
    song_title = song_data.get("track_name")   # Assuming song title is stored as "title"

    if artist_name and song_title:  # Ensure no missing data
        if artist_name not in artist_map:
            artist_map[artist_name] = {
                "name": artist_name,
                "songs": []
            }
        artist_map[artist_name]["songs"].append(song_title)

# Step 4: Push artists to Firestore
batch = db.batch()
artists_ref = db.collection("artists")


for artist, data in artist_map.items():
    if artist.strip():  # Ensure artist name is not empty
        doc_id = artist.strip().lower().replace(" ", "_")  # Replace spaces with underscores
        doc_id = re.sub(r"[^a-zA-Z0-9_]", "", doc_id)  # Remove special characters

        if doc_id:  # Ensure the document ID is still valid
            doc_ref = artists_ref.document(doc_id)
            batch.set(doc_ref, data)


batch.commit()
print("Artists successfully pushed to Firestore!")

