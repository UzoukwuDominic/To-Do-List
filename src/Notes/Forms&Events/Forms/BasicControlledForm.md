```typescript
import { useState } from 'react';

type FormData = {
  name: string;
  email: string;
};

const Form = () => {
  const [formData, setFormData] = useState<FormData>({ name: '', email: '' });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name:
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
        />
      </label>
      <label>
        Email:
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
        />
      </label>
      <button type="submit">Submit</button>
    </form>
  );
};

export default Form;




/*
How It Works:

FormData types the form state as an object with name and email as strings.

handleChange uses React.ChangeEvent<HTMLInputElement> to type the input event, accessing e.target.name and e.target.value safely.

handleSubmit uses React.FormEvent<HTMLFormElement> to type the form submission event, calling e.preventDefault() to prevent page refresh.

The computed property [name]: value updates the state dynamically based on the input’s name attribute.
*/