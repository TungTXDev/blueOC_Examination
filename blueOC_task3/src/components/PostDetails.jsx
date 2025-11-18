import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams, useNavigate } from 'react-router-dom';
import { clearCurrentPost } from '../store/postsSlice';
import { fetchPostDetails } from '../service/post.service';
import { Container, Card, Button, Spinner, Alert, ListGroup, Badge } from 'react-bootstrap';

const PostDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { currentPost, comments, detailsLoading, detailsError } = useSelector(
    state => state.posts
  );

  useEffect(() => {
    dispatch(fetchPostDetails(id));
    return () => {
      dispatch(clearCurrentPost());
    };
  }, [dispatch, id]);

  if (detailsLoading) {
    return (
      <Container className="text-center mt-5">
        <Spinner animation="border" />
        <p>Loading post details...</p>
      </Container>
    );
  }

  if (detailsError) {
    return (
      <Container className="mt-5">
        <Alert variant="danger">
          <Alert.Heading>Oops! Something went wrong</Alert.Heading>
          <p>{detailsError}</p>
        </Alert>
        <Button variant="primary" onClick={() => navigate('/')}>
          ← Back to Posts
        </Button>
      </Container>
    );
  }

  if (!detailsLoading && !currentPost) {
    return (
      <Container className="mt-5">
        <Alert variant="warning">
          <Alert.Heading>Post not found</Alert.Heading>
          <p>The post you're looking for doesn't exist or has been removed.</p>
        </Alert>
        <Button variant="primary" onClick={() => navigate('/')}>
          ← Back to Posts
        </Button>
      </Container>
    );
  }

  return (
    <Container className="py-4">
      <Button onClick={() => navigate('/')} className="mb-4">
        ← Back to Posts
      </Button>

      <Card className="mb-4">
        <Card.Body>
          <Card.Title>{currentPost.title}</Card.Title>
          <Card.Text>{currentPost.body}</Card.Text>
        </Card.Body>
      </Card>

      <Card>
        <Card.Header className="bg-primary text-white">
          <h5 className="mb-0">
            Comments <Badge bg="light" text="dark">{comments.length}</Badge>
          </h5>
        </Card.Header>
        {comments.length === 0 ? (
          <Card.Body className="text-center py-5">
            <Alert variant="info" className="mb-0">
              <i className="bi bi-chat-left-text"></i>
              <p className="mb-0 mt-2">No comments yet</p>
            </Alert>
          </Card.Body>
        ) : (
          <ListGroup variant="flush">
            {comments.map(comment => (
              <ListGroup.Item key={comment.id} className="py-3">
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <strong className="text-capitalize">{comment.name}</strong>
                  <Badge bg="primary">{comment.email}</Badge>
                </div>
                <p className="mb-0 text-muted">{comment.body}</p>
              </ListGroup.Item>
            ))}
          </ListGroup>
        )}
      </Card>
    </Container>
  );
};

export default PostDetails;
