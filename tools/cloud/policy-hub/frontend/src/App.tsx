import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import PolicyList from './pages/PolicyList'
import PolicyDetail from './pages/PolicyDetail'
import CreatePolicy from './pages/CreatePolicy'

function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<PolicyList />} />
          <Route path="/policies" element={<PolicyList />} />
          <Route path="/policies/new" element={<CreatePolicy />} />
          <Route path="/policies/:id" element={<PolicyDetail />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
