import React, { useEffect, useState } from "react";
import axios from "axios";
import toast, { Toaster } from "react-hot-toast";
import { Container, Form, Button, Table, Row, Col } from "react-bootstrap";
import { Edit, Trash2, Save, X } from "lucide-react";

const Tools = () => {
  const [tools, setTools] = useState([]);
  const [form, setForm] = useState({
    name: "",
    quantity: "",
    conduction: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTools();
  }, []);

  const fetchTools = async () => {
    try {
      const res = await axios.get("/api/tools");
      setTools(res.data);
    } catch (error) {
      toast.error("Failed to fetch tools");
    }
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateForm = () => {
    const { name, quantity, conduction } = form;

    if (!name || !quantity || !conduction) {
      toast.error("All fields are required");
      return false;
    }

    if (isNaN(quantity) || parseInt(quantity) <= 0) {
      toast.error("Quantity must be a positive number");
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    toast((t) => (
      <span>
        {isEditing ? "Update tool?" : "Add new tool?"}
        <div className="mt-2 d-flex justify-content-end gap-2">
          <Button
            size="sm"
            variant="success"
            onClick={async () => {
              toast.dismiss(t.id);
              try {
                if (isEditing) {
                  await axios.put(`/api/tools/${editingId}`, form);
                  toast.success("Tool updated");
                } else {
                  await axios.post("/api/tools", form);
                  toast.success("Tool added");
                }
                setForm({ name: "", quantity: "", conduction: "" });
                setIsEditing(false);
                setEditingId(null);
                fetchTools();
              } catch (err) {
                toast.error("Failed to submit tool");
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

  const deleteTool = async (id) => {
    try {
      await axios.delete(`/api/tools/${id}`);
      toast.success("Tool deleted");
      fetchTools();
    } catch {
      toast.error("Error deleting tool");
    }
  };

  const editTool = (tool) => {
    setForm({
      name: tool.name,
      quantity: tool.quantity,
      conduction: tool.conduction,
    });
    setIsEditing(true);
    setEditingId(tool.id);
  };

  const cancelEdit = () => {
    setForm({ name: "", quantity: "", conduction: "" });
    setIsEditing(false);
    setEditingId(null);
  };

  return (
    <Container className="py-4">
      <Toaster />
      <h2 className="mb-4">Tools</h2>

      <Form noValidate onSubmit={handleSubmit}>
        <Row className="align-items-end">
          <Col md={4}>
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
              <Form.Label>Quantity</Form.Label>
              <Form.Control
                name="quantity"
                type="number"
                value={form.quantity}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group>
              <Form.Label>Conduction</Form.Label>
              <Form.Control
                name="conduction"
                value={form.conduction}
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
            <th>Name</th>
            <th>Quantity</th>
            <th>Conduction</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {tools.map((tool) => (
            <tr key={tool.id}>
              <td>{tool.name}</td>
              <td>{tool.quantity}</td>
              <td>{tool.conduction}</td>
              <td>
                <Button
                  variant="info"
                  size="sm"
                  onClick={() => editTool(tool)}
                  className="me-2"
                >
                  <Edit size={16} />
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => deleteTool(tool.id)}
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

export default Tools;
