'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  adminCreateAnimal, adminDeleteAnimal, adminFetchAnimals, adminUpdateAnimal,
  adminCreateEvent, adminDeleteEvent, adminFetchEvents, adminUpdateEvent,
  adminCreateProject, adminDeleteProject, adminFetchProjects, adminUpdateProject,
  adminCreateProduct, adminDeleteProduct, adminFetchProducts, adminUpdateProduct,
  adminDeleteContact, adminFetchContacts, adminLogout,
  type Animal, type ContactRequest, type Event, type Product, type Project
} from '@/lib/api';
import {
  ArrowDown, ArrowUp, Briefcase, Calendar, Dog, Edit, HeartHandshake, LayoutDashboard, LogOut, Mail, MessageSquare, Phone, Plus, ShoppingBag, Trash2, X
} from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';
import { DISTANCE_ADOPTION_STATUS } from '@/lib/animalGroups';
import { format } from 'date-fns';
import { publicMediaUrl } from '@/lib/mediaUrl';

type Tab = 'animali' | 'adozione-distanza' | 'scuderia' | 'prodotti' | 'eventi' | 'progetti' | 'contatti';
type FormTab = Exclude<Tab, 'contatti'>;
type FormMode = 'create' | 'edit';

function ContactDetailModal({
  contact,
  onClose,
  onDelete,
}: {
  contact: ContactRequest;
  onClose: () => void;
  onDelete: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [onClose]);

  const infoRows: { label: string; value: string }[] = [
    { label: 'Nome', value: contact.nome || '—' },
    { label: 'Email', value: contact.email || '—' },
    { label: 'Telefono', value: contact.telefono || '—' },
    { label: 'Tipo richiesta', value: contact.tipo || '—' },
    {
      label: 'Data invio',
      value: format(new Date(contact.created_at), 'dd/MM/yyyy HH:mm'),
    },
  ];

  const modal = (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-label={`Messaggio di ${contact.nome}`}
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[2rem] w-full max-w-2xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 sm:px-8 py-5 border-b border-stone-100 shrink-0">
          <div>
            <p className="text-[10px] font-black uppercase tracking-[0.2em] text-primary mb-1">Messaggio ricevuto</p>
            <h2 className="text-2xl font-bold text-slate-typography font-serif">{contact.nome}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-full border border-stone-200 flex items-center justify-center hover:bg-stone-50"
            aria-label="Chiudi"
          >
            <X size={20} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6 space-y-6">
          <dl className="space-y-3">
            {infoRows.map(({ label, value }) => (
              <div key={label} className="grid grid-cols-[minmax(0,8rem)_1fr] gap-3 text-sm">
                <dt className="font-bold text-slate-typography/50 uppercase text-[11px] tracking-wide pt-0.5">{label}</dt>
                <dd className="text-slate-typography font-medium break-words">{value}</dd>
              </div>
            ))}
          </dl>

          <div>
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-typography/40 mb-3">Messaggio</h3>
            <p className="text-slate-typography/80 text-sm sm:text-base leading-relaxed whitespace-pre-wrap break-words bg-soft-gray/50 rounded-2xl p-5 border border-stone-100">
              {contact.messaggio?.trim() || '—'}
            </p>
          </div>
        </div>

        <div className="shrink-0 px-6 sm:px-8 py-5 border-t border-stone-100 bg-soft-gray/30 flex flex-col sm:flex-row gap-3">
          {contact.email && (
            <a
              href={`mailto:${contact.email}`}
              className="inline-flex items-center justify-center gap-2 flex-1 bg-primary text-white py-3 rounded-xl font-bold hover:bg-primary-hover transition-colors"
            >
              <Mail size={18} /> Rispondi via email
            </a>
          )}
          {contact.telefono && (
            <a
              href={`tel:${contact.telefono.replace(/\s/g, '')}`}
              className="inline-flex items-center justify-center gap-2 flex-1 bg-white border border-stone-200 text-slate-typography py-3 rounded-xl font-bold hover:bg-stone-50 transition-colors"
            >
              <Phone size={18} /> Chiama
            </a>
          )}
          <button
            type="button"
            onClick={onDelete}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-bold text-red-600 bg-red-50 hover:bg-red-100 transition-colors"
          >
            <Trash2 size={18} /> Elimina
          </button>
        </div>
      </div>
    </div>
  );

  if (typeof document === 'undefined') return null;
  return createPortal(modal, document.body);
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<Tab>('animali');
  const [animals, setAnimals] = useState<Animal[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [contacts, setContacts] = useState<ContactRequest[]>([]);
  const [selectedContact, setSelectedContact] = useState<ContactRequest | null>(null);
  const [loading, setLoading] = useState(true);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formType, setFormType] = useState<FormTab>('animali');
  const [formMode, setFormMode] = useState<FormMode>('create');
  const [editingId, setEditingId] = useState<number | null>(null);
  const [animalForm, setAnimalForm] = useState({
    name: '',
    species: '',
    breed: '',
    age: '',
    birth_date: '',
    sex: '',
    sterilized: false,
    health_booklet: false,
    microchip: false,
    health_issues: '',
    diet: '',
    past_history: '',
    status: 'Disponibile',
    size: '',
  });
  const [productForm, setProductForm] = useState({
    name: '',
    description: '',
  });
  const [eventForm, setEventForm] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    activities: '',
    booking_info: '',
    booking_phone: '',
    is_past: false,
  });
  const [projectForm, setProjectForm] = useState({
    title: '',
    description: '',
    location: '',
    activities: '',
    booking_info: '',
    booking_phone: '',
  });
  const [animalNewImages, setAnimalNewImages] = useState<File[]>([]);
  const [animalExistingImages, setAnimalExistingImages] = useState<string[]>([]);
  const [animalRemovedImages, setAnimalRemovedImages] = useState<string[]>([]);
  const [productNewImages, setProductNewImages] = useState<File[]>([]);
  const [productExistingImages, setProductExistingImages] = useState<string[]>([]);
  const [productRemovedImages, setProductRemovedImages] = useState<string[]>([]);
  const [eventNewCover, setEventNewCover] = useState<File | null>(null);
  const [eventExistingCover, setEventExistingCover] = useState<string>('');
  const [eventRemoveCover, setEventRemoveCover] = useState(false);
  const [projectNewCover, setProjectNewCover] = useState<File | null>(null);
  const [projectExistingCover, setProjectExistingCover] = useState<string>('');
  const [projectRemoveCover, setProjectRemoveCover] = useState(false);
  const router = useRouter();
  const animalSpeciesOptions = formType === 'scuderia' ? ['Cavallo', 'Asino'] : ['Cane', 'Gatto'];

  const calculateAgeLabel = (birthDate: string): string => {
    if (!birthDate) return '';
    const birth = new Date(birthDate);
    if (Number.isNaN(birth.getTime())) return '';
    const now = new Date();
    let years = now.getFullYear() - birth.getFullYear();
    let months = now.getMonth() - birth.getMonth();
    const days = now.getDate() - birth.getDate();
    if (days < 0) months -= 1;
    if (months < 0) {
      years -= 1;
      months += 12;
    }
    if (years <= 0) {
      if (months <= 0) return 'Cucciolo';
      if (months === 1) return '1 mese';
      return `${months} mesi`;
    }
    const yearLabel = years === 1 ? '1 anno' : `${years} anni`;
    if (months <= 0) return yearLabel;
    const monthLabel = months === 1 ? '1 mese' : `${months} mesi`;
    return `${yearLabel} e ${monthLabel}`;
  };

  const resetForms = () => {
    setAnimalForm({
      name: '',
      species: '',
      breed: '',
      age: '',
      birth_date: '',
      sex: '',
      sterilized: false,
      health_booklet: false,
      microchip: false,
      health_issues: '',
      diet: '',
      past_history: '',
      status: 'Disponibile',
      size: '',
    });
    setProductForm({ name: '', description: '' });
    setEventForm({
      title: '',
      description: '',
      date: '',
      time: '',
      location: '',
      activities: '',
      booking_info: '',
      booking_phone: '',
      is_past: false,
    });
    setProjectForm({
      title: '',
      description: '',
      location: '',
      activities: '',
      booking_info: '',
      booking_phone: '',
    });
    setAnimalNewImages([]);
    setAnimalExistingImages([]);
    setAnimalRemovedImages([]);
    setProductNewImages([]);
    setProductExistingImages([]);
    setProductRemovedImages([]);
    setEventNewCover(null);
    setEventExistingCover('');
    setEventRemoveCover(false);
    setProjectNewCover(null);
    setProjectExistingCover('');
    setProjectRemoveCover(false);
  };

  const moveItem = <T,>(arr: T[], from: number, to: number): T[] => {
    if (to < 0 || to >= arr.length) return arr;
    const copy = [...arr];
    const [moved] = copy.splice(from, 1);
    copy.splice(to, 0, moved);
    return copy;
  };

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      if (activeTab === 'animali') setAnimals(await adminFetchAnimals(undefined, 'animali'));
      if (activeTab === 'adozione-distanza') setAnimals(await adminFetchAnimals(undefined, 'distanza'));
      if (activeTab === 'scuderia') setAnimals(await adminFetchAnimals(undefined, 'scuderia'));
      if (activeTab === 'prodotti') setProducts(await adminFetchProducts());
      if (activeTab === 'eventi') setEvents(await adminFetchEvents());
      if (activeTab === 'progetti') setProjects(await adminFetchProjects());
      if (activeTab === 'contatti') setContacts(await adminFetchContacts());
    } catch (err) {
      console.error(err);
      const message = err instanceof Error ? err.message : 'Errore nel caricamento';
      if (message === 'Non autorizzato') {
        router.push('/admin');
      } else {
        setFormError(message);
      }
    } finally {
      setLoading(false);
    }
  }, [activeTab, router]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDelete = async (id: number) => {
    if (!confirm('Sei sicuro di voler eliminare questo elemento?')) return;
    try {
      if (activeTab === 'animali' || activeTab === 'adozione-distanza' || activeTab === 'scuderia') {
        await adminDeleteAnimal(id);
        setAnimals(prev => prev.filter(a => a.id !== id));
      } else if (activeTab === 'prodotti') {
        await adminDeleteProduct(id);
        setProducts(prev => prev.filter(p => p.id !== id));
      } else if (activeTab === 'eventi') {
        await adminDeleteEvent(id);
        setEvents(prev => prev.filter(e => e.id !== id));
      } else if (activeTab === 'progetti') {
        await adminDeleteProject(id);
        setProjects(prev => prev.filter(p => p.id !== id));
      } else if (activeTab === 'contatti') {
        await adminDeleteContact(id);
        setContacts(prev => prev.filter(c => c.id !== id));
        setSelectedContact((prev) => (prev?.id === id ? null : prev));
      }
    } catch (err) {
      alert('Errore durante l\'eliminazione');
    }
  };

  const handleLogout = async () => {
    await adminLogout();
    router.push('/admin');
  };

  const openCreateForm = () => {
    if (activeTab === 'contatti') return;
    resetForms();
    setFormError(null);
    setEditingId(null);
    setFormMode('create');
    setFormType(activeTab);
    if (activeTab === 'animali') {
      setAnimalForm((p) => ({ ...p, species: 'Cane', status: 'Disponibile' }));
    }
    if (activeTab === 'adozione-distanza') {
      setAnimalForm((p) => ({ ...p, species: 'Cane', status: DISTANCE_ADOPTION_STATUS }));
    }
    setShowForm(true);
  };

  const openEditForm = (item: Animal | Product | Event | Project) => {
    if (activeTab === 'contatti') return;
    resetForms();
    setFormError(null);
    setFormMode('edit');
    setFormType(activeTab);
    setEditingId(item.id);

    if (activeTab === 'animali' || activeTab === 'adozione-distanza' || activeTab === 'scuderia') {
      const a = item as Animal;
      setAnimalForm({
        name: a.name || '',
        species: a.species || '',
        breed: a.breed || '',
        age: a.birth_date ? calculateAgeLabel(a.birth_date) : (a.age || ''),
        birth_date: a.birth_date ? a.birth_date.slice(0, 10) : '',
        sex: a.sex || '',
        sterilized: !!a.sterilized,
        health_booklet: !!a.health_booklet,
        microchip: !!a.microchip,
        health_issues: a.health_issues || '',
        diet: a.diet || '',
        past_history: a.past_history || '',
        status: a.status || 'Disponibile',
        size: a.size || '',
      });
      setAnimalExistingImages(a.images || []);
      setAnimalRemovedImages([]);
      setAnimalNewImages([]);
    }
    if (activeTab === 'prodotti') {
      const p = item as Product;
      setProductForm({
        name: p.name || '',
        description: p.description || '',
      });
      setProductExistingImages(p.images || []);
      setProductRemovedImages([]);
      setProductNewImages([]);
    }
    if (activeTab === 'eventi') {
      const e = item as Event;
      setEventForm({
        title: e.title || '',
        description: e.description || '',
        date: e.date ? e.date.slice(0, 10) : '',
        time: e.time || '',
        location: e.location || '',
        activities: (e.activities || []).join(', '),
        booking_info: e.booking_info || '',
        booking_phone: e.booking_phone || '',
        is_past: !!e.is_past,
      });
      setEventExistingCover(e.cover_image || '');
      setEventRemoveCover(false);
      setEventNewCover(null);
    }
    if (activeTab === 'progetti') {
      const p = item as Project;
      setProjectForm({
        title: p.title || '',
        description: p.description || '',
        location: p.location || '',
        activities: (p.activities || []).join(', '),
        booking_info: p.booking_info || '',
        booking_phone: p.booking_phone || '',
      });
      setProjectExistingCover(p.cover_image || '');
      setProjectRemoveCover(false);
      setProjectNewCover(null);
    }
    setShowForm(true);
  };

  const closeForm = () => {
    setShowForm(false);
    setFormError(null);
    setIsSubmitting(false);
    setEditingId(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setIsSubmitting(true);
    try {
      if (formType === 'animali' || formType === 'adozione-distanza' || formType === 'scuderia') {
        const fd = new FormData();
        const ageLabel = animalForm.birth_date ? calculateAgeLabel(animalForm.birth_date) : animalForm.age;
        const payload = {
          ...animalForm,
          age: ageLabel,
          species: formType === 'adozione-distanza' ? 'Cane' : animalForm.species,
          status:
            formType === 'adozione-distanza'
              ? DISTANCE_ADOPTION_STATUS
              : formType === 'animali'
                ? animalForm.status || 'Disponibile'
                : animalForm.status,
        };
        Object.entries(payload).forEach(([key, value]) => fd.append(key, String(value)));
        for (const file of animalNewImages) fd.append('images', file);
        if (formMode === 'create') await adminCreateAnimal(fd);
        else if (editingId) {
          fd.append('removed_images', JSON.stringify(animalRemovedImages));
          fd.append('ordered_existing_images', JSON.stringify(animalExistingImages));
          await adminUpdateAnimal(editingId, fd);
        }
      }

      if (formType === 'prodotti') {
        const fd = new FormData();
        Object.entries(productForm).forEach(([key, value]) => fd.append(key, String(value)));
        for (const file of productNewImages) fd.append('images', file);
        if (formMode === 'create') await adminCreateProduct(fd);
        else if (editingId) {
          fd.append('removed_images', JSON.stringify(productRemovedImages));
          fd.append('ordered_existing_images', JSON.stringify(productExistingImages));
          await adminUpdateProduct(editingId, fd);
        }
      }

      if (formType === 'eventi') {
        const fd = new FormData();
        fd.append('title', eventForm.title);
        fd.append('description', eventForm.description);
        fd.append('date', eventForm.date);
        fd.append('time', eventForm.time);
        fd.append('location', eventForm.location);
        fd.append('activities', eventForm.activities);
        fd.append('booking_info', eventForm.booking_info);
        fd.append('booking_phone', eventForm.booking_phone);
        fd.append('is_past', String(eventForm.is_past));
        if (eventNewCover) fd.append('cover_image', eventNewCover);
        if (formMode === 'create') await adminCreateEvent(fd);
        else if (editingId) {
          fd.append('existing_cover', eventRemoveCover ? '' : eventExistingCover);
          await adminUpdateEvent(editingId, fd);
        }
      }

      if (formType === 'progetti') {
        const fd = new FormData();
        fd.append('title', projectForm.title);
        fd.append('description', projectForm.description);
        fd.append('location', projectForm.location);
        fd.append('activities', projectForm.activities);
        fd.append('booking_info', projectForm.booking_info);
        fd.append('booking_phone', projectForm.booking_phone);
        if (projectNewCover) fd.append('cover_image', projectNewCover);
        if (formMode === 'create') await adminCreateProject(fd);
        else if (editingId) {
          fd.append('existing_cover', projectRemoveCover ? '' : projectExistingCover);
          await adminUpdateProject(editingId, fd);
        }
      }

      closeForm();
      await loadData();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Errore durante il salvataggio';
      setFormError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const sidebarItems = [
    { id: 'animali', label: 'Cercano Casa', icon: Dog },
    { id: 'adozione-distanza', label: 'Adozione a Distanza', icon: HeartHandshake },
    { id: 'scuderia', label: 'Scuderia', icon: Dog },
    { id: 'prodotti', label: 'Negozio', icon: ShoppingBag },
    { id: 'eventi', label: 'Eventi', icon: Calendar },
    { id: 'progetti', label: 'Progetti', icon: Briefcase },
    { id: 'contatti', label: 'Messaggi', icon: MessageSquare },
  ];

  return (
    <div className="min-h-screen bg-soft-gray flex">
      {/* Sidebar */}
      <aside className="w-80 bg-white border-r border-stone-200 flex flex-col sticky top-0 h-screen z-40 shadow-sm">
        <div className="p-8">
          <div className="flex items-center gap-3 text-primary font-black text-xl mb-10 tracking-tight">
            <LayoutDashboard size={28} />
            <span>Vagabondo<span className="text-slate-typography">Admin</span></span>
          </div>
          
          <nav className="space-y-2">
            {sidebarItems.map(item => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as Tab)}
                className={cn(
                  "w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold transition-all text-left group",
                  activeTab === item.id 
                    ? "bg-primary text-white shadow-lg shadow-primary/20" 
                    : "text-slate-typography/50 hover:bg-soft-gray hover:text-slate-typography"
                )}
              >
                <item.icon size={22} className={cn(activeTab === item.id ? "text-white" : "group-hover:text-primary")} />
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="mt-auto p-8 border-t border-stone-100">
          <button 
            onClick={handleLogout}
            className="w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-red-500 hover:bg-red-50 transition-all text-left"
          >
            <LogOut size={22} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-12">
        <header className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold text-slate-typography font-serif capitalize">{sidebarItems.find(i => i.id === activeTab)?.label || activeTab}</h1>
            <p className="text-slate-typography/50 font-medium">Gestione contenuti del sito</p>
          </div>
          
          {activeTab !== 'contatti' && (
            <button onClick={openCreateForm} className="bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-2xl font-black shadow-lg shadow-primary/20 flex items-center gap-2 transition-all active:scale-95">
              <Plus size={20} /> Aggiungi {sidebarItems.find(i => i.id === activeTab)?.label}
            </button>
          )}
        </header>

        {loading ? (
          <div className="flex items-center justify-center h-96">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent" />
          </div>
        ) : (
          <div className="bg-white rounded-[2.5rem] shadow-sm border border-stone-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-soft-gray/50 border-b border-stone-100">
                  <tr>
                    {(activeTab === 'animali' || activeTab === 'adozione-distanza' || activeTab === 'scuderia') && (
                      <>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest">Nome</th>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest">
                          {activeTab === 'scuderia' ? 'Specie/Razza' : 'Razza'}
                        </th>
                        {activeTab === 'scuderia' && (
                          <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest">Stato</th>
                        )}
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest text-right">Azioni</th>
                      </>
                    )}
                    {activeTab === 'prodotti' && (
                      <>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest">Prodotto</th>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest text-right">Azioni</th>
                      </>
                    )}
                    {activeTab === 'eventi' && (
                      <>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest">Evento</th>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest">Data</th>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest text-right">Azioni</th>
                      </>
                    )}
                    {activeTab === 'progetti' && (
                      <>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest">Progetto</th>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest text-right">Azioni</th>
                      </>
                    )}
                    {activeTab === 'contatti' && (
                      <>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest">Contatto</th>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest">Messaggio</th>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest">Tipo</th>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest">Data</th>
                        <th className="px-8 py-5 text-xs font-black uppercase text-slate-typography/40 tracking-widest text-right">Azioni</th>
                      </>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-50">
                  {(activeTab === 'animali' || activeTab === 'adozione-distanza' || activeTab === 'scuderia') && animals.map(a => (
                    <tr key={a.id} className="hover:bg-soft-gray/30 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <img src={publicMediaUrl(a.cover_image) || '/img/placeholder-pet.jpg'} className="w-12 h-12 rounded-xl object-cover" />
                          <span className="font-bold text-slate-typography">{a.name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-slate-typography/60 font-medium">
                        {activeTab === 'scuderia' ? `${a.species} - ${a.breed}` : (a.breed || '—')}
                      </td>
                      {activeTab === 'scuderia' && (
                        <td className="px-8 py-6">
                          <span className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-black uppercase">
                            {a.status}
                          </span>
                        </td>
                      )}
                      <td className="px-8 py-6 text-right space-x-2">
                        <button onClick={() => openEditForm(a)} className="p-2 text-slate-typography/30 hover:text-primary transition-colors"><Edit size={20} /></button>
                        <button onClick={() => handleDelete(a.id)} className="p-2 text-slate-typography/30 hover:text-red-500 transition-colors"><Trash2 size={20} /></button>
                      </td>
                    </tr>
                  ))}
                  
                  {activeTab === 'contatti' && contacts.map(c => (
                    <tr
                      key={c.id}
                      onClick={() => setSelectedContact(c)}
                      className="hover:bg-soft-gray/30 transition-colors cursor-pointer"
                    >
                      <td className="px-8 py-6">
                        <div className="font-bold text-slate-typography">{c.nome}</div>
                        <div className="text-xs text-slate-typography/50">{c.email}</div>
                        {c.telefono && (
                          <div className="text-xs text-slate-typography/50 mt-0.5">{c.telefono}</div>
                        )}
                      </td>
                      <td className="px-8 py-6 text-slate-typography/70 font-medium max-w-md">
                        <p className="line-clamp-2">{c.messaggio}</p>
                        <span className="text-[11px] font-bold text-primary uppercase tracking-wide mt-1 inline-block">
                          Clicca per leggere tutto
                        </span>
                      </td>
                      <td className="px-8 py-6 text-slate-typography/60 font-medium italic">&quot;{c.tipo}&quot;</td>
                      <td className="px-8 py-6 text-slate-typography/60 whitespace-nowrap">
                        {format(new Date(c.created_at), 'dd/MM/yyyy HH:mm')}
                      </td>
                      <td className="px-8 py-6 text-right">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(c.id);
                          }}
                          className="p-2 text-slate-typography/30 hover:text-red-500 transition-colors"
                          aria-label="Elimina messaggio"
                        >
                          <Trash2 size={20} />
                        </button>
                      </td>
                    </tr>
                  ))}

                  {activeTab === 'prodotti' && products.map(p => (
                    <tr key={p.id} className="hover:bg-soft-gray/30 transition-colors">
                      <td className="px-8 py-6">
                        <div className="flex items-center gap-4">
                          <img src={publicMediaUrl(p.image_url) || '/img/placeholder-shop.jpg'} className="w-12 h-12 rounded-xl object-cover" />
                          <span className="font-bold text-slate-typography">{p.name}</span>
                        </div>
                      </td>
                      <td className="px-8 py-6 text-right space-x-2">
                        <button onClick={() => openEditForm(p)} className="p-2 text-slate-typography/30 hover:text-primary transition-colors"><Edit size={20} /></button>
                        <button onClick={() => handleDelete(p.id)} className="p-2 text-slate-typography/30 hover:text-red-500 transition-colors"><Trash2 size={20} /></button>
                      </td>
                    </tr>
                  ))}

                  {activeTab === 'eventi' && events.map(e => (
                    <tr key={e.id} className="hover:bg-soft-gray/30 transition-colors">
                      <td className="px-8 py-6 font-bold text-slate-typography">{e.title}</td>
                      <td className="px-8 py-6 text-slate-typography/60 font-medium">
                        {format(new Date(e.date), 'dd/MM/yyyy')}
                      </td>
                      <td className="px-8 py-6 text-right space-x-2">
                        <button onClick={() => openEditForm(e)} className="p-2 text-slate-typography/30 hover:text-primary transition-colors"><Edit size={20} /></button>
                        <button onClick={() => handleDelete(e.id)} className="p-2 text-slate-typography/30 hover:text-red-500 transition-colors"><Trash2 size={20} /></button>
                      </td>
                    </tr>
                  ))}

                  {activeTab === 'progetti' && projects.map(p => (
                    <tr key={p.id} className="hover:bg-soft-gray/30 transition-colors">
                      <td className="px-8 py-6 font-bold text-slate-typography">{p.title}</td>
                      <td className="px-8 py-6 text-right space-x-2">
                        <button onClick={() => openEditForm(p)} className="p-2 text-slate-typography/30 hover:text-primary transition-colors"><Edit size={20} /></button>
                        <button onClick={() => handleDelete(p.id)} className="p-2 text-slate-typography/30 hover:text-red-500 transition-colors"><Trash2 size={20} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            
            {(((activeTab === 'animali' || activeTab === 'adozione-distanza' || activeTab === 'scuderia') && animals.length === 0) ||
              (activeTab === 'contatti' && contacts.length === 0) ||
              (activeTab === 'prodotti' && products.length === 0) ||
              (activeTab === 'eventi' && events.length === 0) ||
              (activeTab === 'progetti' && projects.length === 0)) && (
              <div className="p-24 text-center text-slate-typography/30 font-bold">
                Nessun dato presente in questa sezione
              </div>
            )}
          </div>
        )}
      </main>

      {selectedContact && (
        <ContactDetailModal
          contact={selectedContact}
          onClose={() => setSelectedContact(null)}
          onDelete={() => handleDelete(selectedContact.id)}
        />
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-6">
          <div className="bg-white rounded-3xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black text-slate-typography capitalize">
                {formMode === 'create' ? 'Aggiungi' : 'Modifica'} {formType}
              </h2>
              <button onClick={closeForm} className="p-2 rounded-full hover:bg-stone-100">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {(formType === 'animali' || formType === 'adozione-distanza' || formType === 'scuderia') && (
                <>
                  <input
                    className="w-full border rounded-xl px-4 py-3"
                    placeholder="Nome*"
                    value={animalForm.name}
                    onChange={(e) => setAnimalForm((p) => ({ ...p, name: e.target.value }))}
                    required
                  />
                  {formType === 'scuderia' && (
                    <select
                      className="w-full border rounded-xl px-4 py-3 bg-white"
                      value={animalForm.species}
                      onChange={(e) => setAnimalForm((p) => ({ ...p, species: e.target.value }))}
                      required
                    >
                      <option value="">Specie*</option>
                      {animalSpeciesOptions.map((species) => (
                        <option key={species} value={species}>{species}</option>
                      ))}
                    </select>
                  )}
                  <input
                    className="w-full border rounded-xl px-4 py-3"
                    placeholder="Razza"
                    value={animalForm.breed}
                    onChange={(e) => setAnimalForm((p) => ({ ...p, breed: e.target.value }))}
                  />
                  {(formType === 'animali' || formType === 'adozione-distanza') && (
                    <input
                      className="w-full border rounded-xl px-4 py-3"
                      placeholder="Taglia"
                      value={animalForm.size}
                      onChange={(e) => setAnimalForm((p) => ({ ...p, size: e.target.value }))}
                    />
                  )}
                  <select
                    className="w-full border rounded-xl px-4 py-3 bg-white"
                    value={animalForm.sex}
                    onChange={(e) => setAnimalForm((p) => ({ ...p, sex: e.target.value }))}
                  >
                    <option value="">Sesso</option>
                    <option value="Maschio">Maschio</option>
                    <option value="Femmina">Femmina</option>
                  </select>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-500">Sterilizzato</label>
                      <select
                        className="w-full border rounded-xl px-4 py-3 bg-white"
                        value={animalForm.sterilized ? 'yes' : 'no'}
                        onChange={(e) => setAnimalForm((p) => ({ ...p, sterilized: e.target.value === 'yes' }))}
                      >
                        <option value="no">No</option>
                        <option value="yes">Sì</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-500">Libretto sanitario</label>
                      <select
                        className="w-full border rounded-xl px-4 py-3 bg-white"
                        value={animalForm.health_booklet ? 'yes' : 'no'}
                        onChange={(e) => setAnimalForm((p) => ({ ...p, health_booklet: e.target.value === 'yes' }))}
                      >
                        <option value="no">No</option>
                        <option value="yes">Sì</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-500">Microchip</label>
                      <select
                        className="w-full border rounded-xl px-4 py-3 bg-white"
                        value={animalForm.microchip ? 'yes' : 'no'}
                        onChange={(e) => setAnimalForm((p) => ({ ...p, microchip: e.target.value === 'yes' }))}
                      >
                        <option value="no">No</option>
                        <option value="yes">Sì</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-500">Data di nascita</label>
                      <input
                        type="date"
                        className="w-full border rounded-xl px-4 py-3"
                        value={animalForm.birth_date}
                        onChange={(e) =>
                          setAnimalForm((p) => ({
                            ...p,
                            birth_date: e.target.value,
                            age: calculateAgeLabel(e.target.value),
                          }))
                        }
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-semibold text-slate-500">Età (calcolata)</label>
                      <input
                        className="w-full border rounded-xl px-4 py-3 bg-soft-gray/60 text-slate-700"
                        value={animalForm.age || (animalForm.birth_date ? calculateAgeLabel(animalForm.birth_date) : '')}
                        readOnly
                        placeholder="Si compila dalla data di nascita"
                      />
                    </div>
                  </div>
                  {formType === 'scuderia' && (
                    <input
                      className="w-full border rounded-xl px-4 py-3"
                      placeholder="Stato (es. Disponibile)"
                      value={animalForm.status}
                      onChange={(e) => setAnimalForm((p) => ({ ...p, status: e.target.value }))}
                    />
                  )}
                  <textarea
                    className="w-full border rounded-xl px-4 py-3"
                    placeholder="Descrizione..."
                    value={animalForm.health_issues}
                    onChange={(e) => setAnimalForm((p) => ({ ...p, health_issues: e.target.value }))}
                  />
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-typography">Immagini nuove</label>
                    <input type="file" accept="image/*" multiple className="w-full border rounded-xl px-4 py-3" onChange={(e) => setAnimalNewImages(Array.from(e.target.files || []))} />
                  </div>
                  {animalNewImages.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-slate-typography">Nuove immagini (ordina prima di salvare)</p>
                      <div className="space-y-2">
                        {animalNewImages.map((file, idx) => (
                          <div key={`${file.name}-${idx}`} className="border rounded-xl p-2 flex items-center gap-3">
                            <img src={URL.createObjectURL(file)} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                            <div className="ml-auto flex items-center gap-2">
                              <button type="button" onClick={() => setAnimalNewImages((prev) => moveItem(prev, idx, idx - 1))} className="p-1 border rounded-lg"><ArrowUp size={14} /></button>
                              <button type="button" onClick={() => setAnimalNewImages((prev) => moveItem(prev, idx, idx + 1))} className="p-1 border rounded-lg"><ArrowDown size={14} /></button>
                              <button type="button" onClick={() => setAnimalNewImages((prev) => prev.filter((_, i) => i !== idx))} className="px-2 py-1 text-xs rounded-lg bg-red-50 text-red-600">Rimuovi</button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {formMode === 'edit' && animalExistingImages.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-slate-typography">Immagini esistenti (ordina o elimina)</p>
                      <div className="space-y-2">
                        {animalExistingImages.map((url, idx) => (
                          <div key={url} className="border rounded-xl p-2 flex items-center gap-3">
                            <img src={url} className="w-16 h-16 rounded-lg object-cover" />
                            <div className="ml-auto flex items-center gap-2">
                              <button type="button" onClick={() => setAnimalExistingImages((prev) => moveItem(prev, idx, idx - 1))} className="p-1 border rounded-lg"><ArrowUp size={14} /></button>
                              <button type="button" onClick={() => setAnimalExistingImages((prev) => moveItem(prev, idx, idx + 1))} className="p-1 border rounded-lg"><ArrowDown size={14} /></button>
                              <button
                                type="button"
                                onClick={() => {
                                  setAnimalExistingImages((prev) => prev.filter((img) => img !== url));
                                  setAnimalRemovedImages((prev) => prev.includes(url) ? prev : [...prev, url]);
                                }}
                                className="px-2 py-1 text-xs rounded-lg bg-red-50 text-red-600"
                              >
                                Elimina
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {formType === 'prodotti' && (
                <>
                  <input
                    className="w-full border rounded-xl px-4 py-3"
                    placeholder="Nome prodotto*"
                    value={productForm.name}
                    onChange={(e) => setProductForm((p) => ({ ...p, name: e.target.value }))}
                    required
                  />
                  <textarea
                    className="w-full border rounded-xl px-4 py-3"
                    placeholder="Descrizione o dettagli sull'offerta"
                    value={productForm.description}
                    onChange={(e) => setProductForm((p) => ({ ...p, description: e.target.value }))}
                  />
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-typography">Immagini nuove</label>
                    <input
                      type="file"
                      accept="image/*"
                      multiple
                      className="w-full border rounded-xl px-4 py-3"
                      onChange={(e) => setProductNewImages(Array.from(e.target.files || []))}
                    />
                  </div>
                  {productNewImages.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-slate-typography">Nuove immagini (ordina prima di salvare)</p>
                      <div className="space-y-2">
                        {productNewImages.map((file, idx) => (
                          <div
                            key={`${file.name}-${idx}`}
                            className="border rounded-xl p-2 flex items-center gap-3"
                          >
                            <img src={URL.createObjectURL(file)} className="w-16 h-16 rounded-lg object-cover flex-shrink-0" />
                            <div className="ml-auto flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setProductNewImages((prev) => moveItem(prev, idx, idx - 1))}
                                className="p-1 border rounded-lg"
                              >
                                <ArrowUp size={14} />
                              </button>
                              <button
                                type="button"
                                onClick={() => setProductNewImages((prev) => moveItem(prev, idx, idx + 1))}
                                className="p-1 border rounded-lg"
                              >
                                <ArrowDown size={14} />
                              </button>
                              <button
                                type="button"
                                onClick={() => setProductNewImages((prev) => prev.filter((_, i) => i !== idx))}
                                className="px-2 py-1 text-xs rounded-lg bg-red-50 text-red-600"
                              >
                                Rimuovi
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {formMode === 'edit' && productExistingImages.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm font-semibold text-slate-typography">Immagini esistenti (ordina o elimina)</p>
                      <div className="space-y-2">
                        {productExistingImages.map((url, idx) => (
                          <div key={url} className="border rounded-xl p-2 flex items-center gap-3">
                            <img src={url} className="w-16 h-16 rounded-lg object-cover" />
                            <div className="ml-auto flex items-center gap-2">
                              <button
                                type="button"
                                onClick={() => setProductExistingImages((prev) => moveItem(prev, idx, idx - 1))}
                                className="p-1 border rounded-lg"
                              >
                                <ArrowUp size={14} />
                              </button>
                              <button
                                type="button"
                                onClick={() => setProductExistingImages((prev) => moveItem(prev, idx, idx + 1))}
                                className="p-1 border rounded-lg"
                              >
                                <ArrowDown size={14} />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  setProductExistingImages((prev) => prev.filter((img) => img !== url));
                                  setProductRemovedImages((prev) => (prev.includes(url) ? prev : [...prev, url]));
                                }}
                                className="px-2 py-1 text-xs rounded-lg bg-red-50 text-red-600"
                              >
                                Elimina
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}

              {formType === 'eventi' && (
                <>
                  <input className="w-full border rounded-xl px-4 py-3" placeholder="Titolo*" value={eventForm.title} onChange={(e) => setEventForm((p) => ({ ...p, title: e.target.value }))} required />
                  <input type="date" className="w-full border rounded-xl px-4 py-3" value={eventForm.date} onChange={(e) => setEventForm((p) => ({ ...p, date: e.target.value }))} required />
                  <input className="w-full border rounded-xl px-4 py-3" placeholder="Orario" value={eventForm.time} onChange={(e) => setEventForm((p) => ({ ...p, time: e.target.value }))} />
                  <input className="w-full border rounded-xl px-4 py-3" placeholder="Luogo" value={eventForm.location} onChange={(e) => setEventForm((p) => ({ ...p, location: e.target.value }))} />
                  <textarea className="w-full border rounded-xl px-4 py-3" placeholder="Descrizione" value={eventForm.description} onChange={(e) => setEventForm((p) => ({ ...p, description: e.target.value }))} />
                  <input className="w-full border rounded-xl px-4 py-3" placeholder="Attivita (separate da virgola)" value={eventForm.activities} onChange={(e) => setEventForm((p) => ({ ...p, activities: e.target.value }))} />
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-typography">Immagine copertina</label>
                    <input type="file" accept="image/*" className="w-full border rounded-xl px-4 py-3" onChange={(e) => setEventNewCover(e.target.files?.[0] || null)} />
                  </div>
                  {formMode === 'edit' && eventExistingCover && !eventRemoveCover && (
                    <div className="border rounded-xl p-3 flex items-center justify-between">
                      <img src={eventExistingCover} className="w-16 h-16 rounded-lg object-cover" />
                      <button type="button" onClick={() => setEventRemoveCover(true)} className="px-3 py-2 text-sm rounded-lg bg-red-50 text-red-600">
                        Elimina copertina
                      </button>
                    </div>
                  )}
                  {formMode === 'edit' && eventExistingCover && eventRemoveCover && (
                    <div className="border rounded-xl p-3 flex items-center justify-between">
                      <span className="text-sm text-slate-typography">Copertina attuale rimossa</span>
                      <button type="button" onClick={() => setEventRemoveCover(false)} className="px-3 py-2 text-sm rounded-lg border border-stone-300">
                        Ripristina
                      </button>
                    </div>
                  )}
                </>
              )}

              {formType === 'progetti' && (
                <>
                  <input className="w-full border rounded-xl px-4 py-3" placeholder="Titolo*" value={projectForm.title} onChange={(e) => setProjectForm((p) => ({ ...p, title: e.target.value }))} required />
                  <input className="w-full border rounded-xl px-4 py-3" placeholder="Luogo" value={projectForm.location} onChange={(e) => setProjectForm((p) => ({ ...p, location: e.target.value }))} />
                  <textarea className="w-full border rounded-xl px-4 py-3" placeholder="Descrizione" value={projectForm.description} onChange={(e) => setProjectForm((p) => ({ ...p, description: e.target.value }))} />
                  <input className="w-full border rounded-xl px-4 py-3" placeholder="Attivita (separate da virgola)" value={projectForm.activities} onChange={(e) => setProjectForm((p) => ({ ...p, activities: e.target.value }))} />
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-slate-typography">Immagine copertina</label>
                    <input type="file" accept="image/*" className="w-full border rounded-xl px-4 py-3" onChange={(e) => setProjectNewCover(e.target.files?.[0] || null)} />
                  </div>
                  {formMode === 'edit' && projectExistingCover && !projectRemoveCover && (
                    <div className="border rounded-xl p-3 flex items-center justify-between">
                      <img src={projectExistingCover} className="w-16 h-16 rounded-lg object-cover" />
                      <button type="button" onClick={() => setProjectRemoveCover(true)} className="px-3 py-2 text-sm rounded-lg bg-red-50 text-red-600">
                        Elimina copertina
                      </button>
                    </div>
                  )}
                  {formMode === 'edit' && projectExistingCover && projectRemoveCover && (
                    <div className="border rounded-xl p-3 flex items-center justify-between">
                      <span className="text-sm text-slate-typography">Copertina attuale rimossa</span>
                      <button type="button" onClick={() => setProjectRemoveCover(false)} className="px-3 py-2 text-sm rounded-lg border border-stone-300">
                        Ripristina
                      </button>
                    </div>
                  )}
                </>
              )}

              {formError && <p className="text-red-600 text-sm font-semibold">{formError}</p>}
              <div className="flex justify-end gap-3 pt-2">
                <button type="button" onClick={closeForm} className="px-5 py-3 rounded-xl border border-stone-300 font-bold">Annulla</button>
                <button type="submit" disabled={isSubmitting} className="px-5 py-3 rounded-xl bg-primary text-white font-bold disabled:opacity-50">
                  {isSubmitting ? 'Salvataggio...' : 'Salva'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
