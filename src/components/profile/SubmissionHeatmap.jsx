import HeatMap from '@uiw/react-heat-map'
import { useSelector } from 'react-redux'
import { generateHeatmapData } from '../../data/dummy'

// Panel color scheme for the dark and light themes (from the assignment).
const pannelColor = {
  dark: {
    0: '#fadfc3',
    2: '#fcca95',
    4: '#fcbc77',
    10: '#ffaf59',
    20: '#fc9b32',
    30: '#fa5902',
  },
  light: {
    0: '#b89ffc',
    2: '#916afc',
    4: '#7e52f7',
    10: '#6f3cfa',
    20: '#5a1fff',
    30: '#2f03ad',
  },
}

const heatmapData = generateHeatmapData()

// Submission strikes heatmap: number of accepted submissions over the last year.
export default function SubmissionHeatmap() {
  const theme = useSelector((state) => state.theme.mode)

  const startDate = new Date()
  startDate.setFullYear(startDate.getFullYear() - 1)

  return (
    <div className="overflow-auto rounded-xl bg-nav-light p-4 shadow dark:bg-nav-dark">
      <h2 className="mb-4 text-lg font-semibold">Submissions in the last year</h2>
      <HeatMap
        value={heatmapData}
        startDate={startDate}
        endDate={new Date()}
        width={720}
        rectSize={11}
        legendCellSize={0}
        panelColors={pannelColor[theme]}
        rectProps={{ rx: 2 }}
        style={{ color: theme === 'dark' ? '#fff' : '#000' }}
      />
    </div>
  )
}
