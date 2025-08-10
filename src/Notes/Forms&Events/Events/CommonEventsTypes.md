```typescript

//Input, Select, Textarea: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>

const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  console.log(e.target.value); // string
};

//Form Submission: React.FormEvent<HTMLFormElement>

const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
  e.preventDefault();
};

//Mouse Events: React.MouseEvent<HTMLButtonElement>

const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
  console.log(e.clientX); // Mouse coordinates
};

//React.KeyboardEvent<HTMLInputElement>

const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
  if (e.key === 'Enter') console.log('Enter pressed');
};

