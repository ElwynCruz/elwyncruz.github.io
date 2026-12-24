As a software consultant, I've seen my fair share of React codebases. And unfortunately, a lot of them have not been pretty.

If you've worked on a React project, you probably are familiar with `useEffect`. It lets you run a function once your component mounts, or whenever any of it's dependencies change.

This seems like it'd be a great use for anytime we need to make network calls! We can make the network request when we need it, and then store that with `useState`!

```tsx
// UserList.tsx

const UserList = () => {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => {
        setData(data);
      });
  }, []);

  return (
    ...
  )
```

Ah! But we have to show something while it's loading, so we'll need a loading state. And what if it fails? We need an error state too!

```tsx
// UserList.tsx

const UserList = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('/api/users')
      .then(res => res.json())
      .then(data => {
        setData(data);
      }).catch(err => {
        setError(err);
      }).finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    ...
  )
}
```

Great, that works! Now we'll just need to repeat this for every single API call we make. And then we can finally get to adding the real stuff our component needs.

## The useEffect + useState Nightmare
You could see how handling all of this manually can get to be pretty cumbersome. But this is just the tip of the iceberg.

**What if we have another request that needs to get made?** We'll need a second `useEffect`, another set of states.

**What if we navigate away and then back?** We have to show the loading state again and wait for the request again.

**What if we have a network request that only should fire under certain conditions?** We'd need to add an early return to our `useEffect`

**What if we need that data in some child components?** We can pass it via props, sure, but **what if they need to update that data**? We'll also need to pass the setter function.

This can quickly spiral out of control as your pages become a jumbled mess of intertwined logic held together with just hopes and dreams.

## Enter (TanStack) React Query

Let's look at how we would handle a similar example with React Query.

```tsx
// useGetUsers.ts

export const useGetUser = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ['users'],
    queryFn: () => fetch('/api/users').then(res => res.json())
  });

  return { data, isLoading, error };
}
```

```tsx
// UserList.tsx

const UserList = () => {
  const { data, isLoading, error } = useGetUser();

  return (
    ...
  )
}
```


That's it. That's the whole thing. Loading state? Handled. Error state? Handled. Caching? Automatic. Stale data? Automatically refetches.

You'll also notice that the useQuery hook can (and should) live in it's own separate file, that way we can have a clear separation of concerns. Our page just gets told what state it's in, and can render appropriately. If we need that data elsewhere, we just import that hook and use it. If the cache doesn't have it we refetch, but if it does, we just use that.

And this is really only the start of the benefits React Query gives you. If this isn't enough to get you started with it, please [read more about it](https://tanstack.com/query/latest).

So please I'm begging you to stop using `useEffect` for network requests. Managing request data in `useState` yourself is too much for anything that's more than a simple app. React Query won't just save you time, it'll save your sanity. You'll thank yourself in the future.
