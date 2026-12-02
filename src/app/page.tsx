'use client';
import Link from 'next/link';
import {
  Shield, BookOpen, GraduationCap, Award, MapPin,
  Calendar, X, Ticket, Coffee, Mic, ChevronLeft, ChevronRight,
  CreditCard, Sparkles, Navigation, Droplets, ExternalLink, Check,
  Gift, Clock, Building2, Phone, Mail
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { EVENTS, EVENT_LIST, EventId, KIT_PRICE, BUFFET_PRICE, IncludedItem } from '@/lib/events';

function renderIncludedIcon(icon: IncludedItem['icon']) {
  switch (icon) {
    case 'book':
      return <BookOpen color="var(--primary)" size={20} />;
    case 'coffee':
      return <Coffee color="var(--primary)" size={20} />;
    case 'award':
      return <Award color="var(--primary)" size={20} />;
    case 'gift':
      return <Gift color="var(--primary)" size={20} />;
    case 'shield':
      return <Shield color="var(--primary)" size={20} />;
    case 'graduation':
      return <GraduationCap color="var(--primary)" size={20} />;
  }
}

export default function Home() {
  const [selectedEventId, setSelectedEventId] = useState<EventId | null>(null);
  const activeEvent = selectedEventId ? EVENTS[selectedEventId] : null;

  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginCpf, setLoginCpf] = useState('');

  // Opcionais selecionados na Home (apenas Seminário Nacional)
  const [includeKit, setIncludeKit] = useState(false);
  const [includeBuffet, setIncludeBuffet] = useState(false);

  // Galeria de Fotos do Kit
  const [activeKitIndex, setActiveKitIndex] = useState(0);
  const kitImages = [
    { src: '/kit-vip/Asset 1.png', title: 'Kit Oficial Completo 30 Anos', desc: 'Conjunto comemorativo oficial de alto padrão' },
    { src: '/kit-vip/Asset 2.png', title: 'Caderno Moleskine & Caneta', desc: 'Acabamento premium exclusivo' },
    { src: '/kit-vip/Asset 3.png', title: 'Caneca Institucional 30 Anos', desc: 'Porcelana nobre comemorativa' },
    { src: '/kit-vip/Asset 4.png', title: 'Botton Metálico Oficial', desc: 'Insígnia dourada de distinção' },
    { src: '/kit-vip/Asset 5.png', title: 'Chaveiro Oficial em Metal', desc: 'Metal dourado gravado a laser' },
    { src: '/kit-vip/Asset 6.png', title: 'Suporte de Celular', desc: 'Design ergonômico institucional' },
    { src: '/kit-vip/Asset 7.png', title: 'Cordão & Crachá Especial', desc: 'Crachá de gala e cordão personalizado' }
  ];

  // Galeria de Fotos do Local (Versá Restaurante & Eventos)
  const [activeVenueIndex, setActiveVenueIndex] = useState(0);
  const venueImages = [
    {
      src: '/versa-salao-1.jpg',
      title: 'Salão Nobre do Evento — Versá',
      desc: 'Salão climatizado de alto padrão, equipado com mesas redondas, acústica profissional e iluminação cênica'
    },
    {
      src: '/versa-foyer.jpg',
      title: 'Foyer Nobre de Recepção & Credenciamento',
      desc: 'Espaço amplo para recepção solene, entrega de credenciais, certificados e networking institucional'
    },
    {
      src: '/versa-salao-2.jpg',
      title: 'Ambiente Panorâmico & Mesas do Seminário',
      desc: 'Infraestrutura completa com visão privilegiada do palco oficial e conforto térmico de última geração'
    },
    {
      src: '/versa-salao-3.jpg',
      title: 'Espaço Corporativo & Estações de Café',
      desc: 'Amplo espaço corporativo com estações permanentes de água mineral e café quente durante todo o dia'
    }
  ];

  // Auto-play suave dos carrosséis
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveKitIndex(prev => (prev + 1) % kitImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [kitImages.length]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveVenueIndex(prev => (prev + 1) % venueImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [venueImages.length]);

  const [buyerName, setBuyerName] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [buyerCpf, setBuyerCpf] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerPassword, setBuyerPassword] = useState('');
  const [cpfExists, setCpfExists] = useState(false);
  const [checkingCpf, setCheckingCpf] = useState(false);

  const handleSelectEvent = (eventId: EventId) => {
    setSelectedEventId(eventId);
    if (!EVENTS[eventId].hasOptionals) {
      setIncludeKit(false);
      setIncludeBuffet(false);
    }
    setTimeout(() => {
      document.getElementById('detalhes-evento')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 80);
  };

  // Preços dinâmicos conforme evento selecionado
  const effectiveKit = Boolean(activeEvent?.hasOptionals && includeKit);
  const effectiveBuffet = Boolean(activeEvent?.hasOptionals && includeBuffet);
  const totalPixPreview = activeEvent
    ? activeEvent.pixPrice + (effectiveKit ? KIT_PRICE : 0) + (effectiveBuffet ? BUFFET_PRICE : 0)
    : 0;
  const totalCardPreview = activeEvent
    ? activeEvent.cardPrice + (effectiveKit ? KIT_PRICE : 0) + (effectiveBuffet ? BUFFET_PRICE : 0)
    : 0;
  const cardInstallmentValue = activeEvent
    ? (totalCardPreview / activeEvent.maxInstallments).toFixed(2).replace('.', ',')
    : '0,00';

  // Verificar se CPF já tem cadastro ao digitar/sair do campo
  const handleCpfBlur = async () => {
    const cleanCpf = buyerCpf.replace(/\D/g, '');
    if (cleanCpf.length === 11) {
      setCheckingCpf(true);
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 2500);

      try {
        const res = await fetch('/api/check-cpf', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ cpf: cleanCpf }),
          signal: controller.signal
        });
        clearTimeout(timeoutId);

        if (res.ok) {
          const data = await res.json();
          if (data.exists) {
            setCpfExists(true);
            if (data.user) {
              if (!buyerName) setBuyerName(data.user.name || '');
              if (!buyerEmail) setBuyerEmail(data.user.email || '');
              if (!buyerPhone) setBuyerPhone(data.user.phone || '');
            }
          } else {
            setCpfExists(false);
          }
        }
      } catch (e) {
        console.warn('Verificação de CPF ignorada ou timeout:', e);
      } finally {
        clearTimeout(timeoutId);
        setCheckingCpf(false);
      }
    }
  };

  const handleStepToSelectTickets = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEventId || !activeEvent) return;
    const data = {
      eventId: selectedEventId,
      name: buyerName,
      email: buyerEmail,
      cpf: buyerCpf,
      phone: buyerPhone,
      password: buyerPassword,
      ticketType: activeEvent.ticketTypePrefix,
      hasKit: effectiveKit,
      hasBuffet: effectiveBuffet
    };

    try {
      sessionStorage.setItem('tjaem_buyer_data', JSON.stringify(data));
    } catch (err) {
      console.warn('Erro ao salvar no sessionStorage:', err);
    }

    window.location.href = '/selecionar-ingressos';
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginLoading(true);

    try {
      const formData = new FormData(e.target as HTMLFormElement);
      const data = Object.fromEntries(formData.entries());

      const res = await fetch('/api/auth-ticket', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });

      const result = await res.json();

      if (res.ok && result.success) {
        window.location.href = `/sucesso/${result.paymentId || result.ticketId}`;
      } else {
        alert(`${result.error}${result.details ? ': ' + result.details : ''}`);
      }
    } catch {
      alert('Erro de conexão.');
    } finally {
      setLoginLoading(false);
    }
  };

  return (
    <>
      <main className="container" style={{ paddingBottom: '5rem', overflow: 'hidden' }}>
        <header className="flex flex-col items-center justify-center text-center hero-section animate-fade-up" style={{ padding: '3.5rem 0 3rem' }}>

          {/* Logos Institucionais (2 Logos Lado a Lado) */}
          <div
            className="flex gap-4 items-center justify-center animate-fade-in delay-100 mobile-col"
            style={{ marginBottom: '2.2rem', width: '100%', maxWidth: '580px' }}
          >
            <div
              className="glass-panel flex items-center justify-center"
              style={{ flex: 1, padding: '1rem', borderRadius: '18px', minHeight: '110px' }}
            >
              <img
                src="/logo-tjaem.png"
                alt="Logo TJAEM Brasil"
                style={{ height: '85px', objectFit: 'contain' }}
              />
            </div>

            <div style={{ color: 'var(--primary)', opacity: 0.5 }} className="hidden-mobile">
              <span style={{ fontSize: '1.25rem' }}>&</span>
            </div>

            <div
              className="flex items-center justify-center"
              style={{
                flex: 1,
                padding: '1.2rem 1.6rem',
                borderRadius: '18px',
                background: '#ffffff',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.35)',
                minHeight: '110px'
              }}
            >
              <img
                src="/logo-cameb.png"
                alt="Logo CAMEB Brasil"
                style={{ height: '70px', maxWidth: '100%', objectFit: 'contain' }}
              />
            </div>
          </div>

          <p style={{ textTransform: 'uppercase', letterSpacing: '3.5px', marginBottom: '0.8rem', color: 'rgba(255,255,255,0.75)', fontWeight: 700, fontSize: '0.85rem' }}>
            Portal de Eventos Oficiais • TJAEM & CAMEB Brasil
          </p>

          {/* ======================================================== */}
          {/* SELETOR PRINCIPAL: 2 BLOCOS DE EVENTOS */}
          {/* ======================================================== */}
          <div
            className="grid grid-cols-2 gap-5 mobile-col animate-fade-up delay-150"
            style={{ width: '100%', maxWidth: '850px', marginBottom: '2.5rem' }}
          >
            {EVENT_LIST.map((ev, idx) => {
              const isSelected = selectedEventId === ev.id;
              return (
                <button
                  key={ev.id}
                  type="button"
                  onClick={() => handleSelectEvent(ev.id)}
                  style={{
                    textAlign: 'left',
                    padding: '1.6rem 1.5rem',
                    borderRadius: '18px',
                    cursor: 'pointer',
                    transition: 'all 0.25s ease',
                    border: isSelected
                      ? '2px solid var(--primary)'
                      : '1px solid rgba(255, 255, 255, 0.16)',
                    background: isSelected
                      ? 'linear-gradient(135deg, rgba(223, 186, 82, 0.2), rgba(4, 8, 18, 0.94))'
                      : 'rgba(10, 15, 30, 0.65)',
                    boxShadow: isSelected
                      ? '0 0 32px rgba(223, 186, 82, 0.28)'
                      : '0 6px 20px rgba(0, 0, 0, 0.3)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                    gap: '0.9rem',
                    color: '#fff',
                  }}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2" style={{ marginBottom: '0.75rem' }}>
                      <span
                        style={{
                          fontSize: '0.72rem',
                          fontWeight: 800,
                          letterSpacing: '1px',
                          textTransform: 'uppercase',
                          padding: '0.25rem 0.7rem',
                          borderRadius: '20px',
                          background: idx === 0
                            ? 'linear-gradient(135deg, var(--primary), var(--primary-hover))'
                            : 'rgba(223, 186, 82, 0.16)',
                          color: idx === 0 ? '#040812' : '#ffeca8',
                          border: idx === 0 ? 'none' : '1px solid rgba(223, 186, 82, 0.45)',
                        }}
                      >
                        {ev.cardTag}
                      </span>

                      <span
                        style={{
                          fontSize: '0.74rem',
                          fontWeight: 700,
                          color: isSelected ? '#4ade80' : 'rgba(255,255,255,0.55)',
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.3rem',
                        }}
                      >
                        {isSelected ? '✓ Evento Selecionado' : 'Selecionar →'}
                      </span>
                    </div>

                    <h2
                      style={{
                        fontSize: '1.3rem',
                        fontWeight: 800,
                        color: '#fff',
                        margin: '0 0 0.4rem',
                        lineHeight: 1.25,
                      }}
                    >
                      {ev.shortTitle}
                    </h2>

                    <p
                      style={{
                        margin: 0,
                        fontSize: '0.86rem',
                        color: 'rgba(255,255,255,0.75)',
                        lineHeight: 1.45,
                      }}
                    >
                      {ev.dateShort} • {ev.venueShort}
                    </p>
                  </div>

                  <div
                    style={{
                      borderTop: '1px solid rgba(255,255,255,0.1)',
                      paddingTop: '0.8rem',
                      display: 'flex',
                      alignItems: 'baseline',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                    }}
                  >
                    <div>
                      <span style={{ fontSize: '1.45rem', fontWeight: 900, color: 'var(--primary)' }}>
                        R$ {ev.pixPrice.toFixed(2).replace('.', ',')}
                      </span>
                      <span style={{ fontSize: '0.78rem', color: '#4ade80', fontWeight: 700, marginLeft: '0.35rem' }}>
                        PIX
                      </span>
                    </div>
                    <span style={{ fontSize: '0.78rem', color: '#ffeca8', fontWeight: 600 }}>
                      {ev.pixPrice === ev.cardPrice
                        ? `ou ${ev.maxInstallments}x de R$ ${(ev.cardPrice / ev.maxInstallments).toFixed(2).replace('.', ',')} s/ juros`
                        : `Cartão R$ ${ev.cardPrice.toFixed(2).replace('.', ',')} (${ev.maxInstallments}x)`}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>

          {!activeEvent && (
            <div className="animate-fade-up delay-200" style={{ marginTop: '0.25rem' }}>
              <button
                onClick={() => setLoginModalOpen(true)}
                className="btn-secondary"
                style={{
                  padding: '0.9rem 1.8rem',
                  fontSize: '0.98rem',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.65rem',
                  whiteSpace: 'nowrap'
                }}
              >
                <Ticket size={18} style={{ flexShrink: 0 }} />
                <span>Acessar Meu Ingresso</span>
              </button>
            </div>
          )}

          {/* ======================================================== */}
          {/* HERO DINÂMICO DO EVENTO SELECIONADO */}
          {/* ======================================================== */}
          {activeEvent && (
            <div id="detalhes-evento" className="w-full flex flex-col items-center animate-fade-up" style={{ marginTop: '0.5rem' }}>
              <p style={{ textTransform: 'uppercase', letterSpacing: '3px', marginBottom: '0.8rem', color: 'var(--primary)', fontWeight: 700, fontSize: '0.85rem' }}>
                {activeEvent.badge}
              </p>
          <h1 className="gold-gradient-text animate-fade-in delay-100" style={{ fontSize: '2.9rem', marginBottom: '0.7rem', lineHeight: '1.15', letterSpacing: '0.5px', maxWidth: '880px' }}>
            {activeEvent.title}
          </h1>
          <h2 className="animate-fade-in delay-200" style={{ fontSize: '1.5rem', marginBottom: '1.2rem', fontWeight: 600, letterSpacing: '0.3px', color: '#fff', maxWidth: '850px' }}>
            {activeEvent.subtitle}
          </h2>
          <div className="animate-fade-in delay-300" style={{ maxWidth: '820px', margin: '0 auto 2rem', lineHeight: 1.75 }}>
            <p style={{ fontSize: '1.05rem', color: 'rgba(255,255,255,0.88)', margin: '0 auto' }}>
              {activeEvent.description}
            </p>
          </div>

          {/* Data e Local Oficiais do Evento Selecionado */}
          <div className="flex gap-6 items-center justify-center mobile-col animate-fade-up delay-300" style={{ marginBottom: '2.2rem', width: '100%', maxWidth: '850px' }}>
            <div className="glass-panel flex flex-col items-center justify-center text-center" style={{ flex: 1, padding: '1.8rem 1.4rem', border: '1px solid rgba(223, 186, 82, 0.35)' }}>
              <Calendar color="var(--primary)" size={36} style={{ marginBottom: '1rem' }} />
              <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--primary)', fontWeight: 700 }}>Data Oficial</span>
              <strong style={{ fontSize: '1.35rem', marginTop: '0.2rem', color: '#fff' }}>{activeEvent.dateLabel}</strong>
              <p style={{ margin: '0.4rem 0 0', fontSize: '0.95rem', color: '#ffeca8', fontWeight: 600 }}>{activeEvent.timeLabel}</p>
            </div>
            <div className="glass-panel flex flex-col items-center justify-center text-center" style={{ flex: 1, padding: '1.8rem 1.4rem', border: '1px solid rgba(223, 186, 82, 0.35)' }}>
              <MapPin color="var(--primary)" size={36} style={{ marginBottom: '1rem' }} />
              <span style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--primary)', fontWeight: 700 }}>Local do Evento</span>
              <strong style={{ fontSize: '1.3rem', marginTop: '0.2rem', color: '#fff' }}>{activeEvent.venueName}</strong>
              <p style={{ margin: '0.4rem 0 0', fontSize: '0.88rem', color: 'rgba(255,255,255,0.85)' }}>
                {activeEvent.address}
              </p>
            </div>
          </div>

          {/* Destaque das Facilidades Inclusas */}
          <div
            className="flex flex-wrap items-center justify-center gap-4 animate-fade-up delay-350"
            style={{ width: '100%', maxWidth: '850px', marginBottom: '2.2rem' }}
          >
            <div style={{ background: 'rgba(223, 186, 82, 0.12)', border: '1px solid var(--primary)', borderRadius: '30px', padding: '0.6rem 1.4rem', display: 'inline-flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: '#ffeca8', fontWeight: 600 }}>
              <Droplets size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
              <span>Água e Café Quente à vontade o dia todo</span>
            </div>
            <div style={{ background: 'rgba(255, 255, 255, 0.08)', border: '1px solid rgba(255, 255, 255, 0.2)', borderRadius: '30px', padding: '0.6rem 1.4rem', display: 'inline-flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', color: '#fff', fontWeight: 600 }}>
              <CreditCard size={18} color="var(--primary)" style={{ flexShrink: 0 }} />
              <span>Até {activeEvent.maxInstallments}x sem Juros no Cartão ou PIX</span>
            </div>
          </div>

          {/* Palestrantes e Mesa Diretora (Exibidos para o Seminário Nacional) */}
          {selectedEventId === 'seminario-30-anos' && (
            <>
              <div className="glass-panel animate-fade-up delay-400" style={{ width: '100%', maxWidth: '850px', marginBottom: '2.5rem', padding: '2rem' }}>
                <h3 style={{ fontSize: '1.6rem', marginBottom: '1.8rem', textAlign: 'center', display: 'inline-block', borderBottom: '2px solid var(--primary)', paddingBottom: '0.4rem' }}>
                  Palestrantes Oficiais
                </h3>

                <div className="grid grid-cols-3 gap-6 mobile-col" style={{ marginTop: '0.5rem' }}>
                  <div style={{ padding: '1.2rem', borderRadius: '14px', background: 'rgba(223, 186, 82, 0.08)', border: '1px solid rgba(223, 186, 82, 0.3)', textAlign: 'center' }}>
                    <div className="icon-badge" style={{ width: '44px', height: '44px', margin: '0 auto 0.8rem' }}>
                      <Mic color="var(--primary)" size={22} />
                    </div>
                    <p style={{ margin: 0, color: 'var(--primary)', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '1px', fontWeight: 600 }}>Palestrante</p>
                    <strong style={{ fontSize: '1.2rem', color: '#fff', display: 'block', marginTop: '0.3rem' }}>Dr. Thiago Borges</strong>
                    <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.3rem', display: 'block' }}>Árbitro e Doutorando em Processo</span>
                  </div>

                  <div style={{ padding: '1.2rem', borderRadius: '14px', background: 'rgba(223, 186, 82, 0.08)', border: '1px solid rgba(223, 186, 82, 0.3)', textAlign: 'center' }}>
                    <div className="icon-badge" style={{ width: '44px', height: '44px', margin: '0 auto 0.8rem' }}>
                      <Mic color="var(--primary)" size={22} />
                    </div>
                    <p style={{ margin: 0, color: 'var(--primary)', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '1px', fontWeight: 600 }}>Palestrante</p>
                    <strong style={{ fontSize: '1.2rem', color: '#fff', display: 'block', marginTop: '0.3rem' }}>Dra. Liciane Matoso</strong>
                    <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.3rem', display: 'block' }}>Especialista em Mediação Civil</span>
                  </div>

                  <div style={{ padding: '1.2rem', borderRadius: '14px', background: 'rgba(223, 186, 82, 0.08)', border: '1px solid rgba(223, 186, 82, 0.3)', textAlign: 'center' }}>
                    <div className="icon-badge" style={{ width: '44px', height: '44px', margin: '0 auto 0.8rem' }}>
                      <Mic color="var(--primary)" size={22} />
                    </div>
                    <p style={{ margin: 0, color: 'var(--primary)', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '1px', fontWeight: 600 }}>Palestrante</p>
                    <strong style={{ fontSize: '1.2rem', color: '#fff', display: 'block', marginTop: '0.3rem' }}>Dr. Danilo Ribeiro</strong>
                    <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)', marginTop: '0.3rem', display: 'block' }}>Jurista em Arbitragem e Agronegócio</span>
                  </div>
                </div>
              </div>

              <div className="glass-panel animate-fade-up delay-400" style={{ width: '100%', maxWidth: '850px', marginBottom: '2.5rem', padding: '2.2rem' }}>
                <h3 style={{ fontSize: '1.6rem', marginBottom: '0.4rem', textAlign: 'center', display: 'inline-block', borderBottom: '2px solid var(--primary)', paddingBottom: '0.4rem' }}>
                  Mesa Diretora
                </h3>
                <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', marginBottom: '1.8rem', textAlign: 'center' }}>
                  Composição solene da Mesa Diretora com a Presidência e 10 Convidados Especiais de Honra.
                </p>

                <div style={{
                  background: 'linear-gradient(135deg, rgba(223, 186, 82, 0.22), rgba(4, 8, 18, 0.85))',
                  border: '2px solid var(--primary)',
                  borderRadius: '16px',
                  padding: '1.8rem 1.5rem',
                  textAlign: 'center',
                  boxShadow: '0 4px 20px rgba(223, 186, 82, 0.2)'
                }}>
                  <span style={{ color: 'var(--primary)', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '2px', fontWeight: 800 }}>
                    ★ Presidente da Mesa Diretora
                  </span>
                  <strong style={{ fontSize: '1.65rem', color: '#fff', display: 'block', marginTop: '0.35rem' }}>
                    Luís Gonçalves Matoso
                  </strong>
                  <p style={{ margin: '0.3rem 0 0.8rem', fontSize: '0.95rem', color: '#ffeca8', fontWeight: 500 }}>
                    Presidente CAMEB & TJAEM Brasil
                  </p>
                  <div style={{
                    display: 'inline-block',
                    background: 'rgba(0, 0, 0, 0.4)',
                    border: '1px solid rgba(223, 186, 82, 0.3)',
                    borderRadius: '20px',
                    padding: '0.4rem 1.2rem',
                    fontSize: '0.85rem',
                    color: 'rgba(255, 255, 255, 0.85)'
                  }}>
                    Acompanhado por <strong>10 Convidados Especiais de Honra</strong> na solenidade oficial
                  </div>
                </div>
              </div>
            </>
          )}

          {/* Botões alinhados com espaçamento generoso */}
          <div className="flex gap-6 mobile-col animate-fade-up delay-400" style={{ width: '100%', maxWidth: '850px', justifyContent: 'center', marginTop: '0.5rem' }}>
            <Link
              href="#ingresso-unico"
              className="btn-primary"
              style={{
                flex: 1,
                padding: '1.05rem 2rem',
                fontSize: '1.05rem',
                whiteSpace: 'nowrap',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center'
              }}
            >
              Garantir Ingresso (R$ {activeEvent.pixPrice.toFixed(0)} no PIX)
            </Link>
            <button
              onClick={() => setLoginModalOpen(true)}
              className="btn-secondary"
              style={{
                flex: 1,
                padding: '1.05rem 1.8rem',
                fontSize: '1.05rem',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                whiteSpace: 'nowrap'
              }}
            >
              <Ticket size={20} style={{ flexShrink: 0 }} />
              <span>Acessar Meu Ingresso</span>
            </button>
          </div>
            </div>
          )}
        </header>

        {activeEvent && (
          <>
        {/* ======================================================== */}
        {/* SEÇÃO DE PROGRAMAÇÃO SUGERIDA (09h às 18h) */}
        {/* ======================================================== */}
        <section className="glass-panel animate-fade-up delay-200" style={{
          maxWidth: '850px',
          margin: '0 auto 3rem',
          padding: '2.2rem',
          border: '1px solid rgba(223, 186, 82, 0.35)',
        }}>
          <div style={{ textAlign: 'center', marginBottom: '1.8rem' }}>
            <span style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--primary)', fontWeight: 800 }}>
              Cronograma Completo
            </span>
            <h3 style={{ fontSize: '1.9rem', color: '#fff', margin: '0.3rem 0 0.4rem' }}>
              Programação Sugerida (09h às 18h)
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem', margin: 0 }}>
              {activeEvent.shortTitle} • {activeEvent.dateLabel}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {activeEvent.schedule.map((item) => (
              <div
                key={item.time}
                style={{
                  display: 'flex',
                  gap: '1.2rem',
                  alignItems: 'flex-start',
                  padding: '1rem 1.2rem',
                  borderRadius: '12px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.08)',
                }}
                className="mobile-col"
              >
                <div
                  style={{
                    minWidth: '140px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    color: 'var(--primary)',
                    fontWeight: 800,
                    fontSize: '0.9rem',
                    flexShrink: 0,
                  }}
                >
                  <Clock size={16} />
                  <span>{item.time}</span>
                </div>
                <div>
                  <strong style={{ color: '#fff', fontSize: '1rem', display: 'block', marginBottom: '0.2rem' }}>
                    {item.activity}
                  </strong>
                  <span style={{ color: 'rgba(255,255,255,0.75)', fontSize: '0.88rem', lineHeight: 1.45 }}>
                    {item.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ======================================================== */}
        {/* SEÇÃO DO LOCAL DO EVENTO (DINÂMICO POR EVENTO) */}
        {/* ======================================================== */}
        <section className="glass-panel animate-fade-up delay-200" style={{
          maxWidth: '850px',
          margin: '0 auto 3rem',
          padding: '2.5rem',
          border: '1px solid rgba(223, 186, 82, 0.4)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.5)'
        }}>
          <div style={{ textAlign: 'center', marginBottom: '1.8rem' }}>
            <span style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--primary)', fontWeight: 800 }}>
              Local & Infraestrutura
            </span>
            <h3 style={{ fontSize: '2rem', color: '#fff', margin: '0.3rem 0 0.6rem' }}>
              {activeEvent.venueName}
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1rem', maxWidth: '680px', margin: '0 auto' }}>
              {selectedEventId === 'juiz-arbitral'
                ? 'Estrutura executiva na Asa Norte com auditório climatizado, salas de treinamento equipadas e recepção dedicada para credenciamento.'
                : 'Um dos complexos corporativos e gastronômicos mais modernos do Distrito Federal, com mais de 6.400 m² distribuídos em 4 pavimentos no Núcleo Bandeirante.'}
            </p>
          </div>

          {/* Showcase de Fotos do Versá (exibido para o Seminário) */}
          {selectedEventId === 'seminario-30-anos' && (
            <div style={{
              background: 'rgba(0,0,0,0.55)',
              border: '1px solid rgba(223, 186, 82, 0.3)',
              borderRadius: '16px',
              padding: '1.2rem',
              marginBottom: '1.8rem',
              position: 'relative'
            }}>
              <div className="flex items-center justify-between" style={{ marginBottom: '0.8rem' }}>
                <strong style={{ fontSize: '1.05rem', color: '#ffeca8' }}>
                  {venueImages[activeVenueIndex].title}
                </strong>
                <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)' }}>
                  {activeVenueIndex + 1} de {venueImages.length}
                </span>
              </div>

              <div style={{
                position: 'relative',
                width: '100%',
                height: '340px',
                borderRadius: '14px',
                overflow: 'hidden',
                background: '#040812',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <img
                  src={venueImages[activeVenueIndex].src}
                  alt={venueImages[activeVenueIndex].title}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'opacity 0.4s ease'
                  }}
                />

                <button
                  type="button"
                  onClick={() => setActiveVenueIndex(prev => (prev === 0 ? venueImages.length - 1 : prev - 1))}
                  style={{
                    position: 'absolute',
                    left: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(0,0,0,0.7)',
                    border: '1px solid var(--primary)',
                    borderRadius: '50%',
                    width: '38px',
                    height: '38px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)',
                    cursor: 'pointer',
                    zIndex: 2
                  }}
                  aria-label="Foto anterior"
                >
                  <ChevronLeft size={22} />
                </button>

                <button
                  type="button"
                  onClick={() => setActiveVenueIndex(prev => (prev === venueImages.length - 1 ? 0 : prev + 1))}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'rgba(0,0,0,0.7)',
                    border: '1px solid var(--primary)',
                    borderRadius: '50%',
                    width: '38px',
                    height: '38px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--primary)',
                    cursor: 'pointer',
                    zIndex: 2
                  }}
                  aria-label="Próxima foto"
                >
                  <ChevronRight size={22} />
                </button>

                <div style={{
                  position: 'absolute',
                  bottom: 0,
                  left: 0,
                  right: 0,
                  background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 100%)',
                  padding: '1.2rem 1.2rem 0.8rem',
                  color: '#fff',
                  fontSize: '0.9rem'
                }}>
                  {venueImages[activeVenueIndex].desc}
                </div>
              </div>

              <div className="flex gap-2 justify-center flex-wrap" style={{ marginTop: '0.9rem' }}>
                {venueImages.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setActiveVenueIndex(idx)}
                    style={{
                      width: '65px',
                      height: '50px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      border: activeVenueIndex === idx ? '2px solid var(--primary)' : '1px solid rgba(255,255,255,0.2)',
                      opacity: activeVenueIndex === idx ? 1 : 0.6,
                      padding: 0,
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <img src={img.src} alt={img.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Dados de Endereço e Comodidades */}
          <div className="grid grid-cols-2 gap-4 mobile-col" style={{ marginBottom: '1.6rem' }}>
            <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '1.25rem', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--primary)', marginBottom: '0.6rem', fontWeight: 700, fontSize: '0.95rem' }}>
                <MapPin size={20} style={{ flexShrink: 0 }} />
                <span>Endereço Completo</span>
              </div>
              <strong style={{ color: '#fff', fontSize: '1.05rem', display: 'block' }}>
                {activeEvent.address}
              </strong>
              <p style={{ margin: '0.3rem 0 0', color: 'rgba(255,255,255,0.7)', fontSize: '0.88rem' }}>
                {activeEvent.addressComplement}
              </p>
              {activeEvent.whatsapp && (
                <p style={{ margin: '0.6rem 0 0', color: '#ffeca8', fontSize: '0.88rem', fontWeight: 600 }}>
                  Plantão / WhatsApp do Espaço: {activeEvent.whatsapp}
                </p>
              )}
            </div>

            <div style={{ background: 'rgba(255,255,255,0.04)', borderRadius: '12px', padding: '1.25rem', border: '1px solid rgba(255,255,255,0.08)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'var(--primary)', marginBottom: '0.6rem', fontWeight: 700, fontSize: '0.95rem' }}>
                <Sparkles size={20} style={{ flexShrink: 0 }} />
                <span>Estrutura & Comodidades</span>
              </div>
              <ul style={{ margin: 0, paddingLeft: '1.2rem', color: 'rgba(255,255,255,0.85)', fontSize: '0.85rem', lineHeight: 1.6 }}>
                {activeEvent.infrastructure.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Botões de Rota no Google Maps e Waze */}
          <div className="flex gap-4 mobile-col justify-center">
            <a
              href={activeEvent.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
              style={{ flex: 1, padding: '0.95rem 1.4rem', fontSize: '0.95rem', gap: '0.75rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <Navigation size={18} style={{ flexShrink: 0 }} />
              <span>Ver no Google Maps</span>
            </a>
            <a
              href={activeEvent.wazeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
              style={{ flex: 1, padding: '0.95rem 1.4rem', fontSize: '0.95rem', gap: '0.75rem', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
            >
              <ExternalLink size={18} style={{ flexShrink: 0 }} />
              <span>Abrir no Waze</span>
            </a>
          </div>
        </section>

        {/* ======================================================== */}
        {/* CARD PRINCIPAL: INGRESSO DO EVENTO SELECIONADO */}
        {/* ======================================================== */}
        <div id="ingresso-unico" style={{ maxWidth: '850px', margin: '0 auto 2.5rem' }}>
          <div
            className="glass-panel animate-fade-up"
            style={{
              border: '2px solid var(--primary)',
              background: 'linear-gradient(to bottom right, rgba(223, 186, 82, 0.16), rgba(4, 8, 18, 0.96))',
              boxShadow: '0 0 50px rgba(223, 186, 82, 0.28)',
              padding: '2.5rem',
              borderRadius: '20px',
              position: 'relative'
            }}
          >
            <div className="flex items-center justify-between mobile-col gap-3" style={{ marginBottom: '1.2rem' }}>
              <div className="flex items-center gap-2">
                <span style={{
                  background: 'linear-gradient(135deg, var(--primary), var(--primary-hover))',
                  color: '#040812',
                  fontSize: '0.78rem',
                  fontWeight: 900,
                  letterSpacing: '1.5px',
                  textTransform: 'uppercase',
                  padding: '0.3rem 0.9rem',
                  borderRadius: '20px'
                }}>
                  ★ INGRESSO OFICIAL
                </span>
                <span style={{
                  background: 'rgba(74, 222, 128, 0.15)',
                  border: '1px solid #4ade80',
                  color: '#4ade80',
                  fontSize: '0.78rem',
                  fontWeight: 700,
                  padding: '0.3rem 0.8rem',
                  borderRadius: '20px'
                }}>
                  {selectedEventId === 'juiz-arbitral' ? 'Valor Único' : 'Lote Promocional'}
                </span>
              </div>
              <span style={{ fontSize: '0.9rem', color: '#ffeca8', fontWeight: 600 }}>
                {activeEvent.dateShort}
              </span>
            </div>

            <div className="flex items-baseline justify-between mobile-col gap-4" style={{ marginBottom: '1.5rem', borderBottom: '1px solid rgba(223, 186, 82, 0.25)', paddingBottom: '1.5rem' }}>
              <div>
                <h3 style={{ fontSize: '2.1rem', color: '#fff', margin: 0, lineHeight: 1.2 }}>
                  {activeEvent.shortTitle}
                </h3>
                <p style={{ margin: '0.4rem 0 0', color: 'rgba(255,255,255,0.75)', fontSize: '1rem' }}>
                  {activeEvent.subtitle}
                </p>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'flex-end', gap: '0.4rem' }}>
                  <span style={{ fontSize: '1.1rem', color: '#4ade80', fontWeight: 800 }}>PIX:</span>
                  <div style={{ fontSize: '2.8rem', fontWeight: 900, color: 'var(--primary)', lineHeight: 1 }}>
                    R$ {activeEvent.pixPrice.toFixed(2).replace('.', ',')}
                  </div>
                </div>
                <span style={{ fontSize: '0.95rem', color: '#ffeca8', fontWeight: 700, display: 'block', marginTop: '0.4rem' }}>
                  {activeEvent.pixPrice === activeEvent.cardPrice
                    ? `ou em até ${activeEvent.maxInstallments}x de R$ ${(activeEvent.cardPrice / activeEvent.maxInstallments).toFixed(2).replace('.', ',')} sem juros no Cartão`
                    : `ou R$ ${activeEvent.cardPrice.toFixed(2).replace('.', ',')} em até ${activeEvent.maxInstallments}x de R$ ${(activeEvent.cardPrice / activeEvent.maxInstallments).toFixed(2).replace('.', ',')} sem juros`}
                </span>
              </div>
            </div>

            {/* O QUE ESTÁ INCLUSO NO INGRESSO */}
            <div style={{ marginBottom: '1.8rem' }}>
              <span style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'var(--primary)', fontWeight: 800, display: 'block', marginBottom: '1rem' }}>
                Itens Inclusos no seu Ingresso:
              </span>

              <div className="grid grid-cols-2 gap-6 mobile-col">
                {activeEvent.included.map((item) => (
                  <div key={item.title} style={{ display: 'flex', alignItems: 'flex-start', gap: '1.1rem' }}>
                    <div className="icon-badge" style={{ width: '40px', height: '40px', flexShrink: 0, marginRight: '0.35rem' }}>
                      {renderIncludedIcon(item.icon)}
                    </div>
                    <div>
                      <strong style={{ color: '#fff', fontSize: '1rem', display: 'block', marginBottom: '0.2rem' }}>
                        {item.title}
                      </strong>
                      <span style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.85rem', lineHeight: 1.4, display: 'block' }}>
                        {item.description}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <Link
              href="#comprar"
              className="btn-primary btn-full"
              style={{ padding: '1.2rem', fontSize: '1.15rem', textAlign: 'center', justifyContent: 'center' }}
            >
              Garantir Minha Vaga — R$ {activeEvent.pixPrice.toFixed(0)} no PIX (ou até {activeEvent.maxInstallments}x sem Juros)
            </Link>
          </div>
        </div>

        {/* ======================================================== */}
        {/* SEÇÃO DE OPCIONAIS A PARTE (APENAS SEMINÁRIO NACIONAL) */}
        {/* ======================================================== */}
        {activeEvent.hasOptionals && (
          <div style={{ maxWidth: '850px', margin: '0 auto 3rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '1.8rem' }}>
              <span style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--primary)', fontWeight: 800 }}>
                Personalize sua Experiência
              </span>
              <h3 style={{ fontSize: '2rem', color: '#fff', margin: '0.3rem 0 0.5rem' }}>
                Opcionais Disponíveis à Parte
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem' }}>
                Você pode adicionar o Kit Oficial e o Almoço Buffet Completo durante a sua inscrição.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 mobile-col">

              {/* OPCIONAL 1: KIT OFICIAL COMEMORATIVO (R$ 109,90) */}
              <div
                className="glass-panel"
                style={{
                  padding: '1.8rem',
                  border: includeKit ? '2px solid var(--primary)' : '1px solid rgba(223, 186, 82, 0.3)',
                  background: includeKit ? 'linear-gradient(to bottom right, rgba(223, 186, 82, 0.18), rgba(4, 8, 18, 0.95))' : 'var(--glass-bg)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s ease'
                }}
              >
                <div>
                  <div className="flex items-center justify-between" style={{ marginBottom: '0.8rem' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1.2px', color: '#ffeca8', fontWeight: 800 }}>
                      Opcional à Parte
                    </span>
                    <span style={{
                      background: 'rgba(223, 186, 82, 0.2)',
                      border: '1px solid var(--primary)',
                      color: '#ffeca8',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '0.2rem 0.6rem',
                      borderRadius: '20px'
                    }}>
                      Colecionador
                    </span>
                  </div>

                  <h4 style={{ fontSize: '1.45rem', color: '#fff', marginBottom: '0.3rem' }}>
                    Kit Oficial 30 Anos
                  </h4>
                  <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.8rem', lineHeight: 1 }}>
                    R$ 109,90
                  </div>

                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)', marginBottom: '1.2rem' }}>
                    Conjunto comemorativo oficial de alto padrão com peças personalizadas:
                  </p>

                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.2rem', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.88rem' }}>
                    <li className="flex items-center gap-3">
                      <Check size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>Caderno Moleskine com caneta luxo</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>Caneca de porcelana comemorativa 30 anos</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>Botton metálico oficial esmaltado</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>Chaveiro comemorativo em metal dourado</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>Suporte anatômico de celular</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>Cordão VIP e crachá comemorativo</span>
                    </li>
                  </ul>

                  <div style={{
                    background: 'rgba(0,0,0,0.4)',
                    borderRadius: '12px',
                    padding: '0.8rem',
                    border: '1px solid rgba(255,255,255,0.1)',
                    marginBottom: '1rem',
                    textAlign: 'center'
                  }}>
                    <div style={{ height: '140px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <img
                        src={kitImages[activeKitIndex].src}
                        alt={kitImages[activeKitIndex].title}
                        style={{ maxHeight: '130px', maxWidth: '85%', objectFit: 'contain' }}
                      />
                    </div>
                    <span style={{ fontSize: '0.78rem', color: '#ffeca8', fontWeight: 600, display: 'block', marginTop: '0.4rem' }}>
                      {kitImages[activeKitIndex].title}
                    </span>
                  </div>
                </div>

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.6rem',
                    padding: '0.85rem',
                    borderRadius: '10px',
                    background: includeKit ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                    color: includeKit ? '#000' : '#fff',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    userSelect: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <input
                    type="checkbox"
                    checked={includeKit}
                    onChange={(e) => setIncludeKit(e.target.checked)}
                    style={{ width: '18px', height: '18px', accentColor: '#000', cursor: 'pointer' }}
                  />
                  {includeKit ? '✓ Kit 30 Anos Adicionado' : '+ Adicionar Kit (+ R$ 109,90)'}
                </label>
              </div>

              {/* OPCIONAL 2: ALMOÇO BUFFET COMPLETO (R$ 139,90) */}
              <div
                className="glass-panel"
                style={{
                  padding: '1.8rem',
                  border: includeBuffet ? '2px solid var(--primary)' : '1px solid rgba(223, 186, 82, 0.3)',
                  background: includeBuffet ? 'linear-gradient(to bottom right, rgba(223, 186, 82, 0.18), rgba(4, 8, 18, 0.95))' : 'var(--glass-bg)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  transition: 'all 0.3s ease'
                }}
              >
                <div>
                  <div className="flex items-center justify-between" style={{ marginBottom: '0.8rem' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1.2px', color: '#ffeca8', fontWeight: 800 }}>
                      Opcional à Parte
                    </span>
                    <span style={{
                      background: 'rgba(223, 186, 82, 0.2)',
                      border: '1px solid var(--primary)',
                      color: '#ffeca8',
                      fontSize: '0.72rem',
                      fontWeight: 800,
                      padding: '0.2rem 0.6rem',
                      borderRadius: '20px'
                    }}>
                      Gastronomia Versá
                    </span>
                  </div>

                  <h4 style={{ fontSize: '1.45rem', color: '#fff', marginBottom: '0.3rem' }}>
                    Almoço Buffet Completo
                  </h4>
                  <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.8rem', lineHeight: 1 }}>
                    R$ 139,90
                  </div>

                  <p style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.75)', marginBottom: '1.2rem' }}>
                    Experiência gastronômica premiada servida no restaurante do Versá:
                  </p>

                  <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.2rem', display: 'flex', flexDirection: 'column', gap: '0.65rem', fontSize: '0.88rem' }}>
                    <li className="flex items-center gap-3">
                      <Check size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>Parrilla assistida com cortes nobres ao vivo</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>Ilha completa de antepastos e frios selecionados</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>Saladas finas e guarnições especiais</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>Massas e pratos quentes assinados pelo chef</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>Sobremesas da casa e bebidas no almoço</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Check size={16} color="var(--primary)" style={{ flexShrink: 0 }} />
                      <span>Comodidade de almoçar no local sem deslocamentos</span>
                    </li>
                  </ul>

                  <div style={{
                    background: 'rgba(0,0,0,0.4)',
                    borderRadius: '12px',
                    overflow: 'hidden',
                    border: '1px solid rgba(255,255,255,0.1)',
                    marginBottom: '1rem',
                    height: '140px'
                  }}>
                    <img
                      src="/versa-buffet.jpg"
                      alt="Buffet Completo do Versá"
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                  </div>
                </div>

                <label
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '0.6rem',
                    padding: '0.85rem',
                    borderRadius: '10px',
                    background: includeBuffet ? 'var(--primary)' : 'rgba(255,255,255,0.08)',
                    color: includeBuffet ? '#000' : '#fff',
                    fontWeight: 700,
                    fontSize: '0.92rem',
                    cursor: 'pointer',
                    userSelect: 'none',
                    transition: 'all 0.2s ease'
                  }}
                >
                  <input
                    type="checkbox"
                    checked={includeBuffet}
                    onChange={(e) => setIncludeBuffet(e.target.checked)}
                    style={{ width: '18px', height: '18px', accentColor: '#000', cursor: 'pointer' }}
                  />
                  {includeBuffet ? '✓ Almoço Buffet Adicionado' : '+ Adicionar Almoço (+ R$ 139,90)'}
                </label>
              </div>

            </div>
          </div>
        )}

        {/* ======================================================== */}
        {/* FORMULÁRIO DE INSCRIÇÃO / CHECKOUT */}
        {/* ======================================================== */}
        <div style={{ maxWidth: '850px', margin: '0 auto', width: '100%' }}>
          <section id="comprar" className="glass-panel" style={{ border: '1px solid var(--primary)', boxShadow: '0 0 40px rgba(223, 186, 82, 0.15)', padding: '2.5rem' }}>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <span style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '1.5px', color: 'var(--primary)', fontWeight: 800 }}>
                Inscrição Imediata
              </span>
              <h3 style={{ fontSize: '1.9rem', color: '#fff', margin: '0.2rem 0 0.4rem' }}>
                Preencha seus Dados para Inscrição
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem' }}>
                Pagamento seguro processado pelo Asaas via PIX ou em até {activeEvent.maxInstallments}x sem juros no Cartão.
              </p>
            </div>

            <form className="flex flex-col" onSubmit={handleStepToSelectTickets}>

              {/* Seletor rápido de evento dentro do formulário */}
              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)', marginBottom: '0.45rem', display: 'block', fontWeight: 600 }}>
                  Evento Selecionado *
                </label>
                <div className="grid grid-cols-2 gap-3 mobile-col">
                  {EVENT_LIST.map((ev) => {
                    const active = selectedEventId === ev.id;
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        onClick={() => handleSelectEvent(ev.id)}
                        style={{
                          textAlign: 'left',
                          padding: '0.85rem 1rem',
                          borderRadius: '10px',
                          cursor: 'pointer',
                          border: active ? '2px solid var(--primary)' : '1px solid rgba(255,255,255,0.15)',
                          background: active ? 'rgba(223, 186, 82, 0.15)' : 'rgba(0,0,0,0.25)',
                          color: '#fff',
                        }}
                      >
                        <strong style={{ display: 'block', fontSize: '0.92rem', color: active ? '#ffeca8' : '#fff' }}>
                          {ev.shortTitle}
                        </strong>
                        <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.7)' }}>
                          {ev.dateShort} • R$ {ev.pixPrice.toFixed(2).replace('.', ',')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Resumo do Pedido no Formulário */}
              <div style={{
                background: 'rgba(0,0,0,0.35)',
                border: '1px solid rgba(223, 186, 82, 0.3)',
                borderRadius: '12px',
                padding: '1.2rem',
                marginBottom: '1.5rem'
              }}>
                <div className="flex items-center justify-between mobile-col gap-2" style={{ marginBottom: '0.6rem' }}>
                  <span style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 600 }}>
                    {activeEvent.shortTitle} — Ingresso Oficial
                  </span>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ color: '#4ade80', fontWeight: 800, fontSize: '1rem', display: 'block' }}>
                      R$ {activeEvent.pixPrice.toFixed(2).replace('.', ',')} no PIX
                    </span>
                    <span style={{ color: 'rgba(255,255,255,0.6)', fontSize: '0.8rem' }}>
                      {activeEvent.pixPrice === activeEvent.cardPrice
                        ? `ou ${activeEvent.maxInstallments}x de R$ ${(activeEvent.cardPrice / activeEvent.maxInstallments).toFixed(2).replace('.', ',')} sem juros`
                        : `ou R$ ${activeEvent.cardPrice.toFixed(2).replace('.', ',')} no Cartão (até ${activeEvent.maxInstallments}x)`}
                    </span>
                  </div>
                </div>

                {effectiveKit && (
                  <div className="flex items-center justify-between" style={{ marginBottom: '0.4rem', fontSize: '0.88rem', color: '#ffeca8' }}>
                    <span>+ Kit Comemorativo 30 Anos (Moleskine, Caneca, Botton, Chaveiro, Suporte, Cordão)</span>
                    <span style={{ fontWeight: 700 }}>+ R$ 109,90</span>
                  </div>
                )}

                {effectiveBuffet && (
                  <div className="flex items-center justify-between" style={{ marginBottom: '0.4rem', fontSize: '0.88rem', color: '#ffeca8' }}>
                    <span>+ Almoço Buffet Completo no Versá (Parrilla assistida, saladas, pratos quentes e sobremesas)</span>
                    <span style={{ fontWeight: 700 }}>+ R$ 139,90</span>
                  </div>
                )}

                <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '0.8rem', marginTop: '0.6rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                  <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.95rem', fontWeight: 600 }}>Total Previsto:</span>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '1.75rem', fontWeight: 900, color: 'var(--primary)', lineHeight: 1 }}>
                      R$ {totalPixPreview.toFixed(2).replace('.', ',')} <span style={{ fontSize: '0.9rem', color: '#4ade80', fontWeight: 700 }}>(PIX)</span>
                    </div>
                    <span style={{ fontSize: '0.85rem', color: '#ffeca8', fontWeight: 600, display: 'block', marginTop: '0.2rem' }}>
                      ou R$ {totalCardPreview.toFixed(2).replace('.', ',')} em até {activeEvent.maxInstallments}x de R$ {cardInstallmentValue} sem juros
                    </span>
                  </div>
                </div>
              </div>

              {/* CPF com verificação automática */}
              <div style={{ marginBottom: '1.25rem' }}>
                <div className="flex justify-between items-center" style={{ marginBottom: '0.45rem' }}>
                  <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)', display: 'block', fontWeight: 500 }}>
                    CPF do Responsável *
                  </label>
                  {checkingCpf && (
                    <span style={{ fontSize: '0.8rem', color: 'var(--primary)' }}>Verificando cadastro...</span>
                  )}
                </div>
                <input
                  type="text"
                  name="cpf"
                  placeholder="000.000.000-00"
                  className="input-field"
                  value={buyerCpf}
                  onChange={(e) => setBuyerCpf(e.target.value)}
                  onBlur={handleCpfBlur}
                  required
                />

                {cpfExists && (
                  <div style={{
                    marginTop: '0.75rem',
                    padding: '0.9rem 1.2rem',
                    background: 'rgba(223, 186, 82, 0.12)',
                    border: '1px solid var(--primary)',
                    borderRadius: '10px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    flexWrap: 'wrap'
                  }}>
                    <div>
                      <strong style={{ color: 'var(--primary)', fontSize: '0.95rem', display: 'block' }}>
                        CPF já cadastrado no sistema!
                      </strong>
                      <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.8)' }}>
                        Identificamos seu cadastro anterior. Deseja acessar suas credenciais existentes?
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setLoginCpf(buyerCpf);
                        setLoginModalOpen(true);
                      }}
                      className="btn-secondary"
                      style={{ padding: '0.5rem 1rem', fontSize: '0.85rem', whiteSpace: 'nowrap' }}
                    >
                      Fazer Login / Acessar Ingresso →
                    </button>
                  </div>
                )}
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)', marginBottom: '0.45rem', display: 'block', fontWeight: 500 }}>
                  Nome Completo *
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Seu Nome Completo"
                  className="input-field"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  required
                />
              </div>

              <div style={{ marginBottom: '1.25rem' }}>
                <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)', marginBottom: '0.45rem', display: 'block', fontWeight: 500 }}>
                  E-mail *
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="seu.email@exemplo.com"
                  className="input-field"
                  value={buyerEmail}
                  onChange={(e) => setBuyerEmail(e.target.value)}
                  required
                />
              </div>

              <div className="flex gap-4 mobile-col" style={{ marginBottom: '1.25rem' }}>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)', marginBottom: '0.45rem', display: 'block', fontWeight: 500 }}>
                    WhatsApp / Telefone *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    placeholder="(61) 99999-9999"
                    className="input-field"
                    value={buyerPhone}
                    onChange={(e) => setBuyerPhone(e.target.value)}
                    required
                  />
                </div>
                <div style={{ flex: 1 }}>
                  <label style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.85)', marginBottom: '0.45rem', display: 'block', fontWeight: 500 }}>
                    Senha de Acesso à Credencial
                  </label>
                  <input
                    type="password"
                    name="password"
                    placeholder="Crie uma senha"
                    className="input-field"
                    value={buyerPassword}
                    onChange={(e) => setBuyerPassword(e.target.value)}
                  />
                </div>
              </div>

              <button
                type="submit"
                className="btn-primary btn-full"
                style={{
                  padding: '1.1rem 1.5rem',
                  fontSize: '1.05rem',
                  marginTop: '0.8rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem',
                  lineHeight: 1.35,
                  minHeight: 'auto',
                  whiteSpace: 'normal',
                  wordBreak: 'break-word'
                }}
              >
                <span style={{ fontWeight: 800, letterSpacing: '0.5px' }}>
                  Avançar para Selecionar Quantidade →
                </span>
                <span style={{
                  fontSize: '0.85rem',
                  fontWeight: 600,
                  opacity: 0.95,
                  letterSpacing: '0.5px',
                  background: 'rgba(0, 0, 0, 0.2)',
                  padding: '0.2rem 0.8rem',
                  borderRadius: '20px',
                  display: 'inline-block'
                }}>
                  R$ {totalPixPreview.toFixed(2).replace('.', ',')} no PIX • ou em até {activeEvent.maxInstallments}x de R$ {cardInstallmentValue} sem juros no Cartão
                </span>
              </button>
              <p style={{ textAlign: 'center', fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)', marginTop: '0.6rem' }}>
                Na próxima etapa você define a quantidade de ingressos e participantes.
              </p>
            </form>
          </section>
        </div>
          </>
        )}

        {/* Rodapé institucional com canais oficiais TJAEM & CAMEB */}
        <footer style={{ marginTop: '5rem', paddingTop: '2.5rem', borderTop: '1px solid rgba(223, 186, 82, 0.2)', textAlign: 'center' }}>
          <div className="flex flex-col items-center justify-center gap-3">
            <div className="flex flex-wrap items-center justify-center gap-6" style={{ fontSize: '0.88rem', color: 'rgba(255,255,255,0.75)', marginBottom: '0.5rem' }}>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Building2 size={16} color="var(--primary)" />
                Sede: SHCLN 116, Bloco I, Ed. Cedro, 1º Andar — Asa Norte, Brasília/DF
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Mail size={16} color="var(--primary)" />
                atendimento@tjaembrasil.com.br
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Phone size={16} color="var(--primary)" />
                TJAEM: (61) 9 9380-9462 • FastOffice: (61) 9 9988-6655
              </span>
            </div>

            <p style={{ margin: 0, fontSize: '0.95rem', color: 'rgba(255,255,255,0.6)' }}>
              © 2026 Tribunal de Justiça Arbitral e Mediação dos Estados Brasileiros (TJAEM) & CAMEB. Todos os direitos reservados.
            </p>
            <div className="flex gap-6 items-center justify-center" style={{ marginTop: '0.3rem' }}>
              <a
                href="https://tjaembrasil.com.br"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '0.95rem', color: 'var(--primary)', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}
              >
                Acessar Site Oficial TJAEM →
              </a>
              <span style={{ color: 'rgba(255,255,255,0.3)' }}>|</span>
              <a
                href="https://portal.tjaembrasil.com.br"
                target="_blank"
                rel="noopener noreferrer"
                style={{ fontSize: '0.95rem', color: 'rgba(255,255,255,0.7)', fontWeight: 500 }}
              >
                Portal Jurídico
              </a>
            </div>
          </div>
        </footer>
      </main>

      {/* Login Modal */}
      {loginModalOpen && (
        <div style={{
          position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
          background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(10px)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 9999, padding: '1.5rem'
        }}>
          <div className="glass-panel animate-scale-in" style={{ width: '100%', maxWidth: '450px', position: 'relative' }}>
            <button
              onClick={() => setLoginModalOpen(false)}
              style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', background: 'transparent', border: 'none', color: 'white', cursor: 'pointer' }}
            >
              <X size={24} />
            </button>
            <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
              <Ticket color="var(--primary)" size={48} style={{ margin: '0 auto 1rem' }} />
              <h3 style={{ fontSize: '1.8rem', color: '#fff' }}>Consultar Meus Ingressos</h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', marginTop: '0.5rem' }}>Digite seu CPF ou E-mail para visualizar suas credenciais.</p>
            </div>
            <form className="flex flex-col gap-5" onSubmit={handleLogin}>
              <input
                type="text"
                name="cpf"
                placeholder="CPF ou E-mail"
                defaultValue={loginCpf}
                className="input-field"
                required
              />
              <input type="password" name="password" placeholder="Sua Senha (caso tenha cadastrado)" className="input-field" />
              <button type="submit" className="btn-primary btn-full" style={{ marginTop: '0.5rem', padding: '1.1rem' }} disabled={loginLoading}>
                {loginLoading ? 'Buscando ingressos...' : 'Consultar Meus Ingressos'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
