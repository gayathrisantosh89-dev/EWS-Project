import { BarChart2 } from 'lucide-react'
import IntelligenceWorkspace from '../IntelligenceWorkspace'
import SectorHeatmapWidget from '../zone-portfolio/SectorHeatmapWidget'
import BranchRiskTable from '../zone-portfolio/BranchRiskTable'
import ExposureConcentration from '../zone-portfolio/ExposureConcentration'
import RiskMigrationFunnel from '../zone-portfolio/RiskMigrationFunnel'
import type { SectorRisk, BranchRisk, RiskMigrationStage } from '../../types'

interface Props {
  sectorRisk: SectorRisk[]
  sectorRiskLoading: boolean
  branchRisk: BranchRisk[]
  branchRiskLoading: boolean
  riskMigration: RiskMigrationStage[]
  migrationLoading: boolean
  delay?: number
}

export default function PortfolioAnalyticsWorkspace({
  sectorRisk,
  sectorRiskLoading,
  branchRisk,
  branchRiskLoading,
  riskMigration,
  migrationLoading,
  delay = 0,
}: Props) {
  const criticalSectors = sectorRisk.filter(s => s.riskLevel === 'critical').length
  const highRiskBranches = branchRisk.filter(b => b.riskLevel === 'critical' || b.riskLevel === 'high').length

  const TABS = [
    {
      id: 'sector',
      label: 'Sector View',
      badge: criticalSectors > 0 ? criticalSectors : undefined,
      badgeColor: 'bg-red-100 text-red-700',
    },
    {
      id: 'branch',
      label: 'Branch View',
      badge: highRiskBranches > 0 ? highRiskBranches : undefined,
      badgeColor: 'bg-orange-100 text-orange-700',
    },
    { id: 'exposure', label: 'Exposure View' },
    { id: 'migration', label: 'Migration View' },
  ]

  return (
    <IntelligenceWorkspace
      title="Portfolio Analytics"
      description="Sector risk intensity · branch performance ranking · exposure concentration · risk migration flow"
      icon={BarChart2}
      iconBg="bg-indigo-50"
      iconColor="text-indigo-600"
      accentColor="#6366F1"
      tabs={TABS}
      defaultTab="sector"
      delay={delay}
    >
      {(activeTab) => {
        if (activeTab === 'sector')
          return <SectorHeatmapWidget sectors={sectorRisk} loading={sectorRiskLoading} />
        if (activeTab === 'branch')
          return <BranchRiskTable branches={branchRisk} loading={branchRiskLoading} />
        if (activeTab === 'exposure')
          return <ExposureConcentration loading={false} />
        if (activeTab === 'migration')
          return <RiskMigrationFunnel stages={riskMigration} loading={migrationLoading} />
        return null
      }}
    </IntelligenceWorkspace>
  )
}
