import type { Metadata } from 'next';
import Link from 'next/link';
import { BookingPanel } from '../../components/public/booking-panel';

export const metadata: Metadata = {
  title: 'Marcar horário | STUDIO SP',
  description: 'Marque online no STUDIO SP, em Aveiro: escolha o serviço e veja só os horários livres.',
};

export default async function Page({ searchParams }: { searchParams: Promise<{ servico?: string }> }) {
  const { servico } = await searchParams;
  return (
    <main className='booking-page'>
      <Link className='brand' href='/'>STUDIO <strong>SP</strong><small>BEAUTY &amp; WELLNESS · AVEIRO</small></Link>
      <BookingPanel initialService={servico} />
    </main>
  );
}
