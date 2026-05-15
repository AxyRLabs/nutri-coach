import { useState } from 'react'
import Stepper from '../components/Stepper'
import Button from '../components/Button'
import Step1Benvenuto   from './onboarding/Step1Benvenuto'
import Step2StileVita   from './onboarding/Step2StileVita'
import Step3Allenamento from './onboarding/Step3Allenamento'
import Step4Obiettivi   from './onboarding/Step4Obiettivi'
import Step5Restrizioni from './onboarding/Step5Restrizioni'
import Step6Conferma    from './onboarding/Step6Conferma'

const TOTAL_STEPS = 6

const STEP_LABELS = [
  'Benvenuta',
  'Stile di vita',
  'Allenamento',
  'Obiettivi',
  'Restrizioni',
  'Riepilogo',
]

function validate(step, data) {
  if (step === 1) return data.name.trim().length > 0
  if (step === 2) return data.age && data.weight && data.height
  return true
}

export default function OnboardingScreen({ onComplete }) {
  const [step, setStep] = useState(1)
  const [direction, setDirection] = useState('forward')
  const [stepKey, setStepKey] = useState(1)
  const [data, setData] = useState({
    name: '', age: '', weight: '', height: '',
    activity: '', sleep: '', profession: '',
    workoutType: '', workoutFrequency: '', workoutDuration: '', workoutTime: '',
    goals: [], goalsNote: '',
    dietPreferences: [], allergies: [], intolerances: [], otherRestrictions: '',
  })

  function update(field, value) {
    setData((prev) => ({ ...prev, [field]: value }))
  }

  function goNext() {
    if (!validate(step, data)) return
    setDirection('forward')
    setStep((s) => s + 1)
    setStepKey((k) => k + 1)
  }

  function goBack() {
    setDirection('backward')
    setStep((s) => s - 1)
    setStepKey((k) => k + 1)
  }

  const canAdvance = validate(step, data)
  const animClass = direction === 'forward' ? 'step-enter' : 'step-enter-back'

  const stepComponents = {
    1: <Step1Benvenuto   data={data} onChange={update} />,
    2: <Step2StileVita   data={data} onChange={update} name={data.name} />,
    3: <Step3Allenamento data={data} onChange={update} />,
    4: <Step4Obiettivi   data={data} onChange={update} />,
    5: <Step5Restrizioni data={data} onChange={update} />,
    6: <Step6Conferma    data={data} />,
  }

  return (
    <div className="min-h-svh bg-cream-100 flex justify-center">
      <div className="w-full max-w-[900px] min-h-svh flex flex-col">
        {/* Stepper */}
        <Stepper current={step} total={TOTAL_STEPS} label={STEP_LABELS[step - 1]} />

        {/* Step content */}
        <div className="flex-1 px-4 pt-4 pb-4 overflow-y-auto">
          <div key={stepKey} className={animClass}>
            {stepComponents[step]}
          </div>
        </div>

        {/* Sticky navigation */}
        <div className="sticky bottom-0 bg-cream-100/95 backdrop-blur-sm border-t border-cream-300 px-4 py-3 flex gap-3">
          {step > 1 ? (
            <Button variant="secondary" size="md" onClick={goBack} className="flex-shrink-0">
              Indietro
            </Button>
          ) : (
            <div className="flex-shrink-0 w-[88px]" />
          )}

          {step < TOTAL_STEPS ? (
            <Button
              variant="primary"
              size="md"
              fullWidth
              disabled={!canAdvance}
              onClick={goNext}
            >
              Avanti →
            </Button>
          ) : (
            <Button
              variant="terra"
              size="md"
              fullWidth
              onClick={() => onComplete(data)}
            >
              Iniziamo! 🌿
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
