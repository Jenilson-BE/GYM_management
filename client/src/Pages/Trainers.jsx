import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Container, Form, Button, Table, Row, Col } from "react-bootstrap";
import { Edit, Trash2, Save, X } from "lucide-react";

const Trainer = () => {
  const [trainers, setTrainers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    number: "",
    email: "",
    address: "",
    experiences: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTrainers();
  }, []);

  const fetchTrainers = async () => {
    try {
      const res = await axios.get("/api/trainers");
      setTrainers(res.data);
    } catch (error) {
      toast.error("Failed to fetch trainers");
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateForm = () => {
    const { name, number, email, address, experiences } = form;
    const numberRegex = /^[0-9]{10}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !number || !email || !address || !experiences) {
      toast.error("All fields are required");
      return false;
    }
    if (!numberRegex.test(number)) {
      toast.error("Phone number must be 10 digits");
      return false;
    }
    if (!emailRegex.test(email)) {
      toast.error("Invalid email format");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    toast((t) => (
      <span>
        {isEditing ? "Update trainer?" : "Add new trainer?"}
        <div className="mt-2 d-flex justify-content-end gap-2">
          <Button
            size="sm"
            variant="success"
            onClick={async () => {
              toast.dismiss(t.id);
              try {
                if (isEditing) {
                  await axios.put(`/api/trainers/${editingId}`, form);
                  toast.success("Trainer updated");
                } else {
                  await axios.post("/api/trainers", form);
                  toast.success("Trainer added");
                }
                setForm({
                  name: "",
                  number: "",
                  email: "",
                  address: "",
                  experiences: "",
                });
                setIsEditing(false);
                setEditingId(null);
                fetchTrainers();
              } catch (err) {
                toast.error("Failed to submit trainer");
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

  const deleteTrainer = async (id) => {
    try {
      await axios.delete(`/api/trainers/${id}`);
      toast.success("Trainer deleted");
      fetchTrainers();
    } catch {
      toast.error("Error deleting trainer");
    }
  };

  const editTrainer = (trainer) => {
    setForm({
      name: trainer.name,
      number: trainer.number,
      email: trainer.email,
      address: trainer.address,
      experiences: trainer.experiences,
    });
    setIsEditing(true);
    setEditingId(trainer.id);
  };

  const cancelEdit = () => {
    setForm({
      name: "",
      number: "",
      email: "",
      address: "",
      experiences: "",
    });
    setIsEditing(false);
    setEditingId(null);
  };

  return (
    <Container className="py-4">
      <Toaster />
      <h2 className="mb-4">Trainers</h2>

      <Form noValidate onSubmit={handleSubmit}>
        <Row className="align-items-end">
          <Col>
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

          <Col>
            <Form.Group>
              <Form.Label>Number</Form.Label>
              <Form.Control
                name="number"
                value={form.number}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col>
            <Form.Group>
              <Form.Label>Email</Form.Label>
              <Form.Control
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col>
            <Form.Group>
              <Form.Label>Address</Form.Label>
              <Form.Control
                name="address"
                value={form.address}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col>
            <Form.Group>
              <Form.Label>Experiences</Form.Label>
              <Form.Control
                name="experiences"
                value={form.experiences}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col xs="auto">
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
            <th>Name</th>
            <th>Number</th>
            <th>Email</th>
            <th>Address</th>
            <th>Experiences</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {trainers.map((trainer) => (
            <tr key={trainer.id}>
              <td>{trainer.name}</td>
              <td>{trainer.number}</td>
              <td>{trainer.email}</td>
              <td>{trainer.address}</td>
              <td>{trainer.experiences}</td>
              <td>
                <Button
                  variant="info"
                  size="sm"
                  onClick={() => editTrainer(trainer)}
                  className="me-2"
                >
                  <Edit size={16} />
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteTrainer(trainer.id)}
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

export default Trainer;
