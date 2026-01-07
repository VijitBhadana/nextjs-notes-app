# My Notes - Full-Stack Note-Taking Application

A beautiful and functional note-taking application built with Next.js and Mongo db.

## Features

- **Create Notes**: Add new notes with a title and content
- **View Notes**: See all your notes in an organized grid layout
- **Edit Notes**: Update existing notes easily
- **Delete Notes**: Remove notes with confirmation dialog
- **Real-time Timestamps**: Automatic creation and update timestamps
- **Responsive Design**: Works perfectly on desktop and mobile devices
- **Modern UI**: Clean interface using Tailwind CSS and shadcn/ui components

## Tech Stack

### Frontend
- **Next.js 13+** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **shadcn/ui** - Beautiful UI components
- **Lucide React** - Icon library
- **date-fns** - Date formatting

### Backend
- **Next.js API Routes** - Serverless backend functions
- **Mongo db** - Database with Row Level Security
- **RESTful API** - CRUD operations for notes

## Database Schema

Note {
  _id: ObjectId            // Auto-generated unique identifier by MongoDB
  title: String            // Title of the note (required)
  content: String          // Main content/body of the note (required)
  createdAt: Date          // Timestamp when the note is created (auto-generated)
  updatedAt: Date          // Timestamp when the note is last updated (auto-generated)
}


## API Routes

- `GET /api/notes` - Fetch all notes
- `POST /api/notes` - Create a new note
- `PUT /api/notes/[id]` - Update an existing note
- `DELETE /api/notes/[id]` - Delete a note



## Getting Started

The application is ready to use! Simply access it through your browser.

## How to Use

1. **Create a Note**: Click the "New Note" button in the top right
2. **Fill in Details**: Enter a title and content for your note
3. **Save**: Click "Create Note" to save
4. **Edit a Note**: Hover over a note card and click the edit icon
5. **Delete a Note**: Hover over a note card and click the delete icon, then confirm

## Features Highlights

- **Elegant UI**: Clean design with smooth animations and hover effects
- **Toast Notifications**: User feedback for all actions
- **Confirmation Dialogs**: Prevents accidental deletions
- **Empty State**: Helpful guidance when no notes exist
- **Loading States**: Smooth loading indicators
- **Responsive Grid**: Adapts to different screen sizes

## Security

- Row Level Security (RLS) enabled on database
- Public access policies for demo purposes
- In production, you would add user authentication and restrict policies

## Development Notes

This application uses:
- Next.js App Router for modern React development
- Server Components for initial page load
- Client Components for interactive features
- TypeScript for type safety
- Mongo db
