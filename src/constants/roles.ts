import type { Role } from '@/types';
export const ROLE_NAMES:Record<Role,string>={customer:'Customer',owner:'Shop Owner / Store Manager',optometrist:'Optometrist',staff:'Store Staff / Sales Executive',technician:'Lab / Fitting Technician',delivery:'Delivery Partner',admin:'Administrator'};
export const ROLE_MENUS:Record<Role,string[]>={
customer:['Dashboard Overview','My Profile','My Addresses','My Prescriptions','Face Shape and Size Profile','Style Preferences','Family Profiles','Wishlist','Recently Viewed','My Orders','Order Tracking','Appointment History','Settings','Support'],
owner:['Dashboard Overview','Store Profile','Multi-Store Management','Product Management','Category Management','Inventory Management','Stock Transfers','Low Stock Alerts','Barcode and SKU Management','Pricing and Discounts','Orders Management','Customer Management','Staff Management','Sales Reports','Returns and Warranty','Store Settings'],
optometrist:['Dashboard Overview','Patient Records','Prescription Management','Prescription Verification','Eye-Test Appointments','Consultation Records','Patient History','Follow-up Management','Profile and Settings'],
staff:['Dashboard Overview','Customer Management','Product Catalogue','Inventory Lookup','POS / Sales','Order Management','Customer Appointments','Permission-Based Prescription Access','Sales History','Profile and Settings'],
technician:['Dashboard Overview','Assigned Orders','Prescription and Lens Details','Fitting Tasks','Lens Processing Status','Quality Checks','Completed Tasks','Profile and Settings'],
delivery:['Dashboard Overview','Assigned Deliveries','Pickup Details','Delivery Details','Delivery Status Updates','Delivery History','Proof of Delivery','Profile and Settings'],
admin:['Dashboard Overview','User Management','Shop Management','Brand Management','Optometrist Verification','Product Management','Category Management','Order Management','Payment and Payout Management','Dispute Management','Reports and Analytics','Audit Logs','Platform Settings']};
export const ELIGIBLE_ROLES=(Object.keys(ROLE_NAMES) as Role[]).filter(r=>r!=='admin');
