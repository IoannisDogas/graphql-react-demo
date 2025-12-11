# Todo

1. Do you want me to also sketch out a Books DynamoDB table definition (with primary key + attributes) so you can see how to set it up in AWS?
2. Do you want me to also show you how to split the schema into multiple .graphql files (like Book.graphql, User.graphql, etc.) and merge them, which is common in bigger projects?
3. Do you want me to show you how this JSON "database" behaves if two users add books at the same time (a little race condition issue that can happen with file writes)?
4. Do you want me to suggest a slightly safer version of saveBooks that does return something (like a confirmation or the saved data), so your resolvers can confirm it worked?
5. Would you like me to also show you the multiple delete case (e.g. deleting 2+ books with splice(index, 2)), where destructuring isn’t enough and you’d keep the whole returned array?

# Setup process

mkdir graphql-react-demo
cd graphql-react-demo
mkdir backend frontend

## create frontend

cd graphql-react-demo
npx create-react-app frontend
cd frontend
npm install @apollo/client graphql

## create backend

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

## structure frontend src

- [components/](.\src\components)
  - [AddBookForm.jsx](.\src\components\AddBookForm.jsx)
  - [Books.jsx](.\src\components\Books.jsx)
  - [DeletionConfirmation.jsx](.\src\components\DeletionConfirmation.jsx)
- [App.css](.\src\App.css)
- [App.js](.\src\App.js)
- [App.test.js](.\src\App.test.js)
- [index.css](.\src\index.css)
- [index.js](.\src\index.js)
- [logo.svg](.\src\logo.svg)
- [reportWebVitals.js](.\src\reportWebVitals.js)
- [setupTests.js](.\src\setupTests.js)

## structure backend

- [books.json](.\backend\books.json)
- [package-lock.json](.\backend\package-lock.json)
- [package.json](.\backend\package.json)
- [resolvers.js](.\backend\resolvers.js)
- [schema.graphql](.\backend\schema.graphql)
- [server.js](.\backend\server.js)
