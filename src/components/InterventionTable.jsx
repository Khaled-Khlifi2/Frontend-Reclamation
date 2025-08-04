import React from 'react';

const statusColors = {
  Planifiée: 'bg-blue-100 text-blue-700',
  Terminée: 'bg-green-100 text-green-700',
  'En cours': 'bg-yellow-100 text-yellow-800',
};

const priorityColors = {
  Haute: 'bg-red-100 text-red-700',
  Moyenne: 'bg-yellow-100 text-yellow-800',
  Basse: 'bg-blue-100 text-blue-700',
};

const InterventionTable = ({ interventions, onEdit, onDelete, onAdd }) => {
  return (
    <div className="mt-4 px-4 relative">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">Liste des interventions</h2>
        {/*<button
          onClick={onAdd}
          className="bg-green-600 text-white px-4 py-2 rounded shadow hover:bg-green-700 transition text-sm"
        >
          + Ajouter une intervention
        </button>*/}
      </div>

      <div className="overflow-x-auto bg-white shadow rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200 text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Titre</th>
              <th className="px-4 py-3">Statut</th>
              <th className="px-4 py-3">Priorité</th>
              <th className="px-4 py-3">Client</th>
              <th className="px-4 py-3">Début</th>
              <th className="px-4 py-3">Fin</th>
              <th className="px-4 py-3">Réponse</th>
              <th className="px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {interventions.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-4 py-2">{item.code}</td>
                <td className="px-4 py-2">{item.titre}</td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${statusColors[item.statut]}`}>
                    {item.statut}
                  </span>
                </td>
                <td className="px-4 py-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${priorityColors[item.priorité]}`}>
                    {item.priorité}
                  </span>
                </td>
                <td className="px-4 py-2">{item.client}</td>
                <td className="px-4 py-2">{item.début}</td>
                <td className="px-4 py-2">{item.fin}</td>
                <td className="px-4 py-2">{item.réponse}</td>
                <td className="px-4 py-2">
                  <button
                    onClick={() => onEdit(item.id)}
                    className="text-blue-600 hover:text-blue-800 mr-2"
                  >
                    <span className="material-icons text-sm">edit</span>
                  </button>
                  <button
                    onClick={() => onDelete(item.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <span className="material-icons text-sm">delete</span>
                  </button>
                </td>
              </tr>
            ))}
            {interventions.length === 0 && (
              <tr>
                <td colSpan="9" className="text-center py-4 text-gray-400">
                  Aucune intervention.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default InterventionTable;
