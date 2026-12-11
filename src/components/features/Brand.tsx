import { Link } from 'react-router-dom';
import { cn } from '@/lib/utils';
interface BrandProps { light?:boolean; compact?:boolean }
export default function Brand({light,compact}:BrandProps){return <Link to="/" aria-label="OptiVue home — text identifier pending approved logo" className={cn('inline-flex items-baseline gap-0 font-sans text-[29px] tracking-[-.075em] font-bold',light?'text-paper':'text-primary',compact&&'text-2xl')}>Opti<span className={light?'text-gold':'text-foreground'}>Vue</span><span className="text-gold text-[26px] leading-none">.</span></Link>;}
