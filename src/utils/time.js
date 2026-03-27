import dayjs from 'dayjs'
import relativeTime from 'dayjs/plugin/relativeTime'

dayjs.extend(relativeTime)

export const timeAgo = (timestamp) => dayjs(timestamp).fromNow()

export const formatDate = (timestamp) => dayjs(timestamp).format('DD MMM YYYY, h:mm A')

export const formatShortDate = (timestamp) => dayjs(timestamp).format('DD MMM, h:mm A')
