# NoteHub

A React + TypeScript app for personal notes: browse with pagination, search, create and delete. Data
comes from the [NoteHub API](https://notehub-public.goit.study/api/docs) via TanStack Query.

## Getting started

```bash
npm install
cp .env.example .env
npm run dev
```

## API token

Get a personal token in the [API docs](https://notehub-public.goit.study/api/docs) (`POST /auth`
with your email) and put it in `.env`:

```dotenv
VITE_NOTEHUB_TOKEN=your_token
```

For a Vercel deploy, add the same variable in Project Settings → Environment Variables.

## Project structure

```text
src/
├── components/
│   ├── App/            # state, notes query, layout
│   ├── NoteList/       # notes list, delete mutation
│   ├── NoteForm/       # create form (Formik + Yup), create mutation
│   ├── Modal/          # portal modal
│   ├── Pagination/     # react-paginate wrapper
│   ├── SearchBox/      # search input
│   ├── Loader/         # spinner
│   ├── ErrorMessage/   # request error
│   └── EmptyState/     # "No notes found"
├── services/
│   └── noteService.ts  # fetchNotes, createNote, deleteNote + API types
├── types/
│   └── note.ts         # Note, NoteTag, NewNote
└── main.tsx            # entry point, QueryClientProvider
```
