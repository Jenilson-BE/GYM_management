import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Container, Form, Button, Table, Row, Col, Image } from "react-bootstrap";
import { Edit, Trash2, Save, X } from "lucide-react";

const Store = () => {
  const [items, setItems] = useState([]);
  console.log(items);
  
  const [form, setForm] = useState({
    name: "",
    image: "",
    price: "",
    ratings: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchItems();
  }, []);

  const fetchItems = async () => {
    try {
      const res = await axios.get("/api/store");
      setItems(res.data);
    } catch (error) {
      toast.error("Failed to fetch store items");
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateForm = () => {
    const { name, image, price, ratings } = form;

    if (!name || !image || !price || !ratings) {
      toast.error("All fields are required");
      return false;
    }
    if (isNaN(price) || parseFloat(price) <= 0) {
      toast.error("Price must be a positive number");
      return false;
    }
    if (isNaN(ratings) || parseFloat(ratings) < 0 || parseFloat(ratings) > 5) {
      toast.error("Ratings must be between 0 and 5");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    toast((t) => (
      <span>
        {isEditing ? "Update item?" : "Add new item?"}
        <div className="mt-2 d-flex justify-content-end gap-2">
          <Button
            size="sm"
            variant="success"
            onClick={async () => {
              toast.dismiss(t.id);
              try {
                if (isEditing) {
                  await axios.put(`/api/store/${editingId}`, form);
                  toast.success("Item updated");
                } else {
                  await axios.post("/api/store", form);
                  toast.success("Item added");
                }
                setForm({ name: "", image: "", price: "", ratings: "" });
                setIsEditing(false);
                setEditingId(null);
                fetchItems();
              } catch {
                toast.error("Submission failed");
              }
            }}
          >
            Yes
          </Button>
          <Button
            size="sm"
            variant="outline-secondary"
            onClick={() => toast.dismiss(t.id)}
          >
            No
          </Button>
        </div>
      </span>
    ));
  };

  const deleteItem = async (id) => {
    try {
      await axios.delete(`/api/store/${id}`);
      toast.success("Item deleted");
      fetchItems();
    } catch {
      toast.error("Error deleting item");
    }
  };

  const editItem = (item) => {
    setForm({
      name: item.name,
      image: item.image,
      price: item.price,
      ratings: item.ratings,
    });
    setIsEditing(true);
    setEditingId(item.id);
  };

  const cancelEdit = () => {
    setForm({ name: "", image: "", price: "", ratings: "" });
    setIsEditing(false);
    setEditingId(null);
  };

  return (
    <Container className="py-4">
      <Toaster />
      <h2 className="mb-4">Store Inventory</h2>

      <Form onSubmit={handleSubmit}>
        <Row className="align-items-end">
          <Col md={3}>
            <Form.Group>
              <Form.Label>Name</Form.Label>
              <Form.Control
                name="name"
                value={form.name}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={3}>
            <Form.Group>
              <Form.Label>Image URL</Form.Label>
              <Form.Control
                name="image"
                value={form.image}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={2}>
            <Form.Group>
              <Form.Label>Price</Form.Label>
              <Form.Control
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={2}>
            <Form.Group>
              <Form.Label>Ratings</Form.Label>
              <Form.Control
                type="number"
                name="ratings"
                value={form.ratings}
                step="0.1"
                max="5"
                min="0"
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col xs="auto" className="mt-3">
            <Button type="submit" variant={isEditing ? "warning" : "primary"}>
              {isEditing ? <Save size={16} className="me-1" /> : null}
              {isEditing ? "Update" : "Add"}
            </Button>{" "}
            {isEditing && (
              <Button variant="secondary" onClick={cancelEdit}>
                <X size={16} />
              </Button>
            )}
          </Col>
        </Row>
      </Form>

      <hr />

      <Table striped bordered hover responsive className="mt-4">
        <thead>
          <tr>
            <th>Image</th>
            <th>Name</th>
            <th>Price</th>
            <th>Ratings</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td>
                <Image src={item.image} alt={item.image}width={60} height={60} rounded />
              </td>
              <td>{item.name}</td>
              <td>${item.price}</td>
              <td>{item.ratings} ⭐</td>
              <td>
                <Button
                  variant="info"
                  size="sm"
                  className="me-2"
                  onClick={() => editItem(item)}
                >
                  <Edit size={16} />
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteItem(item.id)}
                >
                  <Trash2 size={16} />
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
    </Container>
  );
};

export default Store;
