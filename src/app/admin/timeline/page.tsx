import { redirect } from 'next/navigation';

// This module no longer drives anything on the public site; send people to the overview.
export default function Page() {
  redirect('/admin');
}
