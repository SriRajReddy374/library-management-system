const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

// Load env vars
dotenv.config({ path: './.env' });

// Load models
const User = require('./models/User');
const Book = require('./models/Book');
const Transaction = require('./models/Transaction');

// Connect to DB - FIXED: Removed deprecated options
mongoose.connect(process.env.MONGODB_URI);

// Sample data
const users = [
  {
    name: 'Admin User',
    email: 'admin@library.com',
    password: 'password123',
    role: 'admin',
    membershipId: 'LIB00000001',
    phone: '+1234567890',
    address: '123 Library St, Book City'
  },
  {
    name: 'John Librarian',
    email: 'librarian@library.com',
    password: 'password123',
    role: 'librarian',
    membershipId: 'LIB00000002',
    phone: '+1234567891',
    address: '456 Book Ave, Reading Town'
  },
  {
    name: 'Jane Reader',
    email: 'user@library.com',
    password: 'password123',
    role: 'user',
    membershipId: 'LIB00000003',
    phone: '+1234567892',
    address: '789 Reader Rd, Novel City'
  }
];

const books = [
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    isbn: '9780743273565',
    publisher: 'Scribner',
    publishYear: 1925,
    category: 'Fiction',
    genre: ['Classic', 'Romance'],
    description: 'A story of decadence and excess, Gatsby explores themes of wealth, love, and the American Dream in the 1920s.',
    format: 'physical',
    language: 'English',
    pages: 180,
    totalCopies: 5,
    availableCopies: 5,
    location: { shelf: 'A-12', section: 'Fiction', floor: '2' },
    tags: ['Classic', '1920s', 'American Literature']
  },
  {
    title: '1984',
    author: 'George Orwell',
    isbn: '9780451524935',
    publisher: 'Signet Classic',
    publishYear: 1949,
    category: 'Fiction',
    genre: ['Dystopian', 'Science Fiction'],
    description: 'A dystopian social science fiction novel that explores the consequences of totalitarianism and mass surveillance.',
    format: 'physical',
    language: 'English',
    pages: 328,
    totalCopies: 4,
    availableCopies: 4,
    location: { shelf: 'B-05', section: 'Science Fiction', floor: '2' },
    tags: ['Dystopia', 'Surveillance', 'Political']
  },
  {
    title: 'To Kill a Mockingbird',
    author: 'Harper Lee',
    isbn: '9780061120084',
    publisher: 'Harper Perennial',
    publishYear: 1960,
    category: 'Fiction',
    genre: ['Classic', 'Coming-of-age'],
    description: 'The unforgettable novel of a childhood in a sleepy Southern town and the crisis that rocked it.',
    format: 'ebook',
    language: 'English',
    pages: 324,
    totalCopies: 10,
    availableCopies: 10,
    digitalLink: 'https://example.com/mockingbird',
    tags: ['Classic', 'Justice', 'Southern Gothic']
  },
  {
    title: 'Pride and Prejudice',
    author: 'Jane Austen',
    isbn: '9780141439518',
    publisher: 'Penguin Classics',
    publishYear: 1813,
    category: 'Fiction',
    genre: ['Romance', 'Classic'],
    description: 'A romantic novel of manners that satirizes the British landed gentry at the end of the 18th century.',
    format: 'physical',
    language: 'English',
    pages: 432,
    totalCopies: 3,
    availableCopies: 3,
    location: { shelf: 'C-18', section: 'Romance', floor: '2' },
    tags: ['Romance', 'British Literature', 'Regency Era']
  },
  {
    title: 'The Catcher in the Rye',
    author: 'J.D. Salinger',
    isbn: '9780316769174',
    publisher: 'Little, Brown and Company',
    publishYear: 1951,
    category: 'Fiction',
    genre: ['Classic', 'Coming-of-age'],
    description: 'A story about teenage rebellion and alienation that has become an icon of American literature.',
    format: 'audiobook',
    language: 'English',
    pages: 277,
    totalCopies: 8,
    availableCopies: 8,
    digitalLink: 'https://example.com/catcher',
    tags: ['Teen', 'Rebellion', 'Classic']
  },
  {
    title: 'Harry Potter and the Sorcerers Stone',
    author: 'J.K. Rowling',
    isbn: '9780590353427',
    publisher: 'Scholastic',
    publishYear: 1997,
    category: 'Fiction',
    genre: ['Fantasy', 'Young Adult'],
    description: 'The first novel in the Harry Potter series, following a young wizard learning about his magical heritage.',
    format: 'physical',
    language: 'English',
    pages: 309,
    totalCopies: 6,
    availableCopies: 6,
    location: { shelf: 'D-22', section: 'Fantasy', floor: '1' },
    tags: ['Magic', 'Adventure', 'Young Adult']
  },
  {
    title: 'The Hobbit',
    author: 'J.R.R. Tolkien',
    isbn: '9780547928227',
    publisher: 'Houghton Mifflin Harcourt',
    publishYear: 1937,
    category: 'Fiction',
    genre: ['Fantasy', 'Adventure'],
    description: 'A fantasy novel about the quest of home-loving Bilbo Baggins to win a share of treasure guarded by a dragon.',
    format: 'ebook',
    language: 'English',
    pages: 310,
    totalCopies: 12,
    availableCopies: 12,
    digitalLink: 'https://example.com/hobbit',
    tags: ['Fantasy', 'Adventure', 'Middle-earth']
  },
  {
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    isbn: '9780062316110',
    publisher: 'Harper',
    publishYear: 2015,
    category: 'Non-Fiction',
    genre: ['History', 'Anthropology'],
    description: 'An exploration of how Homo sapiens came to dominate the world, examining human history and evolution.',
    format: 'physical',
    language: 'English',
    pages: 443,
    totalCopies: 4,
    availableCopies: 4,
    location: { shelf: 'E-10', section: 'History', floor: '3' },
    tags: ['History', 'Evolution', 'Anthropology']
  },
  {
    title: 'Educated',
    author: 'Tara Westover',
    isbn: '9780399590504',
    publisher: 'Random House',
    publishYear: 2018,
    category: 'Biography',
    genre: ['Memoir', 'Biography'],
    description: 'A memoir about a young woman who grows up in a strict and abusive household but eventually escapes to learn about the world through education.',
    format: 'audiobook',
    language: 'English',
    pages: 334,
    totalCopies: 7,
    availableCopies: 7,
    digitalLink: 'https://example.com/educated',
    tags: ['Memoir', 'Education', 'Inspiration']
  },
  {
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    isbn: '9780262033848',
    publisher: 'MIT Press',
    publishYear: 2009,
    category: 'Technology',
    genre: ['Computer Science', 'Reference'],
    description: 'A comprehensive textbook covering a broad range of algorithms in depth, yet making their design and analysis accessible.',
    format: 'physical',
    language: 'English',
    pages: 1312,
    totalCopies: 3,
    availableCopies: 3,
    location: { shelf: 'F-05', section: 'Technology', floor: '3' },
    tags: ['Computer Science', 'Algorithms', 'Programming']
  }
];

const importData = async () => {
  try {
    console.log('Connecting to MongoDB...');
    
    // Wait for connection
    await new Promise((resolve) => {
      mongoose.connection.once('open', resolve);
    });
    
    console.log('✅ Connected to MongoDB!');

    // Drop collections completely to avoid index issues
    console.log('Clearing existing data...');
    
    try {
      await mongoose.connection.db.collection('users').drop();
      console.log('Users collection dropped');
    } catch (err) {
      console.log('Users collection does not exist yet');
    }

    try {
      await mongoose.connection.db.collection('books').drop();
      console.log('Books collection dropped');
    } catch (err) {
      console.log('Books collection does not exist yet');
    }

    try {
      await mongoose.connection.db.collection('transactions').drop();
      console.log('Transactions collection dropped');
    } catch (err) {
      console.log('Transactions collection does not exist yet');
    }

    console.log('✅ Existing data cleared!');

    // Hash passwords and create users
    console.log('Creating users...');
    const hashedUsers = await Promise.all(
      users.map(async (user) => {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(user.password, salt);
        return { ...user, password: hashedPassword };
      })
    );

    const createdUsers = await User.insertMany(hashedUsers);
    console.log(`✅ ${createdUsers.length} users created!`);

    // Add addedBy to books (use admin user)
    console.log('Creating books...');
    const adminUser = createdUsers.find(u => u.role === 'admin');
    const booksWithUser = books.map(book => ({
      ...book,
      addedBy: adminUser._id
    }));

    const createdBooks = await Book.insertMany(booksWithUser);
    console.log(`✅ ${createdBooks.length} books created!`);

    // Create some sample transactions
    console.log('Creating sample transactions...');
    const userReader = createdUsers.find(u => u.role === 'user');
    const book1 = createdBooks[0];

    // Borrow transaction
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);

    await Transaction.create({
      user: userReader._id,
      book: book1._id,
      transactionType: 'borrow',
      dueDate,
      status: 'active',
      processedBy: adminUser._id
    });

    // Update book availability
    book1.availableCopies -= 1;
    book1.status = 'checked-out';
    await book1.save();

    // Update user borrowed books
    userReader.borrowedBooks.push({
      book: book1._id,
      borrowDate: new Date(),
      dueDate,
      status: 'borrowed'
    });
    await userReader.save();

    console.log('✅ Sample transactions created!');
    console.log('\n🎉 Data import successful!\n');
    
    console.log('=== LOGIN CREDENTIALS ===');
    console.log('Admin:     admin@library.com / password123');
    console.log('Librarian: librarian@library.com / password123');
    console.log('User:      user@library.com / password123');
    console.log('\n🚀 Now run: npm start\n');
    
    process.exit(0);
  } catch (error) {
    console.error(`❌ Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
