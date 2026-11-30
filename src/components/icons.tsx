// 탭바 아이콘 (currentColor로 색이 바뀌어요)
const base = { width: 24, height: 24, viewBox: '0 0 24 24', fill: 'currentColor', 'aria-hidden': true } as const

export const IconPig = () => (
  <svg {...base}>
    <path d="M19.5 9.5 21 8v4l-1.6.6A8 8 0 0 1 16 16.6V20h-3v-2.6a9 9 0 0 1-2 0V20H8v-3.4A7 7 0 0 1 4.3 12H3v-2h1.3A7.5 7.5 0 0 1 9 5.2V3l2.6 2a9 9 0 0 1 1.4-.1c3 0 5.4 1.8 6.5 4.6Z" />
    <circle cx="15.5" cy="10" r="1.1" fill="#fff" />
  </svg>
)

export const IconCalendar = () => (
  <svg {...base}>
    <path d="M7 2h2v2h6V2h2v2h2a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2V2Zm12 7H5v10h14V9Z" />
  </svg>
)

export const IconSettings = () => (
  <svg {...base}>
    <path d="M13.8 2.5 14.3 5a7.5 7.5 0 0 1 1.9 1.1l2.4-.8 1.8 3.1-1.9 1.7a7.6 7.6 0 0 1 0 2.2l1.9 1.7-1.8 3.1-2.4-.8a7.5 7.5 0 0 1-1.9 1.1l-.5 2.5h-3.6l-.5-2.5a7.5 7.5 0 0 1-1.9-1.1l-2.4.8-1.8-3.1 1.9-1.7a7.6 7.6 0 0 1 0-2.2L3.6 8.4l1.8-3.1 2.4.8A7.5 7.5 0 0 1 9.7 5l.5-2.5h3.6ZM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
  </svg>
)
