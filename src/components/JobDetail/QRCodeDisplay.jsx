import QRCode from 'react-qr-code'

export default function QRCodeDisplay({ value, size = 96 }) {
  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="bg-white p-2 rounded-lg">
        <QRCode value={value} size={size} />
      </div>
      <span className="text-[10px] font-mono text-muted">{value}</span>
    </div>
  )
}
