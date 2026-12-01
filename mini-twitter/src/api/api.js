const SERVER_URL = "http://localhost:3000";

export const getAllPosts = async () => {
  try {
    const response = await fetch(`${SERVER_URL}/posts`);
    if (!response.ok) {
      throw new Error(`Failed to fetch posts (${response.status})`);
    }
    return await response.json();
  } catch (error) {
    console.error(error);
    return [];
  }
};

export const getPostDetails = async (postId) => {
  try {
    const postResponse = await fetch(`${SERVER_URL}/posts/${postId}`);
    if (!postResponse.ok) {
      throw new Error(`Failed to fetch post (${postResponse.status})`);
    }
    const post = await postResponse.json();

    const commentsResponse = await fetch(
      `${SERVER_URL}/posts/${postId}/comments`
    );
    if (!commentsResponse.ok) {
      throw new Error(`Failed to fetch comments (${commentsResponse.status})`);
    }
    const comments = await commentsResponse.json();

    return { post, comments };
  } catch (error) {
    console.error(error);
    return { post: null, comments: [] };
  }
};

export const createNewPost = async (newPostData) => {
  try {
    const response = await fetch(`${SERVER_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newPostData),
    });
    if (!response.ok) {
      throw new Error(`Failed to create post (${response.status})`);
    }
    return await response.json();
  } catch (error) {
    console.error(error);
  }
};

export const createNewComment = async (postId, newCommentData) => {
  try {
    const response = await fetch(`${SERVER_URL}/posts/${postId}/comments`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCommentData),
    });
    if (!response.ok) {
      throw new Error(`Failed to create comment (${response.status})`);
    }
    return await response.json();
  } catch (error) {
    console.error(error);
  }
};