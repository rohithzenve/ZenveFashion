import { useState } from 'react'
import { ChevronDown, ChevronUp, Ruler } from 'lucide-react'
import { humanSizeCharts } from '../../data/sizeGuideData'

function HumanSizeChart({ audience, twinFor }) {
  const [isOpen, setIsOpen] = useState(false)

  const chartKey =
    audience === 'women' || twinFor === 'women' ? 'women' : 'men'
  const rows = humanSizeCharts[chartKey]

  return (
    <div>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 text-xs font-medium text-forest-900 underline"
      >
        <Ruler size={14} className="text-gold-400" />
        {isOpen ? 'Hide size chart' : 'View size chart'}
        {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
      </button>

      {isOpen && (
        <div className="mt-3 overflow-x-auto rounded-sm border border-line bg-white">
          <table className="w-full border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-line bg-ivory text-forest-900">
                <th className="p-2.5 font-semibold">Size</th>
                <th className="p-2.5 font-semibold">Chest</th>
                <th className="p-2.5 font-semibold">Waist</th>
                <th className="p-2.5 font-semibold">Shoulder</th>
                <th className="p-2.5 font-semibold">Length</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row) => (
                <tr key={row.size} className="border-b border-line">
                  <td className="p-2.5 font-semibold text-forest-900">
                    {row.size}
                  </td>
                  <td className="p-2.5 text-muted">{row.chest}</td>
                  <td className="p-2.5 text-muted">{row.waist}</td>
                  <td className="p-2.5 text-muted">{row.shoulder}</td>
                  <td className="p-2.5 text-muted">{row.length}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default HumanSizeChart