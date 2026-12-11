import { Link } from 'react-router-dom';
import { ArrowLeft, Glasses, ShieldAlert } from 'lucide-react';
import { motion } from 'motion/react';
import Brand from '@/components/features/Brand';
import AuthForm from '@/components/features/AuthForm';
import { IMAGES } from '@/constants/products';

export default function Login() {
  return (
    <main id="main-content" className="min-h-screen bg-background lg:grid lg:grid-cols-2">
      <section className="flex flex-col px-5 py-6 sm:px-12 sm:py-10 lg:px-16">
        <header className="flex flex-wrap items-center justify-between gap-4">
          <Brand />
          <Link to="/" className="btn-secondary min-h-11 px-4 text-sm"><ArrowLeft size={16} aria-hidden="true" />Back to website</Link>
        </header>
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }} className="mx-auto w-full max-w-md py-10 sm:py-12 lg:my-auto">
          <span className="badge mb-5 text-primary"><Glasses size={16} className="mr-2" aria-hidden="true" />Your OptiVue account</span>
          <h1 className="font-editorial text-4xl leading-tight sm:text-5xl">Welcome back.</h1>
          <p className="mt-4 mb-6 text-base text-subtle">Sign in to find your favorites, manage your orders, and pick up where you left off.</p>
          <div className="mb-6 flex items-start gap-3 rounded-lg border bg-cream p-4" role="note">
            <ShieldAlert size={20} className="mt-0.5 shrink-0 text-primary" aria-hidden="true" />
            <p className="text-sm text-subtle"><span className="font-semibold text-foreground">Local demo only.</span> Use fictional account details. This preview does not verify passwords or provide secure authentication.</p>
          </div>
          <AuthForm mode="login" />
          <p className="mt-8 text-center text-sm text-subtle"><Link to="/privacy" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary">Privacy</Link><span className="mx-3" aria-hidden="true">·</span><Link to="/terms" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-primary">Terms of demo use</Link></p>
        </motion.div>
      </section>
      <aside className="relative hidden min-h-screen overflow-hidden bg-primary lg:block" aria-label="OptiVue eyewear editorial">
        <img src={IMAGES.tryon} alt="Editorial portrait featuring eyewear" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground via-foreground/40 to-foreground/10" />
        <div className="absolute inset-x-0 bottom-0 p-12 xl:p-16 text-paper">
          <span className="inline-block border-b border-gold pb-3 text-sm font-semibold tracking-[.16em]">A FRESH PERSPECTIVE</span>
          <h2 className="mt-6 font-editorial text-5xl leading-tight xl:text-6xl">A clearer view.<br /><span className="italic">A little more you.</span></h2>
          <p className="mt-6 max-w-sm text-base text-paper">Your style, your eye care, and your next favorite pair—all in one place.</p>
        </div>
      </aside>
    </main>
  );
}
