import './style.css';
import { createIcons,
  Stethoscope, Microscope, BarChart3, CalendarDays, Users, Bell, LogOut,
  ChevronLeft, ChevronRight, Calendar, CheckCircle, XCircle, Hourglass,
  Star, TrendingDown, TrendingUp, AlertTriangle, AlertCircle,
  Building2, Sparkles, FileText, Download, RefreshCw, Clock,
  Siren, Scan, Activity, HeartPulse, Pill, ShieldAlert, Lightbulb,
  Monitor, Radio, ScanLine, Trophy
} from 'lucide';
import { loginTemplate } from './templates/login';
import { doctorTemplate } from './templates/doctor';
import { adminTemplate } from './templates/admin';
import { coordinatorTemplate } from './templates/coordinator';
import { initApp } from './app';

const app = document.getElementById('app')!;

app.innerHTML =
  loginTemplate() +
  doctorTemplate() +
  adminTemplate() +
  coordinatorTemplate();

createIcons({ icons: {
  Stethoscope, Microscope, BarChart3, CalendarDays, Users, Bell, LogOut,
  ChevronLeft, ChevronRight, Calendar, CheckCircle, XCircle, Hourglass,
  Star, TrendingDown, TrendingUp, AlertTriangle, AlertCircle,
  Building2, Sparkles, FileText, Download, RefreshCw, Clock,
  Siren, Scan, Activity, HeartPulse, Pill, ShieldAlert, Lightbulb,
  Monitor, Radio, ScanLine, Trophy
}});

initApp();
