import { useEffect } from 'react';
import Head from 'next/head';
import Board from '../components/Board';
import { useRouter } from 'next/router';

export default function Home() {
  const router = useRouter();
  
  useEffect(() => {
    // Check if there's a newNote parameter in the URL
    if (router.query.newNote) {
      // Get the text from the URL parameter
      const noteText = router.query.newNote;
      
      // Access the Board component's addNote function
      // This requires setting up a ref or using a global state management solution
      // For simplicity, we'll use a custom event
      const event = new CustomEvent('addNoteWithContent', { 
        detail: { content: noteText } 
      });
      window.dispatchEvent(event);
      
      // Clear the URL parameter to avoid adding the same note multiple times on refresh
      router.replace('/', undefined, { shallow: true });
    }
  }, [router.query, router]);

  return (
    <div>
      <Head>
        <title>Brainstorm App</title>
        <meta name="description" content="A virtual whiteboard for brainstorming ideas" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main>
        <Board />
      </main>
    </div>
  );
} 