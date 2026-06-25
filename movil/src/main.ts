import './style.css';
import { createIcons,
  Home, Search, Calendar, CalendarDays, ClipboardList, Bell,
  CheckCircle, Clock, Building2, MapPin, Map, User, Star,
  Circle, DollarSign, ArrowRight, Plus, Zap, Stethoscope,
  Smile, ThumbsUp, MessageCircle, LogOut, X, CircleCheckBig,
  Mail, Smartphone
} from 'lucide';
import { loginTemplate } from './templates/login';
import { registerTemplate } from './templates/register';
import { patientTemplate } from './templates/patient';
import { bookingModalTemplate } from './templates/booking-modal';
import { initApp } from './app';

const app = document.getElementById('app')!;

app.innerHTML =
  loginTemplate() +
  registerTemplate() +
  patientTemplate() +
  bookingModalTemplate();

createIcons({ icons: {
  Home, Search, Calendar, CalendarDays, ClipboardList, Bell,
  CheckCircle, Clock, Building2, MapPin, Map, User, Star,
  Circle, DollarSign, ArrowRight, Plus, Zap, Stethoscope,
  Smile, ThumbsUp, MessageCircle, LogOut, X, CircleCheckBig,
  Mail, Smartphone
}});

initApp();
