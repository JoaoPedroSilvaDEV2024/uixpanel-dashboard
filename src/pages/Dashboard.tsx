import { useEffect, useState } from 'react'
import MetricCard from '../components/MetricCard'
import SalesChart from '../components/SalesChart'
import { getDashboardData } from '../services/api'

export default function Dashboard() {
  const [data, setData] = useState<any>(null)

  useEffect(() => {
    getDashboardData().then((res) => {
      setData(res)
    })
  }, [])

  if (!data) {
    return <p>Carregando...</p>
  }

  return (
    <div>
      <h2>Dashboard</h2>

      <div className="row mt-4">

        <div className="col-md-4">
          <MetricCard title="Vendas" value={`R$ ${data.vendas}`} />
        </div>

        <div className="col-md-4">
          <MetricCard title="Usuários" value={`${data.usuarios}`} />
        </div>

        <div className="col-md-4">
          <MetricCard title="Conversão" value={`${data.conversao}%`} />
        </div>

      </div>

      <SalesChart />
    </div>
  )
}