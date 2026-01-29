export type LinkItem = {
  label: string
  href: string
  display?: string
}

export type SkillItem = {
  name: string
  level: number // 0 - 100
}

export type ProjectItem = {
  name: string
  role: string
  time: string
  description: string
  stack: string[]
  demo?: LinkItem
  github?: LinkItem
}

export type ProfileData = {
  brand?: string
  name: string
  headline: string
  introLines: string[]
  location: string
  phone: string
  email: string
  website?: LinkItem
  github?: LinkItem
  cv?: LinkItem
  nav: { label: string; href: `#${string}` }[]
  about: {
    summary?: string[]
    objectives?: string[]
    experience?: { company: string; role: string; time: string; details?: string[] }[]
    education: {
      time: string
      major: string
      school: string
      gpa?: string
      highlights?: string
    }
    activities: { title: string; items: string[] }[]
  }
  skills: SkillItem[]
  skillGroups?: { title: string; items: string[] }[]
  projects: ProjectItem[]
  contact: {
    note?: string
    googleForm?: LinkItem
    qr?: { src: string; alt: string }
  }
  footer: { copyright: string }
}

// Nội dung trang được cấu hình tại đây.
// Chỉ cần sửa data bên dưới để cập nhật toàn bộ website.
export const profile: ProfileData = {
  brand: 'VinhDev',
  name: 'Trần Quang Vinh',
  headline: 'FullStack Developer',
  introLines: [
    'Lập trình viên Fullstack với ngôn ngữ làm việc chính là JavaScript/TypeScript.',
    'Có nền tảng CS, OOP và Design Patterns; làm việc độc lập và phối hợp nhóm hiệu quả.',
    'Chủ động học hỏi, tiếp thu góp ý và liên tục cải thiện chất lượng sản phẩm.',
  ],
  location: 'Kiên Giang',
  phone: '+84-339-692-526',
  email: 'vinhtq04.dev@gmail.com',
  website: { label: 'Website', href: 'https://www.vinhdev04.com', display: 'www.vinhdev04.com' },
  github: { label: 'GitHub', href: 'https://github.com/TranQuangVinh04', display: 'github.com/TranQuangVinh04' },
  // Đặt link tới file CV (ví dụ: /cv.pdf) nếu bạn bỏ CV vào `public/`.
  // File nằm trong `public/TranQuangVinhCV.pdf` sẽ được serve tại `/TranQuangVinhCV.pdf`
  cv: { label: 'Tải CV', href: '/TranQuangVinhCV.pdf', display: 'TranQuangVinhCV.pdf' },
  nav: [
    { label: 'Trang chủ', href: '#home' },
    { label: 'Giới thiệu', href: '#about' },
    { label: 'Kỹ năng', href: '#skills' },
    { label: 'Dự án', href: '#projects' },
    { label: 'Liên hệ', href: '#contact' },
  ],
  about: {
    summary: [
      'Tôi là lập trình viên Fullstack với ngôn ngữ làm việc chính là JavaScript/TypeScript. Tôi có khả năng tự học tốt, chủ động tìm hiểu và tiếp cận các công nghệ mới.',
      'Tôi sở hữu nền tảng vững về Computer Science (CS), OOP và Design Patterns, có thể làm việc độc lập cũng như phối hợp hiệu quả trong nhóm.',
      'Tôi luôn sẵn sàng học hỏi, tiếp thu ý kiến đóng góp và không ngừng cải thiện chất lượng sản phẩm cũng như kỹ năng chuyên môn.',
    ],
    experience: [
      {
        company: 'Công TNHH Công nghệ phần mềm Phúc Lam Phương',
        role: 'Thực tập',
        time: '01/2026 - Hiện tại',
      },
    ],
    objectives: [
      'Làm việc trong môi trường đội nhóm, nơi tôi có thể giao tiếp hiệu quả, chia sẻ ý tưởng và học hỏi kinh nghiệm từ các lập trình viên có kinh nghiệm.',
      'Được tham gia và làm việc trực tiếp với các dự án thực tế nhằm nâng cao kỹ năng backend, đồng thời hiểu rõ cách các hệ thống production được xây dựng, vận hành và bảo trì.',
      'Không ngừng cải thiện kỹ năng chuyên môn và kỹ năng mềm, sẵn sàng đón nhận thử thách mới và đóng góp vào việc xây dựng các tính năng ổn định, mang lại giá trị thực cho công ty.',
    ],
    education: {
      time: '2022 - 2026',
      major: 'Bachelor of Information Technology',
      school: 'Nam Can Tho University',
    },
    activities: [
      {
        title: 'Other',
        items: [
          'Data structures and algorithms',
          'OOP, Design pattern',
          'Debugger',
          'Git/Github',
        ],
      },
    ],
  },
  skills: [
    { name: 'HTML5/CSS3', level: 90 },
    { name: 'JavaScript (ES6+)', level: 85 },
    { name: 'TypeScript', level: 85 },
    { name: 'React / Next.js', level: 85 },
    { name: 'Node.js (Express/Nest)', level: 80 },
    { name: 'TailwindCSS', level: 80 },
    { name: 'MongoDB / PostgreSQL', level: 75 },
    { name: 'Git/GitHub', level: 85 },
  ],
  skillGroups: [
    {
      title: 'Frontend',
      items: ['HTML5, CSS3, JavaScript (ES6+)', 'TypeScript', 'React, Next.js', 'Redux, Zustand', 'TailwindCSS'],
    },
    {
      title: 'Backend',
      items: ['Node.js, Express.js, Nest.js', 'RESTful API, GraphQL', 'WebSockets, gRPC'],
    },
    { title: 'Database', items: ['PostgreSQL, MongoDB'] },
    { title: 'Other', items: ['Data structures and algorithms', 'OOP, Design pattern', 'Debugger', 'Git/Github'] },
  ],
  projects: [
    {
      name: 'Ứng dụng mạng xã hội full-stack',
      role: 'Fullstack',
      time: '06/2025 - 09/2025',
      description:
        'Xây dựng ứng dụng mạng xã hội hoàn chỉnh: đăng ký/đăng nhập, đăng bài với media, like/comment, follow, chat real-time, thông báo và admin panel.',
      stack: ['TypeScript', 'React', 'Node.js', 'MongoDB', 'Socket.io'],
    },
    {
      name: 'Hệ thống vé sự kiện chống giả mạo (Blockchain ERC-1155) + QR Check-in',
      role: 'Fullstack',
      time: '01/2026 - 02/2026',
      description:
        'Web app full-stack: kết nối ví, ký message để đăng nhập, xem danh sách sự kiện gắn với contract ERC-1155, mua vé on-chain, đồng bộ lịch sử mua vé về backend, hiển thị vé đang sở hữu kèm QR payload phục vụ check-in.',
      stack: ['Blockchain (ERC-1155)', 'QR Check-in', 'Fullstack Web App'],
    },
  ],
  contact: {
    note: 'Sẵn sàng trao đổi về cơ hội thực tập và làm việc.',
    // Nhét link Google Form của bạn vào đây
    googleForm: { label: 'Mở Google Form', href: 'https://docs.google.com/forms/d/e/1FAIpQLScULMtsUYbM7A62bogAR6NWn_13sjbAjMGCTdDf_R1UOsN6TQ/viewform?usp=publish-editor' },
    // Nếu bạn có QR thật, bỏ file vào `public/qr.png` rồi dùng src = '/qr.png'
    qr: { src: '/qr1.png', alt: 'QR Code' },
  },
  footer: { copyright: `© ${new Date().getFullYear()} Trần Quang Vinh. All rights reserved.` },
}

