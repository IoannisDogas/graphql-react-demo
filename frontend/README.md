# Description

A list of Books, where Books can be added,deleted and updated utilising, React, Apollo, graphQL and Typescript

## Setup process

mkdir graphql-react-demo
cd graphql-react-demo
mkdir backend frontend

### create frontend

cd graphql-react-demo
npx create-react-app frontend
cd frontend
npm install @apollo/client graphql
npm install -D @types/react @types/react-dom
npx tsc --init to create tscofig.json

### create backend

cd backend
npm init -y
npm install express apollo-server-express graphql
add server.js file with graphql backend code
in package.json:

```
"type": "module",
  "scripts": {
    "start": "node server.js"
  },

```

### structure frontend src

- [components/](.\src\components)
  - [AddBookForm.tsx](.\src\components\AddBookForm.tsx)
  - [Books.tsx](.\src\components\Books.tsx)
  - [DeletionConfirmation.tsx](.\src\components\DeletionConfirmation.tsx)
  - [UpdateBookForm.tsx](.\src\components\UpdateBookForm.tsx)
- [App.css](.\src\App.css)
- [App.js](.\src\App.js)
- [App.test.js](.\src\App.test.js)
- [index.css](.\src\index.css)
- [index.js](.\src\index.js)
- [logo.svg](.\src\logo.svg)
- [reportWebVitals.js](.\src\reportWebVitals.js)
- [setupTests.js](.\src\setupTests.js)

### structure backend

- [books.json](.\backend\books.json)
- [package-lock.json](.\backend\package-lock.json)
- [package.json](.\backend\package.json)
- [resolvers.js](.\backend\resolvers.js)
- [schema.graphql](.\backend\schema.graphql)
- [server.js](.\backend\server.js)
