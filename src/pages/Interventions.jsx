import React, { useState } from 'react';
import HeaderBar from '../components/HeaderBar';
import InterventionTable from '../components/InterventionTable';
import AddInterventionModal from '../components/AddInterventionModal';

const Interventions = () => {
  const [interventions, setInterventions] = useState([
    {
      id: 1,
      code: 'INT-001',
      titre: 'Remplacement matériel',
      statut: 'Planifiée',
      priorité: 'Haute',
      client: 'Client A',
      début: '2025-08-01',
      fin: '2025-08-03',
      réponse: 'En attente',
    },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddIntervention = (newItem) => {
    setInterventions((prev) => [...prev, newItem]);
  };

  const handleEdit = (id) => alert(`Éditer intervention ${id}`);
  const handleDelete = (id) => setInterventions((prev) => prev.filter((i) => i.id !== id));

  return (
    <div className="relative">
      {/* Blurred background when modal is open */}
      <div className={`${isModalOpen ? 'blur-sm pointer-events-none select-none' : ''}`}>
        <HeaderBar
          hideAddButton
          showAddInterventionButton
          onAddIntervention={() => setIsModalOpen(true)}
        />
        <InterventionTable
          interventions={interventions}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onAdd={() => setIsModalOpen(true)}
        />
      </div>

      {/* Modal */}
      {isModalOpen && (
        <AddInterventionModal
          onClose={() => setIsModalOpen(false)}
          onSave={handleAddIntervention}
        />
      )}
    </div>
  );
};

export default Interventions;
