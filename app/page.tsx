import ContactForm from './components/ContactForm';
import './page.css';

export default function Home() {
  return (
    <main className="page-main">
      <div className="page-container">
        <ContactForm />
      </div>
    </main>
  );
}
