import React, { useState } from 'react';

const AddInterventionModal = ({ onClose, onSave }) => {
  const [formData, setFormData] = useState({
    code: '',
    titre: '',
    statut: 'Planifiée',
    priorité: 'Moyenne',
    client: '',
    fin: '',
    réponse: '',
  });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const dateDebut = new Date().toISOString().slice(0, 10);
    onSave({ ...formData, début: dateDebut, id: Date.now() });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="bg-white rounded-lg w-full max-w-md p-6 shadow-lg relative">
        <h2 className="text-lg font-semibold mb-4">Ajouter une intervention</h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input name="code" onChange={handleChange} required placeholder="Code" className="input" />
          <input name="titre" onChange={handleChange} required placeholder="Titre" className="input" />
          <input name="client" onChange={handleChange} required placeholder="Client" className="input" />
          <input name="fin" onChange={handleChange} type="date" required className="input" />
          <input name="réponse" onChange={handleChange} placeholder="Réponse" className="input" />

          <select name="statut" onChange={handleChange} className="input">
            <option>Planifiée</option>
            <option>En cours</option>
            <option>Terminée</option>
          </select>

          <select name="priorité" onChange={handleChange} className="input">
            <option>Haute</option>
            <option>Moyenne</option>
            <option>Basse</option>
          </select>

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-1 text-gray-600 hover:underline">
              Annuler
            </button>
            <button type="submit" className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700">
              Ajouter
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddInterventionModal;
