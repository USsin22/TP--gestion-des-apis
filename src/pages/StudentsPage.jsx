import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

const API_BASE = 'https://students203204.vercel.app/api'

const FILTERS = [
  { label: 'Tous',     url: `${API_BASE}/students` },
  { label: 'Group203', url: `${API_BASE}/groups/group203` },
  { label: 'Group204', url: `${API_BASE}/groups/group204` },
]

export default function StudentsPage() {
  const [students, setStudents]     = useState([])
  const [loading, setLoading]       = useState(true)
  const [error, setError]           = useState(null)
  const [activeFilter, setActiveFilter] = useState(0)
  const navigate = useNavigate()

  const fetchStudents = async (url) => {
    setLoading(true)
    setError(null)
    try {
      const { data } = await axios.get(url)
      setStudents(Array.isArray(data) ? data : [])
    } catch {
      setError('Erreur lors du chargement des données.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStudents(FILTERS[0].url)
  }, [])

  const handleFilter = (index) => {
    setActiveFilter(index)
    fetchStudents(FILTERS[index].url)
  }

  return (
    <div className="page">
      <div className="hero">
        <div className="hero-icon">🎓</div>
        <h1>Liste des Étudiants</h1>
        <p className="hero-sub">Consultez et filtrez les étudiants par groupe</p>
      </div>

      <div className="card">
        {/* Filter Buttons */}
        <div className="filter-bar">
          {FILTERS.map((f, i) => (
            <button
              key={f.label}
              className={`filter-btn ${activeFilter === i ? 'active' : ''}`}
              onClick={() => handleFilter(i)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* State indicators */}
        {loading && (
          <div className="state-box">
            <div className="spinner" />
            <span>Chargement...</span>
          </div>
        )}

        {error && !loading && (
          <div className="state-box error">⚠️ {error}</div>
        )}

        {/* Table */}
        {!loading && !error && (
          <>
            <div className="table-meta">
              <span className="count-badge">{students.length} étudiant{students.length !== 1 ? 's' : ''}</span>
            </div>
            <div className="table-wrapper">
              <table>
                <thead>
                  <tr>
                    <th>CEF</th>
                    <th>Nom</th>
                    <th>Prénom</th>
                    <th>Group</th>
                  </tr>
                </thead>
                <tbody>
                  {students.length === 0 ? (
                    <tr>
                      <td colSpan={4} className="empty">Aucun étudiant trouvé.</td>
                    </tr>
                  ) : (
                    students.map((s) => (
                      <tr
                        key={s.CEF}
                        className="clickable-row"
                        onClick={() => navigate(`/student/${s.CEF}`)}
                        title="Voir les détails"
                      >
                        <td><span className="cef-badge">{s.CEF}</span></td>
                        <td>{s.nom}</td>
                        <td>{s.prenom}</td>
                        <td><span className={`group-tag group-${s.group}`}>{s.group}</span></td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
