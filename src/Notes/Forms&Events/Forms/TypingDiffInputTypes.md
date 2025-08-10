```typescript
import { useState } from 'react';

type FormData = {
  username: string;
  isSubscribed: boolean;
  role: string;
};

const Form = () => {
  const [formData, setFormData] = useState<FormData>({
    username: '',
    isSubscribed: false,
    role: 'user',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;

    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Username:
        <input
          type="text"
          name="username"
          value={formData.username}
          onChange={handleChange}
        />
      </label>
      <label>
        Subscribe:
        <input
          type="checkbox"
          name="isSubscribed"
          checked={formData.isSubscribed}
          onChange={handleChange}
        />
      </label>
      <label>
        Role:
        <select name="role" value={formData.role} onChange={handleChange}>
          <option value="user">User</option>
          <option value="admin">Admin</option>
        </select>
      </label>
      <button type="submit">Submit</button>
    </form>
  );
};

export default Form;


/*
How It Works:

FormData includes username (string), isSubscribed (boolean), and role (string).

handleChange uses a union type React.ChangeEvent<HTMLInputElement | HTMLSelectElement> to handle both input and select elements.

For checkboxes, e.target.checked is accessed by casting e.target to HTMLInputElement.

The type property distinguishes between input types (checkbox vs. others) to handle checked or value appropriately.
*/