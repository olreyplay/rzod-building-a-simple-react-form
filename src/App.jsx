import { useState } from "react";
import { z } from "zod";

/* Zod schema */
const formSchema = z.object({
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
});

export default function App() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
  });

  const [errors, setErrors] = useState({});

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    const result = formSchema.safeParse(formData);

    if (!result.success) {
      const fieldErrors = result.error.flatten().fieldErrors;
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    console.log("Valid data:", result.data);
  }

  return (
    <form onSubmit={handleSubmit}>
      <div>
        <label>
          Name:
          <input name="name" value={formData.name} onChange={handleChange} />
        </label>
        {errors.name && <p>{errors.name[0]}</p>}
      </div>

      <div>
        <label>
          Email:
          <input name="email" value={formData.email} onChange={handleChange} />
        </label>
        {errors.email && <p>{errors.email[0]}</p>}
      </div>

      <button type="submit">Submit</button>
    </form>
  );
}
