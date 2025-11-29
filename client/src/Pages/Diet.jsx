import React, { useState } from "react";
import { Container, Form, Button, Row, Col, Card } from "react-bootstrap";
import toast, { Toaster } from "react-hot-toast";

const Diet = () => {
  const [form, setForm] = useState({
    height: "",
    weight: "",
    age: "",
    gender: "male",
    activity: "moderate",
    goal: "maintain",
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const validateForm = () => {
    const { height, weight, age } = form;
    if (!height || !weight || !age) {
      toast.error("Please fill in all required fields");
      return false;
    }
    if (height <= 0 || weight <= 0 || age <= 0) {
      toast.error("Height, weight, and age must be positive numbers");
      return false;
    }
    return true;
  };

  const calculate = () => {
    if (!validateForm()) return;

    const { height, weight, age, gender, activity, goal } = form;

    // Convert to numbers
    const h = parseFloat(height);
    const w = parseFloat(weight);
    const a = parseInt(age);

    // Calculate BMR using Mifflin-St Jeor Equation
    let bmr =
      gender === "male"
        ? 10 * w + 6.25 * h - 5 * a + 5
        : 10 * w + 6.25 * h - 5 * a - 161;

    // Activity multipliers
    const activityLevels = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      very_active: 1.9,
    };

    let calorieNeeds = bmr * activityLevels[activity];

    // Adjust based on goal
    if (goal === "lose") calorieNeeds -= 500;
    else if (goal === "gain") calorieNeeds += 500;

    // Macronutrient calculation (in grams)
    const protein = (calorieNeeds * 0.3) / 4;
    const fats = (calorieNeeds * 0.25) / 9;
    const carbs = (calorieNeeds * 0.45) / 4;

    setResult({
      bmr: Math.round(bmr),
      calories: Math.round(calorieNeeds),
      protein: Math.round(protein),
      fats: Math.round(fats),
      carbs: Math.round(carbs),
    });
  };

  return (
    <Container className="py-4">
      <Toaster />
      <h2 className="mb-4">Personalized Diet Plan</h2>

      <Form>
        <Row>
          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>Height (cm)</Form.Label>
              <Form.Control
                type="number"
                name="height"
                value={form.height}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>Weight (kg)</Form.Label>
              <Form.Control
                type="number"
                name="weight"
                value={form.weight}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>Age</Form.Label>
              <Form.Control
                type="number"
                name="age"
                value={form.age}
                onChange={handleChange}
                required
              />
            </Form.Group>
          </Col>
        </Row>

        <Row>
          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>Gender</Form.Label>
              <Form.Select name="gender" value={form.gender} onChange={handleChange}>
                <option value="male">Male</option>
                <option value="female">Female</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>Activity Level</Form.Label>
              <Form.Select name="activity" value={form.activity} onChange={handleChange}>
                <option value="sedentary">Sedentary (little or no exercise)</option>
                <option value="light">Light (1–3 days/week)</option>
                <option value="moderate">Moderate (3–5 days/week)</option>
                <option value="active">Active (6–7 days/week)</option>
                <option value="very_active">Very Active (2x/day)</option>
              </Form.Select>
            </Form.Group>
          </Col>

          <Col md={4}>
            <Form.Group className="mb-3">
              <Form.Label>Goal</Form.Label>
              <Form.Select name="goal" value={form.goal} onChange={handleChange}>
                <option value="maintain">Maintain Weight</option>
                <option value="lose">Lose Weight</option>
                <option value="gain">Gain Weight</option>
              </Form.Select>
            </Form.Group>
          </Col>
        </Row>

        <Button variant="primary" onClick={calculate}>
          Get Diet Plan
        </Button>
      </Form>

      {result && (
        <Card className="mt-4">
          <Card.Body>
            <Card.Title>Your Daily Diet Plan</Card.Title>
            <p><strong>BMR:</strong> {result.bmr} kcal/day</p>
            <p><strong>Target Calories:</strong> {result.calories} kcal/day</p>
            <p><strong>Macronutrients:</strong></p>
            <ul>
              <li><strong>Protein:</strong> {result.protein} g</li>
              <li><strong>Fats:</strong> {result.fats} g</li>
              <li><strong>Carbohydrates:</strong> {result.carbs} g</li>
            </ul>
          </Card.Body>
        </Card>
      )}
    </Container>
  );
};

export default Diet;
