import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Create or find the four genres
  const fiction = await prisma.genre.upsert({
    where: { name: "Fiction" },
    update: {},
    create: { name: "Fiction" },
  });

  const science = await prisma.genre.upsert({
    where: { name: "Science" },
    update: {},
    create: { name: "Science" },
  });

  const history = await prisma.genre.upsert({
    where: { name: "History" },
    update: {},
    create: { name: "History" },
  });

  const technology = await prisma.genre.upsert({
    where: { name: "Technology" },
    update: {},
    create: { name: "Technology" },
  });

  // Add books to their respective genres
  const books = [
    {
      title: "Things Fall Apart",
      author: "Chinua Achebe",
      publishedAt: 1958,
      genreId: fiction.id,
    },
    {
      title: "Purple Hibiscus",
      author: "Chimamanda Ngozi Adichie",
      publishedAt: 2003,
      genreId: fiction.id,
    },
    {
      title: "Half of a Yellow Sun",
      author: "Chimamanda Ngozi Adichie",
      publishedAt: 2006,
      genreId: fiction.id,
    },
    {
      title: "The River Between",
      author: "Ngugi wa Thiong’o",
      publishedAt: 1965,
      genreId: fiction.id,
    },
    {
      title: "The Great Gatsby",
      author: "F. Scott Fitzgerald",
      publishedAt: 1925,
      genreId: fiction.id,
    },

    {
      title: "A Brief History of Time",
      author: "Stephen Hawking",
      publishedAt: 1988,
      genreId: science.id,
    },
    {
      title: "The Selfish Gene",
      author: "Richard Dawkins",
      publishedAt: 1976,
      genreId: science.id,
    },
    {
      title: "Cosmos",
      author: "Carl Sagan",
      publishedAt: 1980,
      genreId: science.id,
    },
    {
      title: "The Origin of Species",
      author: "Charles Darwin",
      publishedAt: 1859,
      genreId: science.id,
    },
    {
      title: "The Gene",
      author: "Siddhartha Mukherjee",
      publishedAt: 2016,
      genreId: science.id,
    },

    {
      title: "Things Hidden Since the Foundation of the World",
      author: "Rene Girard",
      publishedAt: 1978,
      genreId: history.id,
    },
    {
      title: "The Diary of a Young Girl",
      author: "Anne Frank",
      publishedAt: 1947,
      genreId: history.id,
    },
    {
      title: "The Wright Brothers",
      author: "David McCullough",
      publishedAt: 2015,
      genreId: history.id,
    },
    {
      title: "Long Walk to Freedom",
      author: "Nelson Mandela",
      publishedAt: 1994,
      genreId: history.id,
    },
    {
      title: "The Nigerian Story",
      author: "M. A. Akinyemi",
      publishedAt: 2010,
      genreId: history.id,
    },

    {
      title: "Clean Code",
      author: "Robert C. Martin",
      publishedAt: 2008,
      genreId: technology.id,
    },
    {
      title: "The Pragmatic Programmer",
      author: "Andrew Hunt and David Thomas",
      publishedAt: 1999,
      genreId: technology.id,
    },
    {
      title: "Introduction to Algorithms",
      author: "Thomas H. Cormen",
      publishedAt: 2009,
      genreId: technology.id,
    },
    {
      title: "Code",
      author: "Charles Petzold",
      publishedAt: 1999,
      genreId: technology.id,
    },
    {
      title: "The Innovators",
      author: "Walter Isaacson",
      publishedAt: 2014,
      genreId: technology.id,
    },
  ];

  for (const book of books) {
    await prisma.book.upsert({
      where: { title: book.title },
      update: {
        author: book.author,
        publishedAt: book.publishedAt,
        genreId: book.genreId,
      },
      create: {
        ...book,
        isbn: `SEED-${book.title.toUpperCase().replace(/[^A-Z0-9]/g, "-")}`,
        totalCopies: 5,
      },
    });
  }

  console.log("Database seeded successfully!");
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
