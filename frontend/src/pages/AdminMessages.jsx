
import { useEffect, useState } from 'react'
import { Mail, Trash2, CheckCircle } from 'lucide-react'

function AdminMessages() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')

  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem('wise-token')

      const response = await fetch('http://localhost:5000/api/contact', {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Messages load nahi huay')
      }

      setMessages(data.messages || [])
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchMessages()
  }, [])

  const markAsRead = async (id) => {
    try {
      const token = localStorage.getItem('wise-token')

      const response = await fetch(
        `http://localhost:5000/api/contact/${id}/read`,
        {
          method: 'PATCH',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Update failed')
      }

      setMessages((previous) =>
        previous.map((item) =>
          item._id === id ? { ...item, isRead: true } : item
        )
      )

      setFeedback('Message marked as read')
    } catch (error) {
      setFeedback(error.message)
    }
  }

  const deleteMessage = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) {
      return
    }

    try {
      const token = localStorage.getItem('wise-token')

      const response = await fetch(
        `http://localhost:5000/api/contact/${id}`,
        {
          method: 'DELETE',
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      )

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Delete failed')
      }

      setMessages((previous) =>
        previous.filter((item) => item._id !== id)
      )

      setFeedback('Message deleted successfully')
    } catch (error) {
      setFeedback(error.message)
    }
  }

  if (loading) {
    return <div className="p-10">Loading messages...</div>
  }

  if (error) {
    return <div className="p-10 text-red-600">{error}</div>
  }

  return (
    <main className="min-h-screen bg-[#F5F0E6] px-6 py-14">
      <div className="max-w-6xl mx-auto">

        <div className="mb-10">
          <p className="text-[#A17C3C] text-xs tracking-[5px] uppercase">
            WISE STORE MANAGEMENT
          </p>

          <h1 className="font-serif text-4xl mt-4">
            Contact Messages
          </h1>

          <p className="text-gray-500 mt-3">
            Total Messages: {messages.length}
          </p>
        </div>

        {feedback && (
          <p className="mb-6 text-sm text-[#A17C3C]">
            {feedback}
          </p>
        )}

        {messages.length === 0 ? (
          <div className="bg-white p-10 text-center shadow-sm">
            <Mail className="mx-auto text-[#A17C3C]" size={35} />
            <p className="mt-4 text-gray-500">No messages found.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {messages.map((item) => (
              <div
                key={item._id}
                className="bg-white p-6 md:p-8 shadow-sm"
              >
                <div className="flex flex-col md:flex-row md:justify-between gap-4">

                  <div>
                    <div className="flex items-center gap-3 flex-wrap">
                      <h2 className="font-serif text-2xl">
                        {item.name}
                      </h2>

                      <span
                        className={`px-3 py-1 text-xs ${
                          item.isRead
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {item.isRead ? 'Read' : 'Unread'}
                      </span>
                    </div>

                    <p className="text-sm text-gray-500 mt-2">
                      {item.email}
                    </p>

                    <p className="text-sm text-gray-400 mt-1">
                      {new Date(item.createdAt).toLocaleString()}
                    </p>
                  </div>

                  <div className="flex gap-3">
                    {!item.isRead && (
                      <button
                        onClick={() => markAsRead(item._id)}
                        className="flex items-center gap-2 bg-green-700 text-white px-4 py-2 text-sm hover:bg-green-800"
                      >
                        <CheckCircle size={16} />
                        Mark Read
                      </button>
                    )}

                    <button
                      onClick={() => deleteMessage(item._id)}
                      className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 text-sm hover:bg-red-700"
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>

                </div>

                <div className="mt-6 border-t pt-5">
                  <h3 className="font-semibold text-lg">
                    {item.subject}
                  </h3>

                  <p className="text-gray-600 mt-3 whitespace-pre-wrap">
                    {item.message}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </main>
  )
}

export default AdminMessages
