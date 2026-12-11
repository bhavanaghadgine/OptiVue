import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
export default function NotFound(){return <div className="container-wide text-center py-24"><p className="eyebrow mb-5">404 · A DIFFERENT PERSPECTIVE</p><h1 className="section-title">This view isn’t here.</h1><p className="text-subtle mt-4">The page may have moved, or the address is incorrect.</p><Link className="btn-primary mt-7" to="/"><ArrowLeft size={17}/> Back to OptiVue</Link></div>;}
