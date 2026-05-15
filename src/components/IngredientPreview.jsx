import { useState } from 'react'
import { Trash2, Check } from 'lucide-react'
import Button from './Button'

const CATEGORY_LABELS = {
  proteina:    'Proteina',
  carboidrato: 'Carboidrato',
  verdura:     'Verdura',
  frutta:      'Frutta',
  latticino:   'Latticino',
  grasso:      'Grasso',
  altro:       'Altro',
}
const CATEGORIES = Object.keys(CATEGORY_LABELS)

export default function IngredientPreview({ items: initialItems, onConfirm, onCancel }) {
  const [items, setItems] = useState(
    initialItems.map((item, i) => ({ ...item, id: item.id ?? `preview-${i}` }))
  )

  function remove(id) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  function updateField(id, field, value) {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    )
  }

  return (
    <div className="flex flex-col gap-4">
      <div>
        <h3 className="text-lg font-bold text-sage-900">Ho trovato {items.length} ingredienti</h3>
        <p className="text-sm text-stone-warm-500 mt-0.5">
          Controlla, modifica o rimuovi prima di aggiungere alla dispensa.
        </p>
      </div>

      <div className="space-y-2">
        {items.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-cream-200 rounded-2xl p-3 flex items-center gap-3"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-sage-900 truncate">{item.name}</p>
              <div className="flex items-center gap-2 mt-1">
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateField(item.id, 'quantity', parseFloat(e.target.value) || 0)}
                  className="w-16 text-xs bg-cream-100 border border-cream-300 rounded-lg px-2 py-1 text-sage-800 focus:outline-none focus:border-sage-400"
                />
                <input
                  type="text"
                  value={item.unit}
                  onChange={(e) => updateField(item.id, 'unit', e.target.value)}
                  className="w-14 text-xs bg-cream-100 border border-cream-300 rounded-lg px-2 py-1 text-sage-800 focus:outline-none focus:border-sage-400"
                />
                <select
                  value={item.category}
                  onChange={(e) => updateField(item.id, 'category', e.target.value)}
                  className="text-xs bg-cream-100 border border-cream-300 rounded-lg px-2 py-1 text-sage-800 focus:outline-none focus:border-sage-400"
                >
                  {CATEGORIES.map((c) => (
                    <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>
                  ))}
                </select>
              </div>
            </div>
            <button
              type="button"
              onClick={() => remove(item.id)}
              className="p-1.5 text-stone-warm-400 hover:text-red-500 transition-colors flex-shrink-0"
            >
              <Trash2 size={16} />
            </button>
          </div>
        ))}
      </div>

      {items.length === 0 && (
        <p className="text-sm text-stone-warm-400 text-center py-4">
          Nessun ingrediente rimasto. Annulla o scansiona di nuovo.
        </p>
      )}

      <div className="flex gap-3 pt-1">
        <Button variant="secondary" onClick={onCancel}>
          Annulla
        </Button>
        <Button
          variant="primary"
          fullWidth
          disabled={items.length === 0}
          onClick={() => onConfirm(items)}
        >
          <Check size={18} />
          Aggiungi {items.length > 0 ? `${items.length} ingredienti` : ''}
        </Button>
      </div>
    </div>
  )
}
