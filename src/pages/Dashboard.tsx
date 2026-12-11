import { useParams,Link } from 'react-router-dom';
import { useApp } from '@/context/AppContext';
import { ROLE_MENUS } from '@/constants/roles';
import { slug } from '@/lib/utils';
import DashboardOverview from '@/components/features/DashboardOverview';
import RecordManager from '@/components/features/RecordManager';
import ProfileForm from '@/components/features/ProfileForm';
import PrescriptionManager from '@/components/features/PrescriptionManager';
import ProductManager from '@/components/features/ProductManager';
import OrderManager from '@/components/features/OrderManager';
import AppointmentManager from '@/components/features/AppointmentManager';
import Reports from '@/components/features/Reports';
import Settings from '@/components/features/Settings';
import ProductCard from '@/components/features/ProductCard';
import Wishlist from '@/pages/Wishlist';
import NotFound from '@/pages/NotFound';
export default function Dashboard(){const {section}=useParams();const {user,products,recent}=useApp();if(!user)return null;const role=user.role;const title=ROLE_MENUS[role].find(n=>slug(n)===section);if(!section||section==='dashboard-overview')return <DashboardOverview role={role}/>;if(!title)return <NotFound/>;if(section==='wishlist')return <Wishlist/>;if(section==='recently-viewed')return <section><h2 className="text-2xl font-semibold mb-7">A second look.</h2>{recent.length?<div className="grid grid-cols-2 xl:grid-cols-4 gap-5">{recent.map(id=>products.find(p=>p.id===id)).filter(Boolean).map(p=><ProductCard key={p!.id} product={p!}/>)}</div>:<div className="panel">Your recently viewed styles appear here. <Link className="text-primary underline" to="/catalogue">Explore the collection</Link></div>}</section>;if(['my-profile','profile-and-settings'].includes(section))return <ProfileForm/>;if(['settings','store-settings','platform-settings'].includes(section))return <Settings/>;if(['my-prescriptions','prescription-verification','prescription-management'].includes(section)&&(role==='customer'||role==='optometrist'))return <PrescriptionManager/>;if(['my-orders','order-tracking','orders-management','order-management','assigned-orders','assigned-deliveries','delivery-status-updates','lens-processing-status'].includes(section))return <OrderManager/>;if(['appointment-history','eye-test-appointments','customer-appointments'].includes(section))return <AppointmentManager/>;if(['product-management','product-catalogue','inventory-management','inventory-lookup','low-stock-alerts','barcode-and-sku-management'].includes(section))return <ProductManager title={title} readOnly={role==='staff'} lowStock={section==='low-stock-alerts'}/>;if(['sales-reports','reports-and-analytics'].includes(section))return <Reports/>;if(section==='permission-based-prescription-access')return <div className="panel"><h2 className="text-xl font-semibold">Prescription access is restricted.</h2><p className="text-sm text-subtle mt-4">Staff permissions must be granted and enforced by a backend. No prescription or health data is exposed in this staff demo.</p></div>;return <RecordManager role={role} section={section} title={title}/>;}
