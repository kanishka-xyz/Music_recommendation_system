import firebase_admin
from firebase_admin import credentials, firestore
import re

cred = credentials.Certificate('dataset/music-database-7fe72-firebase-adminsdk-fbsvc-e8dcc1bbb2.json')
firebase_admin.initialize_app(cred)
db = firestore.client()

songs_ref = db.collection("songs")
songs_docs = songs_ref.stream()

album_map = {}

for doc in songs_docs:
    song_data = doc.to_dict()
    album_name = song_data.get("album_name")
    artist_name = song_data.get("artists")
    song_title = song_data.get("track_name")
    genre = song_data.get("track_genre")
    release_year = song_data.get("release_year")

    if album_name and song_title and artist_name:
        if album_name not in album_map:
            album_map[album_name] = {
                "name": album_name,
                "artist": artist_name,
                "songs": [],
                "genre": genre if genre else "Unknown",
                "release_year": release_year if release_year else "Unknown"
            }

        album_map[album_name]["songs"].append(song_title)

# Step 4: Push albums to Firestore
batch = db.batch()
albums_ref = db.collection("albums")

for album, data in album_map.items():
    if album.strip():
        # Replace spaces with underscores and remove any special characters
        doc_id = album.strip().replace(" ", "_").lower()
        doc_id = re.sub(r"[^a-zA-Z0-9_]", "", doc_id)

        # Ensure that the doc_id does not start with '__' (reserved by Firestore)
        if doc_id.startswith("__"):
            doc_id = "album_" + doc_id[2:]

        if doc_id:
            doc_ref = albums_ref.document(doc_id)
            batch.set(doc_ref, data)

batch.commit()
print("Albums successfully pushed to Firestore!")
