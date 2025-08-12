const API_BASE = 'http://localhost:3001/api';

export async function fetchArticles() {
  const res = await fetch(`${API_BASE}/articles`);
  if (!res.ok) throw new Error('Failed to fetch articles');
  return res.json();
}

export async function fetchArticle(id) {
  const res = await fetch(`${API_BASE}/articles/${id}`);
  if (!res.ok) throw new Error('Failed to fetch article');
  return res.json();
}

export async function createArticle(articleData) {
  const formData = new FormData();
  formData.append('title', articleData.title);
  formData.append('body', articleData.body);
  formData.append('tags', articleData.tags);
  
  if (articleData.image) {
    formData.append('image', articleData.image);
  }

  const res = await fetch(`${API_BASE}/articles`, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${articleData.token}`
    },
    body: formData
  });
  
  if (!res.ok) throw new Error('Failed to create article');
  return res.json();
}

export async function updateArticle(articleData) {
  const formData = new FormData();
  formData.append('title', articleData.title);
  formData.append('body', articleData.body);
  formData.append('tags', articleData.tags);
  
  if (articleData.image) {
    formData.append('image', articleData.image);
  }

  const res = await fetch(`${API_BASE}/articles/${articleData.id}`, {
    method: 'PUT',
    headers: {
      'Authorization': `Bearer ${articleData.token}`
    },
    body: formData
  });
  
  if (!res.ok) throw new Error('Failed to update article');
  return res.json();
}

export async function deleteArticle(articleData) {
  const res = await fetch(`${API_BASE}/articles/${articleData.id}`, {
    method: 'DELETE',
    headers: {
      'Authorization': `Bearer ${articleData.token}`
    }
  });
  
  if (!res.ok) throw new Error('Failed to delete article');
  return res.json();
}

export async function fetchUserArticles(username) {
  const res = await fetch(`${API_BASE}/users/${encodeURIComponent(username)}/articles`);
  if (!res.ok) throw new Error('Failed to fetch user articles');
  return res.json();
}

export async function fetchArticlesByTag(tag) {
  const res = await fetch(`${API_BASE}/articles/tag/${encodeURIComponent(tag)}`);
  if (!res.ok) throw new Error('Failed to fetch articles by tag');
  return res.json();
}

export async function fetchAllTags() {
  const res = await fetch(`${API_BASE}/tags`);
  if (!res.ok) throw new Error('Failed to fetch tags');
  return res.json();
}
