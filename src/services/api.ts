export function getDashboardData() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        vendas: 15800,
        usuarios: 1820,
        conversao: 4.1
      })
    }, 1000) // simula delay da API
  })
}