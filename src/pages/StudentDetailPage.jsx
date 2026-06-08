import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function StudentDetailPage() {
  const { CEF } = useParams()
  const navigate = useNavigate()
  const [student, setStudent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  useEffect(() => {
    const fetchStudent = async () => {
      setLoading(true)
      setError(null)
      try {
        const { data } = await axios.get(
          `https://students203204.vercel.app/api/students/${CEF}`
        )
        setStudent(data)
      } catch {
        setError("Étudiant introuvable ou erreur réseau.")
      } finally {
        setLoading(false)
      }
    }
    fetchStudent()
  }, [CEF])

  return (
    <div className="page">
      <div className="hero">
        <div className="hero-icon">👤</div>
        <h1>Fiche Étudiant</h1>
        <p className="hero-sub">Détails complets de l'étudiant sélectionné</p>
      </div>

      <div className="card detail-card">
        {loading && (
          <div className="state-box">
            <div className="spinner" />
            <span>Chargement...</span>
          </div>
        )}

        {error && !loading && (
          <div className="state-box error">⚠️ {error}</div>
        )}

        {!loading && !error && student && (
          <div className="detail-grid">
            <div className="detail-avatar">
              {student.prenom?.[0]}{student.nom?.[0]}
            </div>

            <div className="detail-info">
              <div className="detail-name">
                {student.prenom} {student.nom}
              </div>
              <span className={`group-tag group-${student.group}`}>{student.group}</span>
            </div>

            <div className="detail-fields">
              <div className="detail-field">
                <span className="field-label">CEF</span>
                <span className="field-value cef-badge">{student.CEF}</span>
              </div>
              <div className="detail-field">
                <span className="field-label">Nom</span>
                <span className="field-value">{student.nom}</span>
              </div>
              <div className="detail-field">
                <span className="field-label">Prénom</span>
                <span className="field-value">{student.prenom}</span>
              </div>
              <div className="detail-field">
                <span className="field-label">Groupe</span>
                <span className="field-value">{student.group}</span>
              </div>
            </div>
          </div>
        )}

        <div className="back-bar">
          <button className="back-btn" onClick={() => navigate('/')}>
            ← Retour à la liste
          </button>
        </div>
      </div>
    </div>
  )
}
