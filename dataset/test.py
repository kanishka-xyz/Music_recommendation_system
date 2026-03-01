import pandas as pd 

df = pd.read_csv('dataset/dataset.csv')


selected_columns = ["track_id", "track_name", "artists", "album_name", "tempo", "liveness", "instrumentalness", "acousticness"]
df_selected = df[selected_columns]
df_selected = df.sample(n=5000, random_state=42)  # Randomly selects 5000 rows


print(df_selected.tail())

