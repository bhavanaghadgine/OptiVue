import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useApp } from '@/context/AppContext';
import ProductCard from '@/components/features/ProductCard';
export default function Wishlist(){const {products,wishlist}=useApp();const selected=products.filter(p=>wishlist.includes(p.id));return <div className="container-wide py-14 min-h-[60vh]"><p className="eyebrow mb-4">SAVED FOR A SECOND LOOK</p><h1 className="section-title">Your favorites.</h1>{selected.length?<div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-10">{selected.map(p=><ProductCard product={p} key={p.id}/>)}</div>:<div className="py-20 text-center"><Heart size={38} className="mx-auto text-subtle"/><h2 className="font-editorial text-2xl mt-5">A little inspiration to keep.</h2><p className="text-subtle mt-3">Tap the heart on a frame to save it here.</p><Link className="btn-primary mt-6" to="/catalogue">Find your favorites</Link></div>}</div>;}
