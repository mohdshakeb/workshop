import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)

export const timeAgo = (timestamp) => dayjs(timestamp).fromNow()

export const formatDate = (timestamp) => dayjs(timestamp).format('DD MMM YYYY, h:mm A')

export const formatShortDate = (timestamp) => dayjs(timestamp).format('DD MMM, h:mm A')

export const formatDuration = (startISO, endISO) => {
  if (!startISO || !endISO) return null
  const diffMs = new Date(endISO) - new Date(startISO)
  if (diffMs <= 0) return null
  const totalMinutes = Math.round(diffMs / 60000)
  if (totalMinutes < 60) return `${totalMinutes} min`
  const hours = Math.floor(totalMinutes / 60)
  const minutes = totalMinutes % 60
  if (minutes === 0) return `${hours}h`
  return `${hours}h ${minutes}min`
}
