import { Table, Button, Form, Row, Col } from 'react-bootstrap';
import { FaTimes } from 'react-icons/fa';
import { useState } from 'react';
import Message from '../../components/Message';
import Loader from '../../components/Loader';
import Paginate from '../../components/Paginate';
import { useGetOrdersQuery } from '../../slices/ordersApiSlice';
import { Link, useParams, useNavigate } from 'react-router-dom';

const OrderListScreen = () => {
  const { pageNumber, keyword: urlKeyword } = useParams();
  const navigate = useNavigate();
  const [keyword, setKeyword] = useState(urlKeyword || '');

  const { data, isLoading, error } = useGetOrdersQuery({ keyword: urlKeyword, pageNumber });

  const submitHandler = (e) => {
    e.preventDefault();
    if (keyword.trim()) {
      navigate(`/admin/orderlist/search/${keyword.trim()}`);
    } else {
      navigate(`/admin/orderlist`);
    }
  };

  return (
    <>
      <Row className='align-items-center mb-4'>
        <Col>
          <h1>Orders</h1>
        </Col>
        <Col className='text-end'>
          <Form onSubmit={submitHandler} className='d-flex justify-content-end'>
            <Form.Control
              type='text'
              placeholder='Search by User Name, Email or Order ID'
              value={keyword}
              onChange={(e) => setKeyword(e.target.value)}
              style={{ width: '300px' }}
              className='mr-sm-2 ml-sm-5'
            ></Form.Control>
            <Button type='submit' variant='outline-success' className='p-2 mx-2'>Search</Button>
            {urlKeyword && (
              <Button type='button' variant='light' onClick={() => { setKeyword(''); navigate('/admin/orderlist'); }}>Clear</Button>
            )}
          </Form>
        </Col>
      </Row>
      {isLoading ? (
        <Loader />
      ) : error ? (
        <Message variant='danger'>
          {error?.data?.message || error.error}
        </Message>
      ) : (
        <>
          <Table striped bordered hover responsive className='table-sm'>
          <thead>
            <tr>
              <th>ID</th>
              <th>USER</th>
              <th>DATE</th>
              <th>TOTAL</th>
              <th>PAID</th>
              <th>DELIVERED</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {data?.orders?.map((order) => (
              <tr key={order._id}>
                <td>{order._id}</td>
                <td>{order.user && order.user.name}</td>
                <td>{order.createdAt.substring(0, 10)}</td>
                <td>${order.totalPrice}</td>
                <td>
                  {order.isPaid ? (
                    order.paidAt.substring(0, 10)
                  ) : (
                    <FaTimes style={{ color: 'red' }} />
                  )}
                </td>
                <td>
                  {order.isDelivered ? (
                    order.deliveredAt.substring(0, 10)
                  ) : (
                    <FaTimes style={{ color: 'red' }} />
                  )}
                </td>
                <td>
                  <Button
                    as={Link}
                    to={`/order/${order._id}`}
                    variant='light'
                    className='btn-sm'
                  >
                    Details
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
        <Paginate pages={data.pages} page={data.page} isAdmin={true} keyword={urlKeyword ? urlKeyword : ''} isOrderList={true} />
        </>
      )}
    </>
  );
};

export default OrderListScreen;
