export type LinkItem = {
  label: string
  href: string
  display?: string
}

export type ProfileData = {
  name: string
  title: string
  location: string
  phone: string
  email: string
  website: LinkItem
  github: LinkItem
  contactCtaLabel: string
  summary: string[]
  experience: {
    role: string
    company: string
    time: string
    notes?: string[]
  }[]
  education: {
    degree: string
    school: string
    time: string
  }[]
  skills: {
    group: string
    items: string[]
  }[]
  projects: {
    name: string
    time: string
    subtitle: string
    bullets: string[]
    stack?: string[]
  }[]
  goals: string[]
}

export const profile: ProfileData = {
  name: 'Trần Quang Vinh',
  title: 'Fullstack Developer',
  location: 'Kiên Giang',
  phone: '+84 393 692 526',
  email: 'vinhtq04.dev@gmail.com',
  website: { label: 'Website', href: 'https://www.vinhdev04.com', display: 'www.vinhdev04.com' },
  github: {
    label: 'GitHub',
    href: 'https://github.com/TranQuangVinh04',
    display: 'github.com/TranQuangVinh04',
  },
  contactCtaLabel: 'LIÊN HỆ',
  summary: [
    'Tôi là lập trình viên Fullstack với trọng tâm JavaScript/TypeScript.',
    'Có kinh nghiệm xây dựng hệ thống web từ UI/UX → API → database, ưu tiên code sạch, dễ mở rộng và tối ưu hiệu năng.',
    'Luôn sẵn sàng học hỏi, chủ động đóng góp và cải thiện chất lượng sản phẩm cùng team.',
  ],
  experience: [
    {
      role: 'Thực tập',
      company: 'Công Ty TNHH Công nghệ phần mềm Phúc Lam Phương',
      time: '01/2026 – Hiện tại',
      notes: [
        'Tham gia phát triển tính năng frontend/backend theo yêu cầu sản phẩm.',
        'Làm việc theo quy trình Git, review code, tối ưu UI và API.',
      ],
    },
  ],
  education: [
    {
      degree: 'Bachelor of Information Technology',
      school: 'Nam Can Tho University',
      time: '2022 – 2026',
    },
  ],
  skills: [
    {
      group: 'Frontend',
      items: ['HTML5, CSS3, JavaScript (ES6+)', 'TypeScript', 'React', 'Next.js', 'Redux, Zustand', 'TailwindCSS'],
    },
    {
      group: 'Backend',
      items: ['Node.js, Express.js, NestJS', 'RESTful API, GraphQL', 'WebSockets, gRPC'],
    },
    { group: 'Database', items: ['PostgreSQL', 'MongoDB'] },
    {
      group: 'Other',
      items: ['Data structures & algorithms', 'OOP, Design patterns', 'Debugger', 'Git/GitHub'],
    },
  ],
  projects: [
    {
      name: 'Social Media Platform (Full‑stack)',
      time: '06/2025 – 09/2025',
      subtitle: 'Ứng dụng mạng xã hội full‑stack',
      bullets: [
        'Xây dựng nền tảng mạng xã hội với đăng ký/đăng nhập, đăng bài kèm media, like/comment, follow, chat real‑time, notifications và admin panel.',
        'Thiết kế RESTful APIs, validation (Zod), error handling; tích hợp upload media (Cloudinary) và realtime (Socket.io).',
        'Triển khai UI responsive với React + Tailwind; state management bằng Zustand; tối ưu trải nghiệm bằng loading/error states.',
      ],
      stack: [
        'React 19, TypeScript, Vite, TailwindCSS, Zustand',
        'Node.js, Express, MongoDB, Mongoose, JWT, Socket.io, Cloudinary',
      ],
    },
    {
      name: 'Hệ thống vé sự kiện chống giả mạo (ERC‑1155) + QR Check‑in',
      time: '01/2026 – 02/2026',
      subtitle: 'Web3 ticketing: on‑chain purchase + off‑chain persistence + QR payload',
      bullets: [
        'Wallet authentication: triển khai flow Nonce → SignMessage → Verify signature → cấp JWT → API /me (không cần mật khẩu).',
        'On‑chain ticketing (ERC‑1155): đọc price/type/metadata URI, thực hiện buyTicket từ frontend (Wagmi/Viem) và chờ confirm transaction.',
        'Off‑chain persistence: sau khi mua thành công, frontend gọi backend lưu purchase vào PostgreSQL (Prisma) để truy vấn nhanh trang Profile.',
        'Ticket view + QR: từ /me lấy danh sách contract cần quét, quét balanceOf để hiển thị “My Tickets” và generate QR payload phục vụ check‑in.',
      ],
      stack: [
        'React, TypeScript, Vite, Tailwind, Wagmi + Viem, RainbowKit, React Query, Axios',
        'Node.js, Express, Prisma, PostgreSQL, Ethers, Zod, JWT, Helmet/CORS',
      ],
    },
  ],
  goals: [
    'Làm việc trong môi trường có tinh thần chia sẻ và phản biện tích cực để cùng nâng chất lượng sản phẩm.',
    'Tập trung nâng cao kỹ năng backend, kiến trúc hệ thống và phát hành sản phẩm ổn định.',
    'Đóng góp vào các tính năng có tác động lớn tới người dùng, ưu tiên security và hiệu năng.',
  ],
}

