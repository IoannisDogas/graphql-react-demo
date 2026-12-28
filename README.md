# Books List App

A book management application built with **React, TypeScript, GraphQL and Vite**. It allows users to view, add, update and delete books using a GraphQL API.

## Functionality

- **View books:** Fetches and displays the list of books from the backend using GraphQL and the native Fetch API.
- **Add books:** Allows users to add new books by entering a title and author. New books are saved to the backend and displayed in the list.
- **Edit books:** Allows users to update the title and author of an existing book. Changes are saved to the backend.
- **Delete books:** Allows users to delete a book after confirming the action.
- **Manage actions:** Only one book can be edited or deleted at a time. When an update or delete form is opened, the other action buttons are disabled. Selecting a different action closes the previously opened form.
- **Handle loading and errors:** Displays loading messages while data is being fetched or changes are being saved, and shows error messages if something goes wrong.
