import { motion } from 'framer-motion';
import { Home, Wheat, Package, Sprout, CircleUserRound, Mail } from 'lucide-react';
export type Screen = 'home' | 'industry' | 'products' | 'sustainability' | 'about' | 'contact';
const items: { id: Screen; label: string; mobileLabel: string; Icon: typeof Home }[] = [
  { id: 'home', label: 'Home', mobileLabel: 'Home', Icon: Home }, { id: 'industry', label: 'Industry', mobileLabel: 'Industry', Icon: Wheat },
  { id: 'products', label: 'Products', mobileLabel: 'Products', Icon: Package }, { id: 'sustainability', label: 'Sustainability', mobileLabel: 'Sustain.', Icon: Sprout },
  { id: 'about', label: 'About', mobileLabel: 'About', Icon: CircleUserRound }, { id: 'contact', label: 'Contact', mobileLabel: 'Contact', Icon: Mail },
];
export default function Navigation({ active, onNavigate }: { active: Screen; onNavigate: (screen: Screen) => void }) {
  return <><aside className="nav-dock" aria-label="Main navigation"><button className="dock-mark" onClick={() => onNavigate('home')} aria-label="Central Food Industry home"><img src={`${import.meta.env.BASE_URL}central-food-mark.png`} alt="Central Food Industry mark" /></button><div className="dock-items">{items.map(({id,label,Icon}) => <button key={id} className={`dock-link ${active === id ? 'is-active' : ''}`} onClick={() => onNavigate(id)} aria-label={label} title={label}>{active === id && <motion.span className="active-pill" layoutId="nav-pill" transition={{type:'spring', stiffness:400, damping:35}}/>}<Icon size={19} strokeWidth={1.7}/><span className="dock-label">{label}</span></button>)}</div><div className="dock-bottom"><span className="status-dot"/><span>Growing forward</span></div></aside><nav className="mobile-dock" aria-label="Main navigation">{items.map(({id,label,mobileLabel,Icon}) => <button key={id} className={`mobile-link ${active === id ? 'is-active' : ''}`} onClick={() => onNavigate(id)} aria-label={label} title={label}>{active === id && <motion.span className="mobile-pill" layoutId="mobile-pill"/>}<Icon size={19} strokeWidth={1.8}/><span>{mobileLabel}</span></button>)}</nav></>;
}
