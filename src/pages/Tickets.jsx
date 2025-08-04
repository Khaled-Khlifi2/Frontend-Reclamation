import React, { useState } from 'react';
import HeaderBar from '../components/HeaderBar';
import TicketTable from '../components/TicketTable';
import AddTicketModal from '../components/AddTicketModal';

const initialTickets = [
  { id: 1, title: 'Login Issue', status: 'Ouvert', priority: 'Haute', assignedTo: 'Ahlem', date: '2025-08-01', dateFin: '2025-08-05' },
  { id: 2, title: 'Bug sur dashboard', status: 'Fermé', priority: 'Moyenne', assignedTo: 'Nawfel', date: '2025-08-02', dateFin: '2025-08-04' },
  { id: 3, title: 'Demande de modification', status: 'En cours', priority: 'Basse', assignedTo: '', date: '2025-08-03', dateFin: '' },
];

// Simule les réclamations non assignées venant des clients
const reclamationsClients = [
  { id: 4, title: 'Erreur lors de la commande', date: '2025-08-03', clientName: 'Client 1' },
  { id: 5, title: 'Problème de paiement', date: '2025-08-02', clientName: 'Client 2' },
];

const Tickets = ({ onNewIntervention }) => {
  const [tickets, setTickets] = useState(initialTickets);
  const [showModal, setShowModal] = useState(false);

  // Filtres
  const [dateFilter, setDateFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const filteredTickets = tickets.filter(ticket => {
    const matchesDate = dateFilter ? ticket.date === dateFilter : true;
    const matchesStatus = statusFilter ? ticket.status === statusFilter : true;
    return matchesDate && matchesStatus;
  });

  const handleAddTicket = ({ title, priority, assignedTo, dateFin, reclamationId }) => {
    const nextId = tickets.length ? Math.max(...tickets.map(t => t.id)) + 1 : 1;
    const today = new Date().toISOString().split('T')[0];

    // Créer ticket avec dateFin et assignedTo
    const newTicket = {
      id: nextId,
      title,
      status: 'Ouvert',
      priority,
      assignedTo,
      date: today,
      dateFin,
    };

    setTickets([...tickets, newTicket]);
    setShowModal(false);

    // Si ticket assigné, créer intervention associée
    if (assignedTo) {
      const newIntervention = {
        id: nextId,
        code: `INT-${String(nextId).padStart(3, '0')}`,
        titre: title,
        statut: 'Planifiée',
        priorité: priority,
        client: assignedTo,
        début: today,
        fin: dateFin,
        réponse: 'En attente',
      };
      onNewIntervention(newIntervention);
    }

    // Optionnel : retirer la réclamation assignée des réclamations clients
    if (reclamationId) {
      // Tu peux gérer ça ici si besoin, pour l’instant on ne met pas à jour le tableau reclamationsClients
    }
  };

  return (
    <>
      <div className={`${showModal ? 'blur-sm pointer-events-none select-none' : ''} p-6 space-y-6 transition-all duration-300`}>
        <HeaderBar
          onAdd={() => setShowModal(true)}
          dateFilter={dateFilter}
          setDateFilter={setDateFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />
        <TicketTable
          tickets={filteredTickets}
        />
      </div>

      <AddTicketModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        onSubmit={handleAddTicket}
        reclamationsClients={reclamationsClients.filter(r => !tickets.some(t => t.title === r.title))}
      />
    </>
  );
};

export default Tickets;
