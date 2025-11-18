import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { fetchPosts } from "../service/post.service";
import { Container, Row, Col, Card, Form, Spinner, Alert, Pagination } from 'react-bootstrap';

const PostsList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, loading, error } = useSelector((state) => state.posts);

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const numPage = 10;

  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  //Tìm kiếm
  const filtered = items.filter(
    (p) => p.title.toLowerCase().includes(search.toLowerCase()) || 
           p.body.toLowerCase().includes(search.toLowerCase())
  );
  const totalPages = Math.ceil(filtered.length / numPage);
  const displayed = filtered.slice((page - 1) * numPage, page * numPage);

  const postDetail = (id) => {
    navigate(`/post/${id}/comments`);
  }

  if (loading) return (
    <Container className="text-center mt-5">
      <Spinner animation="border" />
      <p>Loading posts...</p>
    </Container>
  );

  if (error) return (
    <Container className="mt-5">
      <Alert variant="danger">Error: {error}</Alert>
    </Container>
  );

  return (
    <Container className="py-4">
      <h1 className="text-center mb-4">Posts</h1>

      <Row className="mb-4">
        <Col md={{ span: 8, offset: 2 }}>
          <Form.Control
            placeholder="Search posts..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </Col>
      </Row>

      {displayed.length === 0 ? (
        <Alert variant="info" className="text-center">No posts found</Alert>
      ) : (
        <Row>
          {displayed.map((p) => (
            <Col key={p.id} md={12} className="mb-3">
              <Card style={{ cursor: 'pointer' }} onClick={() => postDetail(p.id)}>
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <Card.Title className="mb-0">{p.title}</Card.Title>
                    <span className="badge bg-primary ms-2">ID: {p.id}</span>
                  </div>
                  <Card.Text className="mt-2">{p.body.substring(0, 100)}...</Card.Text>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      {totalPages > 1 && (
        <Row className="mt-4">
          <Col className="d-flex justify-content-center">
            <Pagination>
              <Pagination.Prev disabled={page === 1} onClick={() => setPage(page - 1)} />
              {[...Array(totalPages)].map((_, i) => (
                <Pagination.Item
                  key={i + 1}
                  active={page === i + 1}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </Pagination.Item>
              ))}
              <Pagination.Next disabled={page === totalPages} onClick={() => setPage(page + 1)} />
            </Pagination>
          </Col>
        </Row>
      )}
    </Container>
  );
};

export default PostsList;
