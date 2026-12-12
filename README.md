
# Library Management System

A library management database built with Prisma ORM and PostgreSQL.

## Technologies Used

- Node.js
- TypeScript
- Prisma ORM
- PostgreSQL
- Neon Database

## Database Models

### User
Stores library users and their roles.

Roles:
- PATRON
- LIBRARIAN

### Genre
Stores book categories.

### Book
Stores book information and connects each book to a genre using `genreId`.

## Schema Decisions

The database uses separate Genre and Book models instead of storing the genre name directly inside every book.

This design creates a one-to-many relationship: one genre can contain many books, while each book belongs to one genre.

The `genreId` field in the Book model acts as a foreign key that references the `id` field in the Genre model.

This approach avoids repeating genre names, makes it easier to update genre information, and helps maintain data consistency.

## Database Seeding

The seed file creates four genres and twenty books distributed across those genres.

## Running the Project

Install dependencies:

```bash
npm install
```

Validate the Prisma schema:

```bash
npx prisma validate
```

Run the database migration:

```bash
npx prisma migrate dev --name init
```

Generate Prisma Client:

```bash
npx prisma generate
```

Seed the database:

```bash
npx prisma db seed
```


## Screenshots

Application screenshots:

- Homepage and book catalogue
- User registration and login
- Book details and reading list
- Borrowing requests
- Study-space booking

## Project Links

- GitHub Repository: https://github.com/Amoslove/library-management-system
- Live Frontend: Add your Netlify URL here.
- Live Backend: Pending deployment.

## Author

Loveline Amos  
GitHub: Amoslove
