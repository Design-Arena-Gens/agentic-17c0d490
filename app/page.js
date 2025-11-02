import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import LoginForm from '../components/LoginForm';

export default function Page() {
  const auth = cookies().get('auth');
  if (auth) {
    redirect('/dashboard');
  }
  return (
    <div className="col" style={{ gap: 16 }}>
      <LoginForm />
    </div>
  );
}
