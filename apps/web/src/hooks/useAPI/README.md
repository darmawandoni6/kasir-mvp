# `useAPI` Hook

## Description

The `useAPI` hook is a versatile React custom hook designed to handle asynchronous API calls. It manages the state of data, loading, and error messages, providing a consistent interface for interacting with APIs within functional components.

## Usage

To use the `useAPI` hook, import it into your component and provide the necessary configuration.

```typescript
import useAPI from './hooks/useAPI';

const MyComponent = () => {
  const [state, actions] = useAPI({
    asyncFn: myAsyncFunction,
    defaultState: initialData,
    showError: true,
    loadingPage: false,
  });

  const { data, isLoading, error } = state;
  const { fetchData, toastMessage } = actions;

  return (
    <div>
      {isLoading ? (
        <p>Loading...</p>
      ) : error ? (
        <p>Error: {error}</p>
      ) : (
        <p>Data: {data.message}</p>
      )}
      <button onClick={() => fetchData()}>Fetch Data</button>
    </div>
  );
};
```

## Configuration

The `useAPI` hook accepts a configuration object with the following properties:

- **asyncFn**: The asynchronous function to be called.
- **defaultState** (optional): The initial state of the data. Defaults to an empty object.
- **showError** (optional): A boolean indicating whether to show error messages using the `toast.error` method from `sonner`. Defaults to `false`.
- **loadingPage** (optional): A boolean indicating whether the component should display a loading state initially. Defaults to `false`.

## Returns

The hook returns an array containing two elements:

1. **State**: An object with the following properties:
   - **data**: The data returned from the asynchronous function.
   - **isLoading**: A boolean indicating whether the data is currently being loaded.
   - **error**: An error message if the asynchronous function fails.

2. **Actions**: An object containing methods to interact with the hook:
   - **fetchData**: A method to trigger the asynchronous function and update the state accordingly.
   - **toastMessage**: A method to display a toast message of type `success` or `error`.

## Examples

### Basic Usage

```typescript
const MyComponent = () => {
  const [state, actions] = useAPI({
    asyncFn: fetchUserData,
    defaultState: { name: '', age: 0 },
    showError: true,
  });

  const { data, isLoading } = state;
  const { fetchData } = actions;

  return (
    <div>
      {isLoading ? (
        <p>Loading user data...</p>
      ) : (
        <p>Name: {data.name}, Age: {data.age}</p>
      )}
      <button onClick={() => fetchData()}>Load User Data</button>
    </div>
  );
};
```

### Handling Errors

```typescript
const MyComponent = () => {
  const [state, actions] = useAPI({
    asyncFn: fetchUserData,
    defaultState: { name: '', age: 0 },
    showError: true,
  });

  const { data, error } = state;
  const { fetchData } = actions;

  return (
    <div>
      {error ? (
        <p>Error loading user data: {error}</p>
      ) : (
        <p>Name: {data.name}, Age: {data.age}</p>
      )}
      <button onClick={() => fetchData()}>Load User Data</button>
    </div>
  );
};
```

## Notes

- The `useAPI` hook relies on the `sonner` library for displaying toast messages. Ensure that `sonner` is installed and configured in your project.
- The hook uses TypeScript generics to handle different types of data returned by the asynchronous function.
