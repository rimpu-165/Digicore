import Header from '../components/Header';
import SignInForm from '../components/SignInForm';
import Footer from '../components/Footer';

export default function SignInPage() {
  return (
    <main className="min-h-screen bg-black">
      <Header />
      <SignInForm />
      <Footer />
    </main>
  );
}

