
import React, { useState } from 'react';
import { Calendar, Clock, User, Plus, Trash, X, Briefcase, Users, Info } from 'lucide-react';
import { useDatabase, Meeting } from '../context/DatabaseContext';

const Meetings: React.FC = () => {
  const { meetings, addMeeting, deleteMeeting } = useDatabase();
  const [isAdding, setIsAdding] = useState(false);
  
  const [newMeeting, setNewMeeting] = useState({
    title: '',
    date: '',
    time: '',
    participants: '',
    description: '',
    type: 'team' as Meeting['type']
  });

  const handleSave = () => {
    if (!newMeeting.title || !newMeeting.date || !newMeeting.time) {
        alert('Preencha os campos obrigatórios (Título, Data e Hora)');
        return;
    }

    addMeeting(newMeeting);
    setNewMeeting({ title: '', date: '', time: '', participants: '', description: '', type: 'team' });
    setIsAdding(false);
  };

  const getIconByType = (type: string) => {
      switch(type) {
          case 'supplier': return <Briefcase className="h-5 w-5 text-orange-500" />;
          case 'team': return <Users className="h-5 w-5 text-blue-500" />;
          default: return <Info className="h-5 w-5 text-gray-500" />;
      }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reuniões</h1>
          <p className="text-gray-500">Gerencie sua agenda de reuniões com equipe e fornecedores.</p>
        </div>
        {!isAdding && (
            <button 
                onClick={() => setIsAdding(true)}
                className="flex items-center justify-center gap-2 rounded-lg bg-primary-500 px-4 py-2.5 text-white font-bold hover:bg-green-600 transition-colors shadow-sm"
            >
            <Plus className="h-5 w-5" />
            <span>Nova Reunião</span>
            </button>
        )}
      </div>

      {/* Add Form */}
      {isAdding && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 mb-8 animate-in fade-in slide-in-from-top-4">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-gray-900">Agendar Nova Reunião</h2>
                <button onClick={() => setIsAdding(false)} className="text-gray-400 hover:text-gray-600">
                    <X className="h-6 w-6" />
                </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Assunto / Título</label>
                    <input 
                        type="text"
                        value={newMeeting.title}
                        onChange={e => setNewMeeting({...newMeeting, title: e.target.value})}
                        className="w-full rounded-lg border-gray-300 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="Ex: Reunião Mensal de Resultados"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Data</label>
                    <input 
                        type="date"
                        value={newMeeting.date}
                        onChange={e => setNewMeeting({...newMeeting, date: e.target.value})}
                        className="w-full rounded-lg border-gray-300 focus:ring-primary-500 focus:border-primary-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Hora</label>
                    <input 
                        type="time"
                        value={newMeeting.time}
                        onChange={e => setNewMeeting({...newMeeting, time: e.target.value})}
                        className="w-full rounded-lg border-gray-300 focus:ring-primary-500 focus:border-primary-500"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Tipo</label>
                    <select 
                        value={newMeeting.type}
                        onChange={e => setNewMeeting({...newMeeting, type: e.target.value as any})}
                        className="w-full rounded-lg border-gray-300 focus:ring-primary-500 focus:border-primary-500"
                    >
                        <option value="team">Equipe Interna</option>
                        <option value="supplier">Fornecedor</option>
                        <option value="other">Outros</option>
                    </select>
                </div>

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Participantes</label>
                    <input 
                        type="text"
                        value={newMeeting.participants}
                        onChange={e => setNewMeeting({...newMeeting, participants: e.target.value})}
                        className="w-full rounded-lg border-gray-300 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="Ex: João, Maria, Representante XP"
                    />
                </div>

                <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Descrição / Pauta</label>
                    <textarea 
                        rows={3}
                        value={newMeeting.description}
                        onChange={e => setNewMeeting({...newMeeting, description: e.target.value})}
                        className="w-full rounded-lg border-gray-300 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="Detalhes sobre o que será discutido..."
                    ></textarea>
                </div>
            </div>

            <div className="flex justify-end gap-3 pt-6 mt-2 border-t border-gray-100">
                <button 
                    onClick={() => setIsAdding(false)}
                    className="rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-700 shadow-sm hover:bg-gray-50"
                >
                    Cancelar
                </button>
                <button 
                    onClick={handleSave}
                    className="rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-green-600"
                >
                    Agendar Reunião
                </button>
            </div>
        </div>
      )}

      {/* Meetings Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {meetings.length === 0 ? (
            <div className="col-span-full bg-white rounded-xl border border-gray-200 p-10 flex flex-col items-center justify-center text-gray-400">
                <Calendar className="h-16 w-16 mb-4 opacity-20" />
                <p className="text-lg font-medium">Nenhuma reunião agendada.</p>
            </div>
        ) : (
            meetings.map(meeting => (
                <div key={meeting.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 hover:shadow-md transition-shadow relative group">
                    {/* Delete Button (Hover) */}
                    <button 
                        onClick={() => {
                            if(confirm('Excluir esta reunião?')) deleteMeeting(meeting.id);
                        }}
                        className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded opacity-0 group-hover:opacity-100 transition-all"
                    >
                        <Trash className="h-4 w-4" />
                    </button>

                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-gray-100 rounded-lg">
                            {getIconByType(meeting.type)}
                        </div>
                        <div>
                            <p className="text-xs text-gray-500 font-bold uppercase tracking-wide">{meeting.type === 'team' ? 'Equipe' : meeting.type === 'supplier' ? 'Fornecedor' : 'Geral'}</p>
                            <p className="font-bold text-gray-900 line-clamp-1" title={meeting.title}>{meeting.title}</p>
                        </div>
                    </div>

                    <div className="space-y-3 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-primary-500" />
                            <span className="font-medium">{new Date(meeting.date + 'T00:00:00').toLocaleDateString('pt-BR')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock className="h-4 w-4 text-primary-500" />
                            <span>{meeting.time}</span>
                        </div>
                        <div className="flex items-start gap-2">
                            <User className="h-4 w-4 text-primary-500 mt-0.5" />
                            <span className="line-clamp-1">{meeting.participants || 'Não informado'}</span>
                        </div>
                    </div>

                    <div className="mt-4 pt-3 border-t border-gray-100">
                        <p className="text-sm text-gray-500 line-clamp-2">{meeting.description || 'Sem descrição.'}</p>
                    </div>
                </div>
            ))
        )}
      </div>
    </div>
  );
};

export default Meetings;
