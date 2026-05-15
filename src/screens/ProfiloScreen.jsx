import { useState } from 'react'
import { Pencil, X, Trash2, ChevronRight } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import Step2StileVita   from './onboarding/Step2StileVita'
import Step3Allenamento from './onboarding/Step3Allenamento'
import Step4Obiettivi   from './onboarding/Step4Obiettivi'
import Step5Restrizioni from './onboarding/Step5Restrizioni'

const ACTIVITY_LABELS  = { sedentario:'Sedentaria', leggero:'Leggera', moderato:'Moderata', intenso:'Intensa' }
const WORKOUT_LABELS   = { forza:'Forza/pesi', cardio:'Cardio', ibrido:'Misto', sport:'Sport', nessuno:'Nessuno' }
const GOAL_LABELS      = { dimagrire:'Perdere grasso', muscolo:'Guadagnare muscolo', ricomposizione:'Ricomposizione', performance:'Performance', salute:'Salute generale' }

// ─── Bottom sheet for editing a single section ─────────────────
function EditSheet({ title, children, onSave, onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose} />
      <div className="relative w-full max-w-[900px] mx-auto bg-cream-100 rounded-t-3xl max-h-[90svh] flex flex-col">
        {/* Handle + header */}
        <div className="px-4 pt-3 pb-2 flex-shrink-0">
          <div className="w-10 h-1 bg-cream-300 rounded-full mx-auto mb-3" />
          <div className="flex items-center justify-between">
            <p className="font-semibold text-sage-900">{title}</p>
            <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-full bg-cream-200 text-stone-warm-500">
              <X size={16} />
            </button>
          </div>
        </div>
        {/* Content */}
        <div className="flex-1 overflow-y-auto px-4 pb-4">
          {children}
        </div>
        {/* Footer */}
        <div className="px-4 py-3 border-t border-cream-300 flex gap-3 flex-shrink-0 bg-cream-100">
          <Button variant="secondary" onClick={onClose}>Annulla</Button>
          <Button variant="primary" fullWidth onClick={onSave}>Salva</Button>
        </div>
      </div>
    </div>
  )
}

// ─── Confirm reset dialog ───────────────────────────────────────
function ConfirmDialog({ onConfirm, onCancel }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-6">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onCancel} />
      <div className="relative bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl">
        <h3 className="text-lg font-bold text-sage-900 mb-2">Resetta tutto?</h3>
        <p className="text-sm text-stone-warm-500 mb-5 leading-relaxed">
          Verranno eliminati profilo, dispensa e tutta la storia. Questa azione non può essere annullata.
        </p>
        <div className="flex gap-3">
          <Button variant="secondary" fullWidth onClick={onCancel}>Annulla</Button>
          <Button variant="danger" fullWidth onClick={onConfirm}>
            <Trash2 size={16} /> Resetta
          </Button>
        </div>
      </div>
    </div>
  )
}

// ─── Row helper ─────────────────────────────────────────────────
function InfoRow({ label, value }) {
  if (!value) return null
  return (
    <div className="flex justify-between items-baseline gap-4 py-2 border-b border-cream-100 last:border-0">
      <span className="text-xs text-stone-warm-400">{label}</span>
      <span className="text-sm text-sage-800 font-medium text-right max-w-[60%]">{value}</span>
    </div>
  )
}

function Section({ title, onEdit, children }) {
  return (
    <Card>
      <div className="flex items-center justify-between mb-3">
        <p className="text-sm font-bold text-sage-800">{title}</p>
        <button
          type="button"
          onClick={onEdit}
          className="flex items-center gap-1 text-xs text-sage-600 font-medium"
        >
          <Pencil size={13} /> Modifica
        </button>
      </div>
      {children}
    </Card>
  )
}

// ─── Main ───────────────────────────────────────────────────────
export default function ProfiloScreen({ appState }) {
  const { profile, updateProfile, resetAll } = appState
  const p = profile || {}

  const [editSection, setEditSection] = useState(null) // null | 'stile' | 'allenamento' | 'obiettivi' | 'restrizioni' | 'nome'
  const [draft, setDraft]             = useState({})
  const [showConfirm, setShowConfirm] = useState(false)
  const [editName, setEditName]       = useState('')

  function openEdit(section) {
    setDraft({ ...p })
    if (section === 'nome') setEditName(p.name || '')
    setEditSection(section)
  }
  function updateDraft(field, value) {
    setDraft((prev) => ({ ...prev, [field]: value }))
  }
  async function saveEdit() {
    const updated = editSection === 'nome' ? { ...p, name: editName } : { ...p, ...draft }
    await updateProfile(updated)
    setEditSection(null)
  }

  const goals = (p.goals || []).map((g) => GOAL_LABELS[g]).filter(Boolean).join(', ')
  const restrictions = [
    ...(p.dietPreferences || []).map((x) => x.replace('_', ' ')),
    ...(p.allergies || []),
    ...(p.intolerances || []),
  ].join(', ')

  return (
    <>
      <div className="flex-1 px-4 py-5 space-y-4">
        {/* Avatar + nome */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 bg-sage-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-md shadow-sage-500/20">
            <span className="text-2xl text-white font-bold">
              {(p.name?.[0] || '?').toUpperCase()}
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <p className="text-xl font-bold text-sage-900 truncate">{p.name || 'Il tuo profilo'}</p>
              <button onClick={() => openEdit('nome')} className="text-stone-warm-400 flex-shrink-0">
                <Pencil size={14} />
              </button>
            </div>
            <p className="text-sm text-stone-warm-400">
              {[p.age && `${p.age} anni`, p.weight && `${p.weight} kg`].filter(Boolean).join(' · ')}
            </p>
          </div>
        </div>

        {/* Stile di vita */}
        <Section title="Stile di vita" onEdit={() => openEdit('stile')}>
          <InfoRow label="Età"         value={p.age        ? `${p.age} anni`    : null} />
          <InfoRow label="Peso"        value={p.weight     ? `${p.weight} kg`   : null} />
          <InfoRow label="Altezza"     value={p.height     ? `${p.height} cm`   : null} />
          <InfoRow label="Attività"    value={ACTIVITY_LABELS[p.activity] || null} />
          <InfoRow label="Sonno"       value={p.sleep      ? `${p.sleep} ore`   : null} />
          <InfoRow label="Professione" value={p.profession || null} />
        </Section>

        {/* Allenamento */}
        <Section title="Allenamento" onEdit={() => openEdit('allenamento')}>
          <InfoRow label="Tipo"       value={WORKOUT_LABELS[p.workoutType] || null} />
          <InfoRow label="Frequenza"  value={p.workoutFrequency ? `${p.workoutFrequency}×/settimana` : null} />
          <InfoRow label="Durata"     value={p.workoutDuration  ? `~${p.workoutDuration} min`        : null} />
          <InfoRow label="Momento"    value={p.workoutTime || null} />
        </Section>

        {/* Obiettivi */}
        <Section title="Obiettivi" onEdit={() => openEdit('obiettivi')}>
          <InfoRow label="Obiettivi"  value={goals || null} />
          <InfoRow label="Note"       value={p.goalsNote || null} />
        </Section>

        {/* Restrizioni */}
        <Section title="Restrizioni alimentari" onEdit={() => openEdit('restrizioni')}>
          {restrictions
            ? <InfoRow label="Restrizioni" value={restrictions} />
            : <p className="text-sm text-stone-warm-400 italic">Nessuna restrizione</p>
          }
        </Section>

        {/* Reset */}
        <div className="pt-2">
          <Button variant="danger" fullWidth onClick={() => setShowConfirm(true)}>
            <Trash2 size={16} /> Resetta tutto
          </Button>
        </div>
      </div>

      {/* Edit sheets */}
      {editSection === 'nome' && (
        <EditSheet title="Modifica nome" onSave={saveEdit} onClose={() => setEditSection(null)}>
          <div className="py-4">
            <input
              type="text"
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              autoFocus
              className="w-full text-xl font-medium bg-white border-2 border-cream-300 rounded-2xl px-4 py-3.5 text-sage-900 placeholder-stone-warm-400 focus:outline-none focus:border-sage-400 transition-colors"
            />
          </div>
        </EditSheet>
      )}
      {editSection === 'stile' && (
        <EditSheet title="Stile di vita" onSave={saveEdit} onClose={() => setEditSection(null)}>
          <div className="py-2">
            <Step2StileVita data={draft} onChange={updateDraft} />
          </div>
        </EditSheet>
      )}
      {editSection === 'allenamento' && (
        <EditSheet title="Allenamento" onSave={saveEdit} onClose={() => setEditSection(null)}>
          <div className="py-2">
            <Step3Allenamento data={draft} onChange={updateDraft} />
          </div>
        </EditSheet>
      )}
      {editSection === 'obiettivi' && (
        <EditSheet title="Obiettivi" onSave={saveEdit} onClose={() => setEditSection(null)}>
          <div className="py-2">
            <Step4Obiettivi data={draft} onChange={updateDraft} />
          </div>
        </EditSheet>
      )}
      {editSection === 'restrizioni' && (
        <EditSheet title="Restrizioni" onSave={saveEdit} onClose={() => setEditSection(null)}>
          <div className="py-2">
            <Step5Restrizioni data={draft} onChange={updateDraft} />
          </div>
        </EditSheet>
      )}

      {/* Confirm reset */}
      {showConfirm && (
        <ConfirmDialog
          onConfirm={async () => { await resetAll(); setShowConfirm(false) }}
          onCancel={() => setShowConfirm(false)}
        />
      )}
    </>
  )
}
