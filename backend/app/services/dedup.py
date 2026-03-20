from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

def is_duplicate(new_title: str, existing_titles: list[str], threshold: float = 0.8) -> bool:
    if not existing_titles:
        return False
        
    titles = [new_title] + existing_titles
    try:
        vectorizer = TfidfVectorizer(stop_words='english')
        tfidf_matrix = vectorizer.fit_transform(titles)
        
        # Calculate cosine similarity between the new_title and all existing_titles
        cosine_similarities = cosine_similarity(tfidf_matrix[0:1], tfidf_matrix[1:]).flatten()
        
        # Check if max similarity exceeds threshold
        if max(cosine_similarities) >= threshold:
            return True
            
    except ValueError:
        # Happens if vocabulary is empty (e.g. titles are just stopwords)
        pass
        
    return False
