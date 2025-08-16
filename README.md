# Anonymous Message

A simple web application that allows users to send and receive anonymous messages without requiring registration or authentication.

## 🚀 Features

- **Anonymous Messaging**: Send messages without revealing your identity
- **Simple Interface**: Clean and intuitive user experience
- **Real-time Display**: View all messages in a streamlined format
- **Optional Names**: Users can optionally provide a name with their message
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## 🛠️ Tech Stack

- **Frontend**: SvelteKit + Svelte 5 + TypeScript
- **Styling**: Tailwind CSS 4.0 with plugins (Forms, Typography)
- **Database**: PostgreSQL with Prisma ORM
- **Build Tool**: Vite
- **Code Quality**: ESLint + Prettier
- **Deployment**: Adapter Auto (supports multiple platforms)

## 📋 Prerequisites

Before running this project, make sure you have:

- **Node.js** (v18 or higher)
- **npm** or **yarn**
- **PostgreSQL** database
- **Git**

## 🔧 Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd anonymous-message
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Configuration

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/anonymous_message"
```

Replace the connection string with your PostgreSQL credentials.

### 4. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Push schema to database (for development)
npx prisma db push

# Or run migrations (for production)
npx prisma migrate deploy
```

### 5. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

## 📁 Project Structure

```
anonymous-message/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── lib/
│   │   ├── assets/           # Static assets
│   │   ├── db/              # Database utilities
│   │   └── index.ts         # Library exports
│   ├── routes/
│   │   ├── +layout.svelte   # Root layout
│   │   ├── +page.svelte     # Homepage
│   │   └── +page.server.ts  # Server-side logic
│   ├── app.css              # Global styles
│   ├── app.d.ts             # TypeScript declarations
│   └── app.html             # HTML template
├── static/                   # Static files
├── .env                     # Environment variables
├── package.json             # Dependencies & scripts
├── svelte.config.js         # SvelteKit config
├── vite.config.ts           # Vite config
└── tsconfig.json            # TypeScript config
```

## 🗄️ Database Schema

The application uses a simple database schema with a single `Message` model:

```prisma
model Message {
  id        String   @id @default(cuid())
  name      String?  // Optional name field
  message   String   // Message content
  createdAt DateTime @default(now())
  updatedAt DateTime @default(now()) @updatedAt
}
```

## 🚀 Available Scripts

### Development

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
```

### Code Quality

```bash
npm run check        # Type checking with svelte-check
npm run check:watch  # Type checking in watch mode
npm run lint         # Run ESLint and Prettier checks
npm run format       # Format code with Prettier
```

### Database Operations

```bash
npx prisma generate     # Generate Prisma client
npx prisma db push      # Push schema changes to database
npx prisma migrate dev  # Create and apply new migration
npx prisma studio       # Open Prisma Studio (database GUI)
```

## 🎨 Code Style

This project follows consistent code styling:

- **Indentation**: Tabs
- **Quotes**: Single quotes
- **Line Width**: 100 characters
- **Trailing Commas**: None
- **File Naming**:
  - Routes: kebab-case (`+page.svelte`)
  - Components: PascalCase
  - Utilities: camelCase

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

### Environment Variables

Make sure to set the following environment variables in your production environment:

- `DATABASE_URL`: PostgreSQL connection string

### Platform Support

This project uses `@sveltejs/adapter-auto` which automatically detects and configures for:

- Vercel
- Netlify
- Cloudflare Pages
- And many other platforms

For specific platforms, you may need to install and configure the appropriate adapter.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Run tests and linting (`npm run lint`)
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## 🐛 Troubleshooting

### Common Issues

**Database Connection Error**

- Verify your `DATABASE_URL` in `.env`
- Ensure PostgreSQL is running
- Check database credentials and permissions

**Build Errors**

- Run `npm run check` to identify TypeScript issues
- Ensure all dependencies are installed (`npm install`)
- Clear `.svelte-kit` folder and rebuild

**Styling Issues**

- Run `npm run format` to fix formatting
- Check Tailwind CSS configuration in `vite.config.ts`

## 📞 Support

If you encounter any issues or have questions, please:

1. Check the troubleshooting section above
2. Search existing issues in the repository
3. Create a new issue with detailed information

---

Built with ❤️ using SvelteKit and modern web technologies.
