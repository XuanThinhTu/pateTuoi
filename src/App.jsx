import { useEffect, useState } from 'react'
import catDailyImage from './assets/cat-daily.jpg'
import catKittenImage from './assets/cat-kitten.jpg'
import catPickyImage from './assets/cat-picky.jpg'
import catSensitiveImage from './assets/cat-sensitive.jpg'
import heroImage from './assets/hero-pate.jpg'
import lifestyleImage from './assets/lifestyle-pate.jpg'
import sliderCookedImage from './assets/slider-cooked.jpg'
import sliderRawImage from './assets/slider-raw.jpg'
import ScrollImageSlider from './ScrollImageSlider'
import BlogPage from './BlogPage'
import WhyFreshPage from './WhyFreshPage'
import './App.css'

const FRESH_SLIDER_BASE_IMAGE = sliderCookedImage
const FRESH_SLIDER_REVEAL_IMAGE = sliderRawImage

const ZALO_PHONE = '0966099132'
const HOTLINE_DISPLAY = '0966 099 132'

const tickerItems = [
  'Nấu mới theo mẻ nhỏ mỗi ngày',
  'Giao lạnh tận nơi trong ngày',
  '100% thịt & rau củ thật, không chất bảo quản',
  'Tư vấn khẩu phần trực tiếp qua Zalo',
]

const WHY_FRESH_PATH = '/vi-sao-chon-pate-tuoi'
const BLOG_PATH = '/blog'

const menuItems = [
  { label: 'Trang chủ', href: '/', page: 'home' },
  { label: 'Vì sao chọn tươi?', href: WHY_FRESH_PATH, page: 'why-fresh' },
  { label: 'Thực đơn', href: '/#menu', hash: '#menu' },
  { label: 'Cách đặt', href: '/#how-it-works', hash: '#how-it-works' },
  { label: 'Hỏi đáp', href: '/#faq', hash: '#faq' },
  { label: 'Blog', href: BLOG_PATH, page: 'blog' },
]

const supportCategories = [
  {
    id: 'picky',
    label: 'Bé kén ăn',
    caption: 'Thơm mùi thịt nấu chín tự nhiên, kích thích vị giác.',
    image: catPickyImage,
    position: 'center 58%',
    note: 'Bé hơi kén ăn, muốn thử vị thơm dễ ăn',
  },
  {
    id: 'daily',
    label: 'Chăm sóc mỗi ngày',
    caption: 'Cân bằng đạm và rau củ cho bữa ăn đủ chất lâu dài.',
    image: catDailyImage,
    position: 'center 58%',
    note: 'Muốn tìm pate tươi ăn hằng ngày',
  },
  {
    id: 'junior',
    label: 'Mèo con đang lớn',
    caption: 'Kết cấu mềm mịn, dễ nhai và giàu năng lượng phát triển.',
    image: catKittenImage,
    position: 'center 62%',
    note: 'Mèo con dưới 1 tuổi cần pate mềm mịn',
  },
  {
    id: 'sensitive',
    label: 'Bụng nhạy cảm',
    caption: 'Công thức tối giản, không phụ gia hay tinh bột độn.',
    image: catSensitiveImage,
    position: 'center 55%',
    note: 'Bé bụng nhạy cảm, cần vị thanh nhẹ dễ tiêu',
  },
]

const freshHighlights = [
  {
    id: '01',
    icon: 'pot',
    title: 'Nấu chín nhẹ, không chế biến công nghiệp',
    description:
      'Mỗi mẻ pate được hấp và nấu chậm ở nhiệt độ vừa phải để giữ trọn vị ngọt tự nhiên của thịt và vitamin từ rau củ.',
  },
  {
    id: '02',
    icon: 'sparkle',
    title: 'Thấy rõ thay đổi từ lông đến chiếc bụng',
    description:
      'Bữa ăn giàu ẩm và đạm thật giúp bé ăn ngon miệng hơn, uống nước tự nhiên hơn và tiêu hóa êm ái mỗi ngày.',
  },
  {
    id: '03',
    icon: 'leaf',
    title: 'Nguyên liệu đọc được tên, không đoán mò',
    description:
      'Liệt kê minh bạch từng thành phần thịt, rau củ, dầu cá. Không phẩm màu, không hương liệu nhân tạo, không chất bảo quản.',
  },
]

const products = [
  {
    id: 'ga-bi-do',
    icon: 'chicken',
    name: 'Gà ta & bí đỏ',
    category: 'gentle',
    badgeLabel: 'Mèo mọi lứa tuổi',
    note: 'Mềm mịn · Dễ ăn',
    description: 'Ức gà ta xay mịn cùng bí đỏ ngọt tự nhiên, thơm dịu rất hợp với mèo kén ăn.',
    ingredients: ['Gà ta', 'Gan gà', 'Bí đỏ', 'Cà rốt'],
  },
  {
    id: 'ca-hoi-rau-xanh',
    icon: 'fish',
    name: 'Cá hồi & rau xanh',
    category: 'rich',
    badgeLabel: 'Dưỡng lông mượt',
    note: 'Thơm béo · Giàu Omega-3',
    description: 'Giàu Omega-3 từ cá hồi kết hợp ức gà và rau bina giúp dưỡng da, giảm rụng lông.',
    ingredients: ['Cá hồi', 'Ức gà', 'Rau bina', 'Dầu cá'],
  },
  {
    id: 'bo-khoai-lang',
    icon: 'beef',
    name: 'Bò & khoai lang',
    category: 'rich',
    badgeLabel: 'Tăng cân · Khỏe dáng',
    note: 'Đậm vị · Nhiều năng lượng',
    description: 'Thịt bò nạc hầm mềm cùng khoai lang mật và đậu Hà Lan cho bé mèo cần tăng cân, giàu đạm.',
    ingredients: ['Thịt bò', 'Khoai lang', 'Đậu Hà Lan', 'Cà rốt'],
  },
  {
    id: 'ga-tay-ca-rot',
    icon: 'turkey',
    name: 'Gà tây & cà rốt',
    category: 'gentle',
    badgeLabel: 'Bụng nhạy cảm',
    note: 'Thanh nhẹ · Dễ tiêu',
    description: 'Nguồn đạm nạc ít béo phối hợp rau củ xanh, dịu nhẹ cho các bé mèo bụng nhạy cảm.',
    ingredients: ['Gà tây', 'Cà rốt', 'Bí xanh', 'Trứng gà'],
  },
]

const comparisonRows = [
  { label: 'Thịt & rau củ tươi chuẩn người ăn', bepNho: true, kibble: false, canned: false },
  { label: 'Nấu mới theo mẻ nhỏ, không chất bảo quản', bepNho: true, kibble: false, canned: false },
  { label: 'Giàu độ ẩm tự nhiên, tốt cho tiêu hóa & thận', bepNho: true, kibble: false, canned: true },
  { label: 'Không bột độn, không hương liệu nhân tạo', bepNho: true, kibble: false, canned: false },
  { label: 'Tư vấn phối vị & khẩu phần theo từng bé', bepNho: true, kibble: false, canned: false },
]

const steps = [
  {
    number: '01',
    title: 'Kể Bếp nghe về bé mèo',
    description: 'Chia sẻ độ tuổi, cân nặng và thói quen ăn uống để Bếp gợi ý khẩu phần hợp lý cho bé.',
  },
  {
    number: '02',
    title: 'Chọn vị bé thích',
    description: 'Phối nhiều vị trong cùng đơn để bé đổi bữa liên tục mà không bị ngán.',
  },
  {
    number: '03',
    title: 'Nhận pate lạnh tận nhà',
    description: 'Bếp nấu mới, đóng hộp kín gọn gàng và giao lạnh đúng khung giờ bạn hẹn.',
  },
]

const reviewTabs = [
  { key: 'picky', label: 'Mèo kén ăn' },
  { key: 'coat', label: 'Lông mượt khỏe' },
  { key: 'tummy', label: 'Bụng dễ tiêu' },
]

const reviewsByTab = {
  picky: [
    {
      title: 'Sạch bát trong 3 phút',
      quote: '“Mèo nhà mình đổi mấy loại hạt vẫn bỏ bữa, từ lúc trộn pate Gà ta & bí đỏ là đứng chờ ngay cửa bếp.”',
      author: 'Chị Minh Anh · Bé Miu (3 tuổi)',
      tag: 'Phản hồi mẫu',
    },
    {
      title: 'Mở hộp ra thơm mùi thịt thật',
      quote: '“Không bị mùi nồng như đồ hộp công nghiệp, nhìn rõ từng sợi thịt và bí đỏ nên mình rất yên tâm.”',
      author: 'Anh Hoàng Nam · Bé Bơ (mèo mướp)',
      tag: 'Phản hồi mẫu',
    },
    {
      title: 'Đổi vị liên tục không ngán',
      quote: '“Mỗi tuần mình đặt xen kẽ 2 vị gà và cá hồi, bé ăn đều cả tuần mà không còn kén như trước.”',
      author: 'Bạn Thảo Vy · 2 bé mèo Anh',
      tag: 'Phản hồi mẫu',
    },
  ],
  coat: [
    {
      title: 'Lông mềm và đỡ rụng hẳn',
      quote: '“Dùng vị Cá hồi & rau xanh gần một tháng thấy lông bé mượt hơn, ôm lên tay rất thích.”',
      author: 'Chị Lan Phương · Bé Sữa',
      tag: 'Phản hồi mẫu',
    },
    {
      title: 'Bé ăn khỏe, dáng chắc hơn',
      quote: '“Bé nhà mình trước hơi gầy, chuyển sang pate Bò & khoai lang thấy có da có thịt và nhanh nhẹn hơn hẳn.”',
      author: 'Anh Quốc Bảo · Bé Lu (mèo ta)',
      tag: 'Phản hồi mẫu',
    },
    {
      title: 'Uống nước đủ hơn nhờ thức ăn ẩm',
      quote: '“Mèo lười uống nước mà ăn pate tươi thấy đi vệ sinh đều đặn, mình đỡ lo hơn hẳn.”',
      author: 'Chị Ngọc Hân · Bé Cam',
      tag: 'Phản hồi mẫu',
    },
  ],
  tummy: [
    {
      title: 'Êm bụng ngay từ tuần đầu',
      quote: '“Bé nhà mình bụng yếu hay bị đi ngoài khi đổi đồ ăn, nhưng vị Gà tây & cà rốt rất nhẹ và dễ tiêu.”',
      author: 'Chị Thu Trang · Bé Mochi',
      tag: 'Phản hồi mẫu',
    },
    {
      title: 'Đóng hộp chia sẵn sạch sẽ',
      quote: '“Bếp chia hộp gọn, bỏ ngăn mát lấy ra hâm ấm nhẹ là ăn ngay, không phải lo bảo quản rườm rà.”',
      author: 'Anh Đức Huy · Bé Bắp',
      tag: 'Phản hồi mẫu',
    },
    {
      title: 'Tư vấn qua Zalo rất kỹ',
      quote: '“Nhắn hỏi khẩu phần cho bé mèo 4kg được Bếp hướng dẫn cách chuyển bữa từng bước cực kỳ dễ hiểu.”',
      author: 'Bạn Khánh Linh · Bé Bông',
      tag: 'Phản hồi mẫu',
    },
  ],
}

const faqs = [
  {
    question: 'Pate tươi bảo quản được bao lâu?',
    answer:
      'Pate tươi không chất bảo quản nên bảo quản ngăn mát 3–5 ngày hoặc ngăn đông đến 30 ngày (hãy thay bằng thời hạn kiểm nghiệm thực tế của Bếp Nhỏ). Khi ăn chỉ cần rã đông tự nhiên trong ngăn mát và hâm ấm nhẹ.',
  },
  {
    question: 'Làm sao biết khẩu phần phù hợp cho bé mèo nhà mình?',
    answer:
      'Khẩu phần phụ thuộc vào độ tuổi, cân nặng và mức vận động của bé mèo. Bạn chỉ cần điền nhanh ở khung tư vấn Zalo bên trên, Bếp sẽ gợi ý lượng ăn mỗi bữa cụ thể cho bé.',
  },
  {
    question: 'Bếp Nhỏ có giao lạnh trong ngày không?',
    answer:
      'Bếp nhận đơn theo mẻ và giao lạnh giữ nhiệt trong ngày tại khu vực nội thành. Hãy cập nhật khu vực giao, khung giờ chốt đơn và phí ship thực tế của cửa hàng tại đây.',
  },
  {
    question: 'Bé đang ăn hạt chuyển sang pate tươi như thế nào?',
    answer:
      'Nên trộn 25% pate tươi cùng thức ăn cũ trong 2–3 ngày đầu, sau đó tăng dần lên 50% rồi 100% trong vòng 7 ngày để bụng bé làm quen nhẹ nhàng.',
  },
]

function ArrowIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 12h13M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CheckCircleIcon({ positive = true }) {
  return positive ? (
    <span className="status-circle is-yes" aria-label="Có">
      <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M5 12.5l4.5 4.5L19 7.5"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  ) : (
    <span className="status-circle is-no" aria-label="Không">
      <svg width="15" height="15" viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M7 7l10 10M17 7L7 17"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </svg>
    </span>
  )
}

function StarRow() {
  return (
    <div className="star-row" aria-label="Đánh giá 5 sao">
      {[0, 1, 2, 3, 4].map((star) => (
        <span className="star-box" key={star} aria-hidden="true">
          ★
        </span>
      ))}
    </div>
  )
}

function LineIcon({ type }) {
  switch (type) {
    case 'pot':
      return (
        <svg viewBox="0 0 48 48" className="line-icon" aria-hidden="true">
          <path d="M12 22h24v12a6 6 0 0 1-6 6H18a6 6 0 0 1-6-6V22Z" fill="#FFF" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M9 22h30M18 14c0-2 2-3 2-5M24 14c0-2 2-3 2-5M30 14c0-2 2-3 2-5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    case 'sparkle':
      return (
        <svg viewBox="0 0 48 48" className="line-icon" aria-hidden="true">
          <path d="M24 8l3.5 11.5L39 23l-11.5 3.5L24 38l-3.5-11.5L9 23l11.5-3.5L24 8Z" fill="#FFF" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="37" cy="12" r="2.5" fill="currentColor" />
        </svg>
      )
    case 'leaf':
      return (
        <svg viewBox="0 0 48 48" className="line-icon" aria-hidden="true">
          <path d="M36 12C22 12 12 20 12 34c14 0 24-8 24-22Z" fill="#FFF" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M12 36c6-6 12-11 20-16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    case 'bowl':
      return (
        <svg viewBox="0 0 48 48" className="line-icon" aria-hidden="true">
          <path d="M10 24h28l-3 12H13l-3-12Z" fill="#FFE180" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M14 24c2-6 18-6 20 0" fill="#FDF6D8" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="24" cy="30" r="2.2" fill="currentColor" />
        </svg>
      )
    case 'heart-paw':
      return (
        <svg viewBox="0 0 48 48" className="line-icon" aria-hidden="true">
          <path d="M24 37s-13-7.6-13-16.5A7.5 7.5 0 0 1 24 15a7.5 7.5 0 0 1 13 5.5C37 29.4 24 37 24 37Z" fill="#FFE180" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="24" cy="24" r="2.5" fill="currentColor" />
        </svg>
      )
    case 'delivery':
      return (
        <svg viewBox="0 0 48 48" className="line-icon" aria-hidden="true">
          <rect x="8" y="15" width="21" height="16" rx="3" fill="#FFE180" stroke="currentColor" strokeWidth="2.5" />
          <path d="M29 20h7l4 6v5H29V20Z" fill="#FFF" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
          <circle cx="15" cy="34" r="3.5" fill="#FFF" stroke="currentColor" strokeWidth="2.5" />
          <circle cx="34" cy="34" r="3.5" fill="#FFF" stroke="currentColor" strokeWidth="2.5" />
        </svg>
      )
    case 'chicken':
      return (
        <svg viewBox="0 0 56 56" className="dish-icon" aria-hidden="true">
          <circle cx="28" cy="28" r="22" fill="#FFE180" stroke="currentColor" strokeWidth="2.2" />
          <path d="M22 33c-5-4-4-12 2-15 5-3 13 0 14 7 1 5-4 10-9 10l-4 5-4-3 1-4Z" fill="#FFF" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="31" cy="23" r="2" fill="currentColor" />
        </svg>
      )
    case 'fish':
      return (
        <svg viewBox="0 0 56 56" className="dish-icon" aria-hidden="true">
          <circle cx="28" cy="28" r="22" fill="#FFE180" stroke="currentColor" strokeWidth="2.2" />
          <path d="M16 28c4-7 13-9 20-3l6-5v16l-6-5c-7 6-16 4-20-3Z" fill="#FFF" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="23" cy="27" r="1.8" fill="currentColor" />
        </svg>
      )
    case 'beef':
      return (
        <svg viewBox="0 0 56 56" className="dish-icon" aria-hidden="true">
          <circle cx="28" cy="28" r="22" fill="#FFE180" stroke="currentColor" strokeWidth="2.2" />
          <path d="M16 30c0-8 6-13 14-12 6 1 11 5 10 11-1 6-7 9-14 9-6 0-10-3-10-8Z" fill="#FFF" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="26" cy="27" r="3" fill="#FFE180" stroke="currentColor" strokeWidth="2" />
        </svg>
      )
    case 'turkey':
    default:
      return (
        <svg viewBox="0 0 56 56" className="dish-icon" aria-hidden="true">
          <circle cx="28" cy="28" r="22" fill="#FFE180" stroke="currentColor" strokeWidth="2.2" />
          <path d="M17 31h22c0 5-5 8-11 8s-11-3-11-8Z" fill="#FFF" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M21 31c1-7 13-7 14 0M28 22v-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      )
  }
}

function getRouteFromLocation() {
  const { pathname } = window.location
  if (pathname === WHY_FRESH_PATH) {
    return { page: 'why-fresh', slug: null }
  }
  if (pathname === BLOG_PATH || pathname === `${BLOG_PATH}/`) {
    return { page: 'blog', slug: null }
  }
  if (pathname.startsWith(`${BLOG_PATH}/`)) {
    const slug = decodeURIComponent(pathname.slice(BLOG_PATH.length + 1).replace(/\/+$/, ''))
    return { page: 'blog', slug: slug || null }
  }
  return { page: 'home', slug: null }
}

function App() {
  const [route, setRoute] = useState(getRouteFromLocation)
  const currentPage = route.page
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeCategory, setActiveCategory] = useState('all')
  const [activeReviewTab, setActiveReviewTab] = useState('picky')
  const [openFaq, setOpenFaq] = useState(0)

  // Zalo lead form state (dành riêng cho mèo)
  const [petAge, setPetAge] = useState('1–7 tuổi')
  const [petWeight, setPetWeight] = useState('')
  const [selectedFlavor, setSelectedFlavor] = useState('Gà ta & bí đỏ')
  const [petNote, setPetNote] = useState('')
  const [copiedState, setCopiedState] = useState('idle') // 'idle' | 'copied' | 'fallback'

  useEffect(() => {
    const onPopState = () => {
      setRoute(getRouteFromLocation())
      setMenuOpen(false)
    }
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  const visibleProducts = products.filter(
    (product) => activeCategory === 'all' || product.category === activeCategory,
  )

  const navigateToPage = (page, hash = '', slug = null) => {
    let targetPath = '/'
    if (page === 'why-fresh') {
      targetPath = WHY_FRESH_PATH
    } else if (page === 'blog') {
      targetPath = slug ? `${BLOG_PATH}/${slug}` : BLOG_PATH
    }
    const nextUrl = hash ? `${targetPath}${hash}` : targetPath

    if (window.location.pathname + window.location.hash !== nextUrl) {
      window.history.pushState({}, '', nextUrl)
    }

    setRoute({ page, slug })
    setMenuOpen(false)

    if (hash) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth' })
        }, 40)
      })
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const goTo = (id) => {
    if (currentPage !== 'home') {
      navigateToPage('home', id)
      return
    }
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const selectFlavorAndConsult = (product) => {
    setSelectedFlavor(product.name)
    setCopiedState('idle')
    goTo('#zalo-form')
  }

  const selectCategoryAndConsult = (category) => {
    setPetNote(category.note)
    setCopiedState('idle')
    goTo('#zalo-form')
  }

  const zaloMessage = [
    'Chào Bếp Nhỏ, mình muốn nhờ tư vấn pate tươi cho bé mèo',
    petAge ? `• Độ tuổi: ${petAge}` : null,
    petWeight.trim() ? `• Cân nặng: ${petWeight.trim()}` : null,
    selectedFlavor ? `• Vị quan tâm: ${selectedFlavor}` : null,
    petNote.trim() ? `• Ghi chú: ${petNote.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n')

  const zaloUrl = `https://zalo.me/${ZALO_PHONE}`

  const copyMessage = async () => {
    try {
      await navigator.clipboard.writeText(zaloMessage)
      setCopiedState('copied')
      return true
    } catch {
      setCopiedState('fallback')
      return false
    }
  }

  const handleZaloSubmit = async (event) => {
    event.preventDefault()
    await copyMessage()
    window.open(zaloUrl, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="site-shell" id="top">
      <div className="promo-ticker" aria-label="Thông tin nổi bật">
        <div className="promo-ticker-track">
          {[...tickerItems, ...tickerItems].map((item, index) => (
            <span className="promo-ticker-item" key={`${item}-${index}`}>
              <span className="ticker-dot" aria-hidden="true">✓</span>
              {item}
            </span>
          ))}
        </div>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <a
            className="brand-box"
            href="/"
            aria-label="Bếp Nhỏ - Trang chủ"
            onClick={(event) => {
              event.preventDefault()
              navigateToPage('home')
            }}
          >
            Bếp Nhỏ.
          </a>

          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Điều hướng chính">
            {menuItems.map((item) => {
              const isActive = Boolean(item.page && currentPage === item.page)
              return (
                <a
                  key={item.href}
                  href={item.href}
                  className={isActive ? 'is-active' : undefined}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => {
                    event.preventDefault()
                    if (item.page) {
                      navigateToPage(item.page)
                    } else {
                      goTo(item.hash)
                    }
                  }}
                >
                  {item.label}
                </a>
              )
            })}
          </nav>

          <div className="header-actions">
            <a
              className="btn btn-outline btn-sm"
              href={zaloUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Nhắn Zalo
            </a>
            <button
              className="btn btn-berry btn-sm"
              type="button"
              onClick={() => goTo('#zalo-form')}
            >
              Tư vấn ngay
            </button>
            <button
              className="menu-toggle"
              type="button"
              aria-label="Mở menu điều hướng"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((value) => !value)}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <main className="page-main">
        {currentPage === 'why-fresh' ? (
          <WhyFreshPage
            onGoToZalo={() => navigateToPage('home', '#zalo-form')}
            onGoHomeMenu={() => navigateToPage('home', '#menu')}
          />
        ) : currentPage === 'blog' ? (
          <BlogPage
            activeSlug={route.slug}
            onOpenArticle={(slug) => navigateToPage('blog', '', slug)}
            onBackToBlog={() => navigateToPage('blog')}
            onGoToZalo={() => navigateToPage('home', '#zalo-form')}
            zaloPhone={ZALO_PHONE}
            hotlineDisplay={HOTLINE_DISPLAY}
          />
        ) : (
          <>
        {/* 1. SPLIT HERO */}
        <section className="hero-wrap container">
          <div className="hero-card-copy">
            <span className="hero-eyebrow">Pate tươi nấu mới cho mèo mỗi ngày</span>
            <h1>
              Đổi sang <span className="hl-white">pate tươi.</span>
              <br />
              Bé ăn là mê ngay.
            </h1>
            <p className="hero-lead">
              Nấu chậm từ thịt và rau củ tươi chuẩn người ăn, chia hộp gọn gàng và giao lạnh tận nhà dành riêng cho các bé mèo.
            </p>

            <div className="hero-quick-box">
              <div className="hero-quick-row">
                <span>Không chất bảo quản</span>
                <span>•</span>
                <span>Công thức riêng cho mèo</span>
              </div>
              <div className="hero-cta-row">
                <button
                  className="btn btn-berry btn-lg"
                  type="button"
                  onClick={() => goTo('#zalo-form')}
                >
                  Nhận tư vấn qua Zalo <ArrowIcon />
                </button>
                <button
                  className="btn btn-outline btn-lg"
                  type="button"
                  onClick={() => goTo('#menu')}
                >
                  Xem thực đơn
                </button>
              </div>
            </div>

            <div className="hero-trust">
              <StarRow />
              <span>
                <strong>4.9 / 5</strong> · Hơn 500+ hộp pate tươi mỗi tuần (số liệu mẫu)
              </span>
            </div>
          </div>

          <div className="hero-card-media">
            <img
              src={heroImage}
              alt="Bữa pate tươi nấu mới trong căn bếp ấm áp"
            />
            <div className="scallop-sticker" aria-hidden="true">
              <span>Nấu mới<br />theo mẻ!</span>
            </div>
            <div className="media-badge">
              <strong>100%</strong>
              <span>Thịt &amp; rau củ thật</span>
            </div>
          </div>
        </section>

        {/* 2. CATEGORY GRID */}
        <section className="section container">
          <div className="section-head centered">
            <h2>
              Chăm sóc từ đầu đến đuôi cho:
            </h2>
          </div>

          <div className="category-grid">
            {supportCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="category-card"
                onClick={() => selectCategoryAndConsult(cat)}
              >
                <img
                  src={cat.image}
                  alt={cat.label}
                  style={{ objectPosition: cat.position }}
                />
                <span className="category-pill">{cat.label}</span>
                <span className="category-arrow" aria-hidden="true">
                  <ArrowIcon size={18} />
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* 3. VALUE PROP STRIP */}
        <section className="section container">
          <div className="value-strip">
            <article className="value-item">
              <LineIcon type="bowl" />
              <h3>Nguyên liệu tươi, chuẩn người ăn</h3>
              <p>Thịt nạc, cá hồi và rau củ tươi chọn lọc mỗi sáng, không dùng phụ phẩm công nghiệp.</p>
            </article>
            <article className="value-item">
              <div className="stat-badge">4 / 5</div>
              <h3>Bé đổi sang pate tươi không quay lại hạt</h3>
              <p>Hương vị tự nhiên, độ ẩm cao giúp cả những bé kén ăn nhất cũng hào hứng tới giờ ăn.</p>
            </article>
            <article className="value-item">
              <LineIcon type="delivery" />
              <h3>Nấu mới theo mẻ &amp; giao lạnh tận cửa</h3>
              <p>Đóng hộp kín sạch sẽ, giao lạnh nhanh trong ngày để giữ trọn độ tươi ngon.</p>
            </article>
          </div>
        </section>

        {/* 4. WHY FRESH — SIGNATURE BENTO CONTAINER */}
        <section className="section container" id="why-fresh">
          <div className="bento-surface">
            <div className="section-head centered">
              <h2>
                Đánh thức sức sống với bữa ăn <span className="hl-butter">tươi</span>
              </h2>
              <p>
                Chỉ thay đổi từ hạt khô sang pate nấu mới, bạn sẽ thấy sự khác biệt rõ rệt từ chiếc bát sạch veo đến bộ lông mượt mỗi ngày.
              </p>
            </div>

            <div className="bento-split">
              <div className="bento-stack">
                {freshHighlights.map((item) => (
                  <article className="butter-card" key={item.id}>
                    <div className="butter-card-icon">
                      <LineIcon type={item.icon} />
                    </div>
                    <div className="butter-card-body">
                      <h3>
                        <span className="hl-white">{item.title}</span>
                      </h3>
                      <p>{item.description}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="bento-photo bento-photo-slider">
                <ScrollImageSlider
                  baseImage={FRESH_SLIDER_BASE_IMAGE}
                  revealImage={FRESH_SLIDER_REVEAL_IMAGE}
                  alt="Tô pate gà tươi đặt cạnh các loại rau củ tự nhiên"
                />
              </div>
            </div>

            <div className="section-cta">
              <button
                type="button"
                className="btn btn-outline btn-lg"
                onClick={() => navigateToPage('why-fresh')}
              >
                Tìm hiểu chi tiết: Vì sao chọn pate tươi <ArrowIcon />
              </button>
            </div>
          </div>
        </section>

        {/* 5. MENU SHOWCASE */}
        <section className="section container" id="menu">
          <div className="section-head centered">
            <h2>
              Thực đơn <span className="hl-butter">xoay vòng</span> mỗi tuần
            </h2>
            <p>
              Phối vị đa dạng dành riêng cho mèo, dễ chọn theo sở thích và thể trạng của từng bé.
            </p>
          </div>

          <div className="segmented-wrap">
            <div className="segmented-bar" role="tablist" aria-label="Lọc thực đơn theo nhu cầu của mèo">
              {[
                ['all', 'Tất cả vị'],
                ['gentle', 'Mềm mịn · Dễ tiêu'],
                ['rich', 'Mượt lông · Tăng cân'],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === key}
                  className={activeCategory === key ? 'segmented-tab is-active' : 'segmented-tab'}
                  onClick={() => setActiveCategory(key)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className={visibleProducts.length <= 2 ? 'menu-grid is-filtered' : 'menu-grid'}>
            {visibleProducts.map((product) => (
              <article className="dish-card" key={product.id}>
                <div className="dish-card-top">
                  <LineIcon type={product.icon} />
                  <span className="dish-pet-pill">{product.badgeLabel}</span>
                </div>

                <div className="dish-card-body">
                  <span className="dish-note">{product.note}</span>
                  <h3>
                    <span className="hl-butter">{product.name}</span>
                  </h3>
                  <p>{product.description}</p>
                  <div className="ingredient-chips">
                    {product.ingredients.map((ing) => (
                      <span key={ing}>{ing}</span>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-outline btn-full"
                  onClick={() => selectFlavorAndConsult(product)}
                >
                  Chọn tư vấn vị này <ArrowIcon size={16} />
                </button>
              </article>
            ))}
          </div>

          <div className="section-cta">
            <button
              type="button"
              className="btn btn-berry btn-lg"
              onClick={() => goTo('#zalo-form')}
            >
              Hỏi Bếp vị hợp với bé nhà bạn <ArrowIcon />
            </button>
          </div>
        </section>

        {/* 6. COMPARISON TABLE */}
        <section className="section container" id="compare">
          <div className="section-head centered">
            <h2>
              Nghĩ kỹ hơn, chọn <span className="hl-butter">Bếp Nhỏ</span>
            </h2>
            <p>
              So sánh nhanh giữa pate tươi nấu mới của Bếp Nhỏ với thức ăn hạt khô và pate đóng hộp thông thường.
            </p>
          </div>

          <div className="compare-scroll">
            <div className="compare-table" role="table" aria-label="Bảng so sánh pate tươi Bếp Nhỏ">
              <div className="compare-row compare-header" role="row">
                <div className="compare-cell compare-feature" role="columnheader">
                  Tiêu chí bữa ăn
                </div>
                <div className="compare-cell compare-brand is-top" role="columnheader">
                  <span className="brand-pill-mini">Bếp Nhỏ.</span>
                  <small>Pate tươi nấu mới</small>
                </div>
                <div className="compare-cell compare-other is-top" role="columnheader">
                  <strong>Thức ăn hạt khô</strong>
                  <small>Chế biến nhiệt cao</small>
                </div>
                <div className="compare-cell compare-other is-top" role="columnheader">
                  <strong>Pate đóng hộp</strong>
                  <small>Hạn dùng nhiều năm</small>
                </div>
              </div>

              {comparisonRows.map((row, index) => {
                const isLast = index === comparisonRows.length - 1
                return (
                  <div className="compare-row" role="row" key={row.label}>
                    <div className="compare-cell compare-feature" role="cell">
                      {row.label}
                    </div>
                    <div
                      className={isLast ? 'compare-cell compare-brand is-bottom' : 'compare-cell compare-brand'}
                      role="cell"
                    >
                      <CheckCircleIcon positive={row.bepNho} />
                    </div>
                    <div
                      className={isLast ? 'compare-cell compare-other is-bottom' : 'compare-cell compare-other'}
                      role="cell"
                    >
                      <CheckCircleIcon positive={row.kibble} />
                    </div>
                    <div
                      className={isLast ? 'compare-cell compare-other is-bottom' : 'compare-cell compare-other'}
                      role="cell"
                    >
                      <CheckCircleIcon positive={row.canned} />
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </section>

        {/* 7. HOW IT WORKS + STORY BENTO */}
        <section className="section container" id="how-it-works">
          <div className="bento-surface">
            <div className="section-head centered">
              <h2>
                3 bước đơn giản tới <span className="hl-butter">bữa ngon</span>
              </h2>
              <p>
                Không cần đăng ký gói rườm rà. Bạn đặt lẻ hay đặt theo tuần đều được Bếp chuẩn bị chu đáo.
              </p>
            </div>

            <div className="bento-split">
              <div className="bento-stack">
                {steps.map((step) => (
                  <article className="butter-card step-card" key={step.number}>
                    <span className="step-num">{step.number}</span>
                    <div className="butter-card-body">
                      <h3>
                        <span className="hl-white">{step.title}</span>
                      </h3>
                      <p>{step.description}</p>
                    </div>
                  </article>
                ))}
              </div>

              <div className="bento-photo has-caption">
                <img
                  src={lifestyleImage}
                  alt="Bé mèo thưởng thức bữa pate tươi tại nhà"
                />
                <div className="photo-story-card">
                  <LineIcon type="heart-paw" />
                  <div>
                    <strong>Từ căn bếp gia đình</strong>
                    <span>Mỗi hộp pate đều được nấu với sự tỉ mỉ như cho chính các bé nhà mình ăn.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 8. TABBED SOCIAL PROOF */}
        <section className="section container" id="reviews">
          <div className="section-head centered">
            <div className="trust-pill">
              <StarRow />
              <span>Đánh giá từ các sen</span>
            </div>
            <h2>
              Những chiếc bát <span className="hl-butter">sạch veo</span> mỗi ngày
            </h2>
            <p>
              Nội dung minh họa bố cục để bạn dễ dàng thay bằng phản hồi thật của khách hàng.
            </p>
          </div>

          <div className="segmented-wrap">
            <div className="segmented-bar" role="tablist" aria-label="Lọc đánh giá theo nhu cầu">
              {reviewTabs.map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={activeReviewTab === tab.key}
                  className={activeReviewTab === tab.key ? 'segmented-tab is-active' : 'segmented-tab'}
                  onClick={() => setActiveReviewTab(tab.key)}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="reviews-grid">
            {reviewsByTab[activeReviewTab].map((review) => (
              <article className="review-card" key={review.title}>
                <div className="review-card-top">
                  <StarRow />
                  <span className="sample-tag">{review.tag}</span>
                </div>
                <h3>{review.title}</h3>
                <p>{review.quote}</p>
                <strong className="review-author">{review.author}</strong>
              </article>
            ))}
          </div>
        </section>

        {/* 9. ZALO LEAD FORM (HƯỚNG 1: AUTO-COPY + OPEN ZALO.ME) */}
        <section className="section container" id="zalo-form">
          <div className="zalo-box">
            <div className="zalo-box-banner">
              <span>Nhắn trực tiếp với Bếp Nhỏ qua Zalo · Không cần tạo tài khoản</span>
            </div>

            <div className="zalo-box-body">
              <div className="zalo-intro">
                <h2>
                  Nhận tư vấn khẩu phần <span className="hl-butter hl-nowrap">qua Zalo</span>
                </h2>
                <p>
                  Điền nhanh vài thông tin về bé, web sẽ tự soạn sẵn nội dung và copy giúp bạn. Sang Zalo bạn chỉ cần bấm <strong>Dán → Gửi</strong> là Bếp trả lời ngay.
                </p>

                <div className="zalo-preview">
                  <div className="zalo-preview-head">
                    <span>Nội dung tin nhắn sẽ gửi</span>
                    <button
                      type="button"
                      className="copy-mini-btn"
                      onClick={copyMessage}
                    >
                      {copiedState === 'copied' ? 'Đã copy ✓' : 'Copy nhanh'}
                    </button>
                  </div>
                  <pre>{zaloMessage}</pre>
                </div>

                <div className="direct-call">
                  <span>Muốn hỏi nhanh hơn?</span>
                  <a href={`tel:${ZALO_PHONE}`}>Gọi trực tiếp: {HOTLINE_DISPLAY}</a>
                </div>
              </div>

              <form className="zalo-form" onSubmit={handleZaloSubmit}>
                <div className="field">
                  <span className="field-label">Độ tuổi của bé mèo</span>
                  <div className="choice-row choice-row-3">
                    {['Dưới 1 tuổi', '1–7 tuổi', 'Trên 7 tuổi'].map((age) => (
                      <button
                        key={age}
                        type="button"
                        className={petAge === age ? 'choice-pill is-active' : 'choice-pill'}
                        onClick={() => {
                          setPetAge(age)
                          setCopiedState('idle')
                        }}
                      >
                        {age}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="field">
                  <span className="field-label">Cân nặng (ước lượng)</span>
                  <input
                    type="text"
                    placeholder="Ví dụ: 3,5 kg"
                    value={petWeight}
                    onChange={(event) => {
                      setPetWeight(event.target.value)
                      setCopiedState('idle')
                    }}
                  />
                </label>

                <div className="field">
                  <span className="field-label">Vị muốn thử</span>
                  <div className="flavor-pills">
                    {products.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        className={selectedFlavor === product.name ? 'flavor-pill is-active' : 'flavor-pill'}
                        onClick={() => {
                          setSelectedFlavor(product.name)
                          setCopiedState('idle')
                        }}
                      >
                        {product.name}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="field">
                  <span className="field-label">Ghi chú thêm (không bắt buộc)</span>
                  <input
                    type="text"
                    placeholder="Ví dụ: bé kén ăn, dị ứng hải sản..."
                    value={petNote}
                    onChange={(event) => {
                      setPetNote(event.target.value)
                      setCopiedState('idle')
                    }}
                  />
                </label>

                <button type="submit" className="btn btn-berry btn-lg btn-full">
                  Copy tin nhắn &amp; Mở Zalo <ArrowIcon />
                </button>

                {copiedState === 'copied' && (
                  <p className="form-feedback is-success" role="status">
                    Đã copy sẵn nội dung! Nếu tab Zalo chưa tự mở, bạn bấm{' '}
                    <a href={zaloUrl} target="_blank" rel="noopener noreferrer">
                      vào đây để mở Zalo
                    </a>{' '}
                    rồi dán tin nhắn nhé.
                  </p>
                )}

                {copiedState === 'fallback' && (
                  <p className="form-feedback" role="status">
                    Trình duyệt chặn tự động copy — bạn hãy bấm nút <strong>Copy nhanh</strong> bên cạnh rồi{' '}
                    <a href={zaloUrl} target="_blank" rel="noopener noreferrer">
                      mở Zalo tại đây
                    </a>.
                  </p>
                )}
              </form>
            </div>
          </div>
        </section>

        {/* 10. FAQ ACCORDION */}
        <section className="section container faq-container" id="faq">
          <div className="section-head centered">
            <h2>Câu hỏi thường gặp</h2>
            <p>Những điều khách hàng thường hỏi trước khi đặt mẻ pate đầu tiên cho bé.</p>
          </div>

          <div className="faq-list">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index
              return (
                <article className={isOpen ? 'faq-item is-open' : 'faq-item'} key={faq.question}>
                  <button
                    type="button"
                    className="faq-trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : index)}
                  >
                    <span>{faq.question}</span>
                    <span className="faq-plus" aria-hidden="true">
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  <div className="faq-panel">
                    <p>{faq.answer}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>
          </>
        )}
      </main>

      {/* 11. ROUNDED BUTTER FOOTER */}
      <footer className="footer-wrap container">
        <div className="site-footer">
          <div className="footer-top">
            <div className="footer-brand">
              <a
                className="brand-box"
                href="/"
                onClick={(event) => {
                  event.preventDefault()
                  navigateToPage('home')
                }}
              >
                Bếp Nhỏ.
              </a>
              <p>
                Pate tươi nấu mới bằng sự tử tế mỗi ngày, cho những chiếc bụng nhỏ luôn được yêu thương.
              </p>
            </div>

            <div className="footer-columns">
              <div>
                <strong>Khám phá</strong>
                <a
                  href={WHY_FRESH_PATH}
                  onClick={(event) => {
                    event.preventDefault()
                    navigateToPage('why-fresh')
                  }}
                >
                  Vì sao chọn pate tươi?
                </a>
                <a
                  href="/#menu"
                  onClick={(event) => {
                    event.preventDefault()
                    goTo('#menu')
                  }}
                >
                  Thực đơn xoay vòng
                </a>
                <a
                  href="/#compare"
                  onClick={(event) => {
                    event.preventDefault()
                    goTo('#compare')
                  }}
                >
                  So sánh dinh dưỡng
                </a>
                <a
                  href={BLOG_PATH}
                  onClick={(event) => {
                    event.preventDefault()
                    navigateToPage('blog')
                  }}
                >
                  Blog chăm mèo
                </a>
              </div>
              <div>
                <strong>Đặt hàng &amp; Hỗ trợ</strong>
                <a
                  href="/#how-it-works"
                  onClick={(event) => {
                    event.preventDefault()
                    goTo('#how-it-works')
                  }}
                >
                  Cách đặt hàng
                </a>
                <a
                  href="/#zalo-form"
                  onClick={(event) => {
                    event.preventDefault()
                    goTo('#zalo-form')
                  }}
                >
                  Tư vấn qua Zalo
                </a>
                <a
                  href="/#faq"
                  onClick={(event) => {
                    event.preventDefault()
                    goTo('#faq')
                  }}
                >
                  Câu hỏi thường gặp
                </a>
              </div>
              <div>
                <strong>Liên hệ Bếp Nhỏ</strong>
                <a href={zaloUrl} target="_blank" rel="noopener noreferrer">
                  Zalo: {HOTLINE_DISPLAY}
                </a>
                <span>Giao lạnh nội thành</span>
                <span>TP. Hồ Chí Minh</span>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© 2026 Bếp Nhỏ Pate</span>
            <span>Pate tươi nấu mới mỗi ngày dành riêng cho mèo.</span>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
