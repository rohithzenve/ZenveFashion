import { useState } from 'react'
import { Check, ChevronDown, ChevronUp, Ruler } from 'lucide-react'
import {
  indianBreedGuide,
  petLifeStages,
  petMeasureSteps,
  petMeasureTip,
  petSizeChartRows,
  recommendPetSize,
} from '../../data/sizeGuideData'
import { outlineDarkButton, primaryButton } from '../../utils/uiStyles'

function PetFitFinder({ availableSizes, selectedSize, onUseSize }) {
  const [lifeStage, setLifeStage] = useState('adult')
  const [weight, setWeight] = useState('8')
  const [chestGirth, setChestGirth] = useState('')
  const [showSizeChart, setShowSizeChart] = useState(false)
  const [showMeasure, setShowMeasure] = useState(false)
  const [showBreedGuide, setShowBreedGuide] = useState(false)

  const selectedStageObj = petLifeStages.find(
    (stage) => stage.value === lifeStage,
  )
  const recommendation = recommendPetSize({ weight, chestGirth })
  const isSizeAvailable =
    availableSizes.length === 0 || availableSizes.includes(recommendation.size)

  return (
    <div className="rounded-sm border border-line bg-ivory/60 p-5">
      <div className="flex items-start gap-2.5">
        <Ruler size={18} className="mt-1 shrink-0 text-gold-400" />
        <div>
          <h3 className="font-display text-2xl font-medium text-forest-900">
            Pet fit finder
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Tell us about your companion and we will match the tailoring — every
            Zenve pet piece is cut to chest girth, not guesswork. Indie and
            Indian breeds included.
          </p>
        </div>
      </div>

      <div className="mt-4">
        <p className="mb-2 text-xs font-medium text-forest-900">Life stage</p>
        <div className="flex flex-wrap gap-2">
          {petLifeStages.map((stage) => (
            <button
              key={stage.value}
              type="button"
              onClick={() => setLifeStage(stage.value)}
              className={`rounded-sm border px-3 py-1.5 text-xs transition ${
                lifeStage === stage.value
                  ? 'border-forest-900 bg-forest-900 text-white'
                  : 'border-line bg-white text-forest-950 hover:border-forest-900'
              }`}
            >
              {stage.label}
            </button>
          ))}
        </div>
        {selectedStageObj && (
          <p className="mt-2 text-xs text-muted">{selectedStageObj.note}</p>
        )}
      </div>

      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        <div>
          <label
            htmlFor="pet-weight"
            className="mb-1 block text-xs font-medium text-forest-900"
          >
            Weight (kg)
          </label>
          <input
            id="pet-weight"
            type="number"
            min="0.5"
            max="80"
            step="0.5"
            value={weight}
            onChange={(event) => setWeight(event.target.value)}
            className="w-full rounded-sm border border-line bg-white px-3 py-2 text-sm outline-none focus:border-forest-900"
          />
        </div>

        <div>
          <label
            htmlFor="pet-chest"
            className="mb-1 block text-xs font-medium text-forest-900"
          >
            Chest girth (optional, cm)
          </label>
          <input
            id="pet-chest"
            type="number"
            min="15"
            max="120"
            placeholder="e.g. 52"
            value={chestGirth}
            onChange={(event) => setChestGirth(event.target.value)}
            className="w-full rounded-sm border border-line bg-white px-3 py-2 text-sm outline-none focus:border-forest-900"
          />
        </div>
      </div>

      <p className="mt-1.5 text-[11px] text-muted">
        Measure the widest part behind the front legs — it overrides weight for
        the most accurate fit.
      </p>

      <div className="mt-4 rounded-sm border border-forest-900/20 bg-white p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-wider text-muted">
              Recommended size
            </p>
            <p className="font-display text-3xl font-semibold text-forest-900">
              {recommendation.size}
            </p>
          </div>

          <button
            type="button"
            disabled={!isSizeAvailable}
            onClick={() => onUseSize(recommendation.size)}
            className={
              selectedSize === recommendation.size
                ? outlineDarkButton
                : primaryButton
            }
          >
            {selectedSize === recommendation.size ? (
              <span className="inline-flex items-center gap-1.5">
                <Check size={14} />
                Selected ({recommendation.size})
              </span>
            ) : (
              'Use this size'
            )}
          </button>
        </div>

        <p className="mt-2 text-xs text-forest-900">
          {recommendation.weight} · chest {recommendation.chest} · back{' '}
          {recommendation.backLength} · age {recommendation.ageRange}
        </p>
        <p className="mt-1 text-xs text-muted">
          Indian breeds: {recommendation.indianBreeds}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2 border-t border-line pt-4">
        <button
          type="button"
          onClick={() => setShowSizeChart((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-white px-3 py-1.5 text-xs font-medium text-forest-900 hover:border-forest-900"
        >
          {showSizeChart ? 'Hide full size chart' : 'Show full size chart'}
          {showSizeChart ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        <button
          type="button"
          onClick={() => setShowMeasure((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-white px-3 py-1.5 text-xs font-medium text-forest-900 hover:border-forest-900"
        >
          {showMeasure ? 'Hide measure' : 'How to measure'}
          {showMeasure ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        <button
          type="button"
          onClick={() => setShowBreedGuide((prev) => !prev)}
          className="inline-flex items-center gap-1.5 rounded-sm border border-line bg-white px-3 py-1.5 text-xs font-medium text-forest-900 hover:border-forest-900"
        >
          {showBreedGuide ? 'Hide breed guide' : 'Breed guide'}
          {showBreedGuide ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>
      </div>

      {showMeasure && (
        <div className="mt-4 space-y-3 border-t border-line pt-4">
          <div className="grid gap-3 sm:grid-cols-2">
            {petMeasureSteps.map((item) => (
              <div
                key={item.step}
                className="rounded-sm border border-line bg-white p-3"
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-forest-900 text-[11px] font-semibold text-white">
                    {item.step}
                  </span>
                  <h4 className="text-xs font-semibold text-forest-900">
                    {item.title}
                  </h4>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
          <p className="rounded-sm border border-gold-400/50 bg-white p-3 text-xs text-forest-900">
            {petMeasureTip}
          </p>
        </div>
      )}

      {showSizeChart && (
        <div className="mt-4 overflow-x-auto border-t border-line pt-4">
          <table className="w-full min-w-[600px] border-collapse bg-white text-left text-xs">
            <thead>
              <tr className="border-b border-line bg-ivory text-forest-900">
                <th className="p-2.5 font-semibold">Size</th>
                <th className="p-2.5 font-semibold">Weight</th>
                <th className="p-2.5 font-semibold">Chest</th>
                <th className="p-2.5 font-semibold">Neck</th>
                <th className="p-2.5 font-semibold">Back length</th>
                <th className="p-2.5 font-semibold">Age range</th>
                <th className="p-2.5 font-semibold">Indian breeds</th>
              </tr>
            </thead>
            <tbody>
              {petSizeChartRows.map((row) => (
                <tr key={row.size} className="border-b border-line">
                  <td className="p-2.5 font-semibold text-forest-900">
                    {row.size}
                  </td>
                  <td className="p-2.5 text-muted">{row.weight}</td>
                  <td className="p-2.5 text-muted">{row.chest}</td>
                  <td className="p-2.5 text-muted">{row.neck}</td>
                  <td className="p-2.5 text-muted">{row.backLength}</td>
                  <td className="p-2.5 text-muted">{row.ageRange}</td>
                  <td className="p-2.5 text-muted">{row.indianBreeds}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {showBreedGuide && (
        <div className="mt-4 grid gap-2.5 border-t border-line pt-4 sm:grid-cols-2">
          {indianBreedGuide.map((item) => (
            <div
              key={item.breed}
              className="rounded-sm border border-line bg-white p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-forest-900">
                  {item.breed}
                </p>
                <span className="rounded-sm bg-forest-900 px-2 py-0.5 text-[10px] font-semibold text-white">
                  {item.size}
                </span>
              </div>
              <p className="mt-1 text-xs text-muted">{item.note}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PetFitFinder