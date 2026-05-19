import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders complaint dashboard heading", () => {
  render(<App />);
  const headingElement = screen.getByText(/AI-Based Smart Complaint Management System/i);
  expect(headingElement).toBeInTheDocument();
});
