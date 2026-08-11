import { useState } from "react";

const initialOrder = {
  productId: "",
  productName: "",
  quantity: 1,
  latitude: "",
  longitude: "",
  mapsLink: "",
  locationNotes: "",
  deliveryOption: "asap", // "asap" | "scheduled"
  date: "",
  time: "",
  name: "",
  phone: "",
  email: "",
  paymentMethod: "M-PESA",
  mpesaConfirmation: "",
};

export const STEPS = [
  { id: "select", label: "Select Water" },
  { id: "delivery", label: "Delivery" },
  { id: "schedule", label: "Schedule" },
  { id: "details", label: "Details" },
  { id: "payment", label: "Payment" },
  { id: "confirm", label: "Confirm" },
];

export function useOrderForm() {
  const [stepIndex, setStepIndex] = useState(0);
  const [order, setOrder] = useState(initialOrder);
  const [error, setError] = useState("");

  const update = (fields) => {
    setOrder((prev) => ({ ...prev, ...fields }));
    setError("");
  };

  const validateStep = () => {
    const step = STEPS[stepIndex].id;
    if (step === "select" && !order.productId) {
      return "Choose a bottle size to continue.";
    }
    if (
      step === "delivery" &&
      !order.mapsLink &&
      !order.locationNotes.trim()
    ) {
      return "Share your location, or add a note, to continue.";
    }
    if (
      step === "schedule" &&
      order.deliveryOption === "scheduled" &&
      !order.date
    ) {
      return "Pick a preferred delivery date, or switch to ASAP.";
    }
    if (step === "details" && (!order.name.trim() || !order.phone.trim())) {
      return "Add your name and phone number to continue.";
    }
    if (step === "payment" && !order.mpesaConfirmation.trim()) {
      return "Paste your M-Pesa confirmation message to continue.";
    }
    return "";
  };

  const goNext = () => {
    const validationError = validateStep();
    if (validationError) {
      setError(validationError);
      return false;
    }
    setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
    return true;
  };

  const goBack = () => {
    setError("");
    setStepIndex((i) => Math.max(i - 1, 0));
  };

  const goToStep = (index) => {
    if (index <= stepIndex) {
      setError("");
      setStepIndex(index);
    }
  };

  return { stepIndex, order, update, error, goNext, goBack, goToStep, STEPS };
}
