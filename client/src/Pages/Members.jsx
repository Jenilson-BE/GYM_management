import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Container, Form, Button, Table, Row, Col } from "react-bootstrap";
import { Edit, Trash2, Save, X } from "lucide-react";

const Members = () => {
  const [members, setMembers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    number: "",
    email: "",
    address: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const res = await axios.get("/api/users");
      setMembers(res.data);
    } catch (error) {
      toast.error("Failed to fetch members");
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateForm = () => {
    const { name, number, email, address } = form;
    const numberRegex = /^[0-9]{10}$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name || !number || !email || !address) {
      toast.error("All fields are required");
      return false;
    }
    if (!numberRegex.test(number)) {
      toast.error("Invalid phone number (must be 10 digits)");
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
        {isEditing ? "Update member?" : "Add new member?"}
        <div className="mt-2 d-flex justify-content-end gap-2">
          <Button
            size="sm"
            variant="success"
            onClick={async () => {
              toast.dismiss(t.id);
              try {
                if (isEditing) {
                  await axios.put(`/api/users/${editingId}`, form);
                  toast.success("Member updated");
                } else {
                  await axios.post("/api/users", form);
                  toast.success("Member created");
                }
                setForm({ name: "", number: "", email: "", address: "" });
                setIsEditing(false);
                setEditingId(null);
                fetchMembers();
              } catch (err) {
                toast.error("Failed to submit member");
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

  const deleteMember = async (id) => {
    try {
      await axios.delete(`/api/users/${id}`);
      toast.success("Member deleted");
      fetchMembers();
    } catch {
      toast.error("Error deleting member");
    }
  };

  const editMember = (member) => {
    setForm({
      name: member.name,
      number: member.number,
      email: member.email,
      address: member.address,
    });
    setIsEditing(true);
    setEditingId(member.id);
  };

  const cancelEdit = () => {
    setForm({ name: "", number: "", email: "", address: "" });
    setIsEditing(false);
    setEditingId(null);
  };

  return (
    <Container className="py-4">
      <Toaster />
      <h2 className="mb-4">Gym Members</h2>

      <Form  noValidate onSubmit={handleSubmit}>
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
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {members.map((member) => (
            <tr key={member.id}>
              <td>{member.name}</td>
              <td>{member.number}</td>
              <td>{member.email}</td>
              <td>{member.address}</td>
              <td>
                <Button
                  variant="info"
                  size="sm"
                  onClick={() => editMember(member)}
                  className="me-2"
                >
                  <Edit size={16} />
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteMember(member.id)}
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

export default Members;
