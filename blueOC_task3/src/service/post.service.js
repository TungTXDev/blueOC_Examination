import { fetchPostDetailsFailure, fetchPostDetailsStart, fetchPostDetailsSuccess, fetchPostsFailure, fetchPostsStart, fetchPostsSuccess } from "../store/postsSlice";

export const fetchPosts = () => async (dispatch) => {
  dispatch(fetchPostsStart());
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await res.json();
    dispatch(fetchPostsSuccess(data));
  } catch (err) {
    dispatch(fetchPostsFailure(err.message));
  }
};

export const fetchPostDetails = (postId) => async (dispatch) => {
  dispatch(fetchPostDetailsStart());
  try {
    const [postRes, commentsRes] = await Promise.all([
      fetch(`https://jsonplaceholder.typicode.com/posts/${postId}`),
      fetch(`https://jsonplaceholder.typicode.com/posts/${postId}/comments`)
    ]);

    if (!postRes.ok) {
      throw new Error(`Post not found (ID: ${postId})`);
    }

    const post = await postRes.json();
    const comments = await commentsRes.json();

    if (!post || !post.id) {
      throw new Error(`Post not found (ID: ${postId})`);
    }

    dispatch(fetchPostDetailsSuccess({ post, comments }));
  } catch (err) {
    dispatch(fetchPostDetailsFailure(err.message));
  }
};

