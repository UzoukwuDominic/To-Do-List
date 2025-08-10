```typescript
const [state, setState] = useState(false);
// `state` is inferred to be a boolean
// `setState` only takes booleans

//However, many hooks are initialized with null-ish default values, and you may wonder how to provide types. Explicitly declare the type, and use a union type:

const [user, setUser] = useState<User | null>(null);
// later...

setUser(newUser);

//You can also use type assertions if a state is initialized soon after setup and always has a value after:
const [user, setUser] = useState<User>({} as User);

// later...
setUser(newUser);
