export async function fetchComments(articleId) {
  const res = await fetch(`http://localhost:3001/api/articles/${articleId}/comments`);
  if (!res.ok) throw new Error('Failed to fetch comments');
  return res.json();
}

export async function createComment({ articleId, body, token }) {
  const res = await fetch(`http://localhost:3001/api/articles/${articleId}/comments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ body }),
  });
  if (!res.ok) throw new Error('Failed to create comment');
  return res.json();
}

export async function deleteComment({ commentId, token }) {
  const res = await fetch(`http://localhost:3001/api/comments/${commentId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  if (!res.ok) throw new Error('Failed to delete comment');
  return res.json();
}
