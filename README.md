# Retriva Frontend - MongoDB Setup

Create a `.env.local` file with:

```
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>/<db>?retryWrites=true&w=majority
MONGODB_DB=retriva
```

Then run:

```
pnpm install
pnpm dev
```


