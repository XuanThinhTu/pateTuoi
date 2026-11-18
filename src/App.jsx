import { useState } from 'react'
import heroImage from './assets/hero-pate.jpg'
import ingredientsImage from './assets/ingredients-pate.jpg'
import lifestyleImage from './assets/lifestyle-pate.jpg'
import './App.css'

const menuItems = [
  { label: 'Vì sao chọn pate tươi?', href: '#why-fresh' },
  { label: 'Thực đơn', href: '#menu' },
  { label: 'Cách đặt hàng', href: '#how-it-works' },
  { label: 'Câu hỏi thường gặp', href: '#faq' },
]

const products = [
  {
    emoji: '🍗',
    name: 'Gà ta & bí đỏ',
    type: 'cat',
    note: 'Mềm mịn · Dễ ăn',
    ingredients: 'Gà ta, gan gà, bí đỏ, cà rốt',
    color: 'peach',
  },
  {
    emoji: '🐟',
    name: 'Cá hồi & rau xanh',
    type: 'cat',
    note: 'Thơm béo · Giàu đạm',
    ingredients: 'Cá hồi, ức gà, rau bina, dầu cá',
    color: 'sage',
  },
  {
    emoji: '🥩',
    name: 'Bò & khoai lang',
    type: 'dog',
    note: 'Đậm vị · Nhiều năng lượng',
    ingredients: 'Thịt bò, khoai lang, đậu Hà Lan',
    color: 'mustard',
  },
  {
    emoji: '🦃',
    name: 'Gà tây & cà rốt',
    type: 'dog',
    note: 'Thanh nhẹ · Dễ tiêu',
    ingredients: 'Gà tây, cà rốt, bí xanh, trứng',
    color: 'lavender',
  },
]

const faqs = [
  {
    question: 'Pate tươi bảo quản được bao lâu?',
    answer:
      'Đây là nội dung mẫu. Hãy thay bằng thời hạn bảo quản thực tế đã được kiểm nghiệm của sản phẩm, kèm hướng dẫn ngăn mát, ngăn đông và cách rã đông an toàn.',
  },
  {
    question: 'Làm sao chọn khẩu phần phù hợp cho bé?',
    answer:
      'Khẩu phần nên dựa trên loài, cân nặng, độ tuổi, mức vận động và tình trạng sức khỏe. Website có thể thu thập các thông tin này để tư vấn, nhưng khuyến nghị cuối cùng cần theo công thức thật của thương hiệu.',
  },
  {
    question: 'Có giao hàng lạnh trong ngày không?',
    answer:
      'Bạn có thể thay phần này bằng khu vực giao hàng, khung giờ chốt đơn, phí vận chuyển và quy cách giữ lạnh thực tế của cửa hàng.',
  },
  {
    question: 'Bé kén ăn thì đổi vị như thế nào?',
    answer:
      'Hãy bổ sung hướng dẫn chuyển đổi thức ăn từng bước của thương hiệu. Với thú cưng có bệnh nền hoặc dị ứng, nên nhắc khách tham khảo bác sĩ thú y.',
  },
]

function PawIcon({ size = 24 }) {
  return (
    <svg className="paw-icon" width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <ellipse cx="32" cy="42" rx="17" ry="14" fill="currentColor" />
      <ellipse cx="13" cy="29" rx="7" ry="9" transform="rotate(-24 13 29)" fill="currentColor" />
      <ellipse cx="51" cy="29" rx="7" ry="9" transform="rotate(24 51 29)" fill="currentColor" />
      <ellipse cx="24" cy="16" rx="7" ry="9" transform="rotate(-8 24 16)" fill="currentColor" />
      <ellipse cx="40" cy="16" rx="7" ry="9" transform="rotate(8 40 16)" fill="currentColor" />
    </svg>
  )
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h13M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activePet, setActivePet] = useState('all')
  const [openFaq, setOpenFaq] = useState(0)
  const [cartCount, setCartCount] = useState(0)
  const [formSent, setFormSent] = useState(false)

  const visibleProducts = products.filter(
    (product) => activePet === 'all' || product.type === activePet,
  )

  const goTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="site-shell">
      <div className="announcement">
        <span>🚚 Giao lạnh tận nơi</span>
        <span className="announcement-center">Pate nấu mới theo mẻ</span>
        <a href="#order" onClick={(event) => { event.preventDefault(); goTo('#order') }}>
          Nhận tư vấn khẩu phần →
        </a>
      </div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Bếp Nhỏ Pate - Trang chủ">
          <span className="brand-mark"><PawIcon size={27} /></span>
          <span>Bếp Nhỏ</span>
        </a>

        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Điều hướng chính">
          {menuItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <button className="cart-button" type="button" aria-label={`Giỏ hàng có ${cartCount} sản phẩm`}>
            <span>Giỏ hàng</span>
            <strong>{cartCount}</strong>
          </button>
          <button className="button button-small" type="button" onClick={() => goTo('#order')}>
            Đặt pate
          </button>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Mở menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-image-wrap">
            <img src={heroImage} alt="Chó và mèo bên bữa pate tươi trong căn bếp ấm áp" />
          </div>
          <div className="hero-copy">
            <span className="eyebrow">Nấu bằng nguyên liệu bạn đọc được tên</span>
            <h1>Bữa tươi ngon,<br />bụng vui mỗi ngày.</h1>
            <p>
              Pate tươi nấu theo mẻ nhỏ, phối vị riêng cho chó và mèo. Bạn chọn vị, Bếp Nhỏ chuẩn bị và giao lạnh tận nhà.
            </p>
            <div className="hero-actions">
              <button className="button button-dark" type="button" onClick={() => goTo('#menu')}>
                Khám phá thực đơn <ArrowIcon />
              </button>
              <button className="text-link" type="button" onClick={() => goTo('#how-it-works')}>
                Xem cách hoạt động
              </button>
            </div>
            <div className="hero-proof">
              <div className="avatar-stack" aria-hidden="true">
                <span>🐶</span><span>🐱</span><span>🐕</span>
              </div>
              <p><strong>Nội dung mẫu</strong><br />Thay bằng đánh giá thật của khách hàng</p>
            </div>
          </div>
          <span className="hero-sticker">Tươi<br />mỗi mẻ!</span>
        </section>

        <section className="benefit-strip" aria-label="Lợi ích nổi bật">
          <div><span>01</span><strong>Nguyên liệu rõ ràng</strong><p>Liệt kê minh bạch từng thành phần</p></div>
          <div><span>02</span><strong>Nấu theo mẻ nhỏ</strong><p>Giữ trọn mùi vị tự nhiên</p></div>
          <div><span>03</span><strong>Chia phần tiện lợi</strong><p>Mở hộp là có thể phục vụ</p></div>
          <div><span>04</span><strong>Giao lạnh tận nơi</strong><p>Lịch giao linh hoạt theo khu vực</p></div>
        </section>

        <section className="fresh-section section" id="why-fresh">
          <div className="section-heading centered">
            <span className="eyebrow">Từ bếp nhỏ tới chiếc bụng vui</span>
            <h2>Tươi hơn một chút.<br />Yêu thương nhiều hơn.</h2>
            <p>Thiết kế nội dung theo hành trình dễ hiểu: nguyên liệu thật, cách nấu nhẹ nhàng và trải nghiệm bữa ăn thuận tiện.</p>
          </div>

          <div className="fresh-grid">
            <article className="fresh-card fresh-card-large">
              <div className="fresh-card-copy">
                <span className="card-number">01</span>
                <h3>Nhìn thấy điều bé đang ăn</h3>
                <p>Mỗi công thức trình bày rõ nguồn đạm, rau củ và thành phần bổ sung.</p>
              </div>
              <div className="mini-ingredients" aria-hidden="true">
                <span>🥕</span><span>🍗</span><span>🥦</span>
              </div>
            </article>
            <article className="fresh-card fresh-card-image">
              <img src={ingredientsImage} alt="Tô pate gà bên cạnh rau củ tươi" />
            </article>
            <article className="fresh-card fresh-card-dark">
              <span className="card-number">02</span>
              <div className="line-art-bowl" aria-hidden="true">♨</div>
              <h3>Nấu chậm, thơm tự nhiên</h3>
              <p>Phần này dành cho quy trình chế biến thật của thương hiệu.</p>
            </article>
            <article className="fresh-card fresh-card-cream">
              <span className="card-number">03</span>
              <div className="big-emoji" aria-hidden="true">😋</div>
              <h3>Hợp cả những chiếc bụng khó chiều</h3>
              <p>Thêm mô tả phù hợp sau khi có thông tin sản phẩm và tư vấn dinh dưỡng.</p>
            </article>
          </div>
        </section>

        <section className="menu-section section" id="menu">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">Thực đơn xoay vòng</span>
              <h2>Món ngon đang chờ</h2>
            </div>
            <p>Các món dưới đây là dữ liệu minh họa. Bạn có thể thay toàn bộ tên, mô tả và giá trong một danh sách duy nhất.</p>
          </div>

          <div className="filter-row" role="tablist" aria-label="Lọc sản phẩm">
            {[
              ['all', 'Tất cả'],
              ['cat', 'Cho mèo'],
              ['dog', 'Cho chó'],
            ].map(([key, label]) => (
              <button
                key={key}
                className={activePet === key ? 'filter-button active' : 'filter-button'}
                type="button"
                role="tab"
                aria-selected={activePet === key}
                onClick={() => setActivePet(key)}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="product-grid">
            {visibleProducts.map((product) => (
              <article className={`product-card ${product.color}`} key={product.name}>
                <div className="product-visual">
                  <span className="product-emoji" aria-hidden="true">{product.emoji}</span>
                  <span className="sample-badge">Món mẫu</span>
                </div>
                <div className="product-info">
                  <span>{product.note}</span>
                  <h3>{product.name}</h3>
                  <p>{product.ingredients}</p>
                  <button type="button" onClick={() => setCartCount((count) => count + 1)}>
                    Thêm vào giỏ <span>+</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="story-section">
          <div className="story-image">
            <img src={lifestyleImage} alt="Chó corgi và mèo xám thưởng thức pate tươi" />
            <span className="story-badge"><PawIcon size={32} /> Ấm bụng, vui nhà</span>
          </div>
          <div className="story-copy">
            <span className="eyebrow">Chuyện của Bếp Nhỏ</span>
            <h2>Một bữa ăn tử tế bắt đầu từ điều rất nhỏ.</h2>
            <p>
              Đây là nơi kể câu chuyện thật của người sáng lập: vì sao bắt đầu nấu pate, đã thử công thức như thế nào và điều thương hiệu muốn thay đổi trong mỗi bữa ăn của thú cưng.
            </p>
            <button className="text-link text-link-light" type="button">Đọc câu chuyện thương hiệu <ArrowIcon /></button>
            <div className="story-note">
              <strong>Gợi ý nội dung</strong>
              <span>Thêm ảnh bếp thật, người sáng lập và những mẻ pate đầu tiên.</span>
            </div>
          </div>
        </section>

        <section className="how-section section" id="how-it-works">
          <div className="section-heading centered">
            <span className="eyebrow">Đơn giản từ lần đầu</span>
            <h2>Ba bước tới bữa ngon</h2>
          </div>
          <div className="steps-grid">
            <article>
              <span className="step-icon">01</span>
              <div className="step-illustration">🐾</div>
              <h3>Kể chúng mình về bé</h3>
              <p>Chọn chó hoặc mèo, độ tuổi, cân nặng và sở thích ăn uống.</p>
            </article>
            <article>
              <span className="step-icon">02</span>
              <div className="step-illustration">🥣</div>
              <h3>Chọn vị yêu thích</h3>
              <p>Phối các vị trong thực đơn và chọn khối lượng phù hợp.</p>
            </article>
            <article>
              <span className="step-icon">03</span>
              <div className="step-illustration">🛵</div>
              <h3>Nhận hàng lạnh</h3>
              <p>Bếp đóng gói cẩn thận và giao theo lịch bạn đã chọn.</p>
            </article>
          </div>
        </section>

        <section className="order-section section" id="order">
          <div className="order-copy">
            <span className="eyebrow">Tìm phần ăn phù hợp</span>
            <h2>Bé nhà mình là ai nhỉ?</h2>
            <p>Điền vài thông tin cơ bản. Đây là form giao diện mẫu và chưa gửi dữ liệu ra ngoài.</p>
          </div>
          <form
            className="order-form"
            onSubmit={(event) => { event.preventDefault(); setFormSent(true) }}
          >
            <label>
              Bé là
              <select defaultValue="">
                <option value="" disabled>Chọn chó hoặc mèo</option>
                <option>Mèo</option>
                <option>Chó</option>
              </select>
            </label>
            <label>
              Độ tuổi
              <select defaultValue="">
                <option value="" disabled>Chọn độ tuổi</option>
                <option>Dưới 1 tuổi</option>
                <option>1–7 tuổi</option>
                <option>Trên 7 tuổi</option>
              </select>
            </label>
            <label>
              Cân nặng
              <input type="text" placeholder="Ví dụ: 4,5 kg" />
            </label>
            <button className="button button-dark" type="submit">
              {formSent ? 'Đã ghi nhận ✓' : 'Nhận tư vấn'}
            </button>
          </form>
        </section>

        <section className="social-proof section">
          <div className="section-heading split-heading">
            <div>
              <span className="eyebrow">Góc khách hàng</span>
              <h2>Những chiếc bát sạch veo</h2>
            </div>
            <p>Không dùng đánh giá giả. Khi bàn giao nội dung, hãy thay các thẻ này bằng phản hồi đã được khách hàng cho phép sử dụng.</p>
          </div>
          <div className="review-grid">
            {['Phản hồi về độ ngon miệng', 'Phản hồi về cách đóng gói', 'Phản hồi về dịch vụ giao hàng'].map((title, index) => (
              <article key={title}>
                <div className="review-top"><span>{['🐕', '🐈', '🐶'][index]}</span><small>NỘI DUNG CHỜ CẬP NHẬT</small></div>
                <h3>{title}</h3>
                <p>“Dán đánh giá thật của khách hàng vào vị trí này.”</p>
                <div className="review-author"><span>Ảnh khách hàng</span><strong>Tên khách</strong></div>
              </article>
            ))}
          </div>
        </section>

        <section className="faq-section section" id="faq">
          <div className="faq-intro">
            <span className="eyebrow">Bạn hỏi, Bếp trả lời</span>
            <h2>Mọi điều cần biết trước bữa đầu tiên.</h2>
            <p>Các câu trả lời hiện là nội dung hướng dẫn biên tập và cần được thay bằng chính sách thật.</p>
            <button className="button button-outline" type="button">Nhắn Bếp Nhỏ</button>
          </div>
          <div className="faq-list">
            {faqs.map((faq, index) => (
              <article className={openFaq === index ? 'faq-item open' : 'faq-item'} key={faq.question}>
                <button type="button" onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}>
                  <span>{faq.question}</span><i>{openFaq === index ? '−' : '+'}</i>
                </button>
                <div className="faq-answer"><p>{faq.answer}</p></div>
              </article>
            ))}
          </div>
        </section>

        <section className="newsletter-section">
          <div>
            <span className="eyebrow">Thư ngon từ Bếp</span>
            <h2>Mẹo chăm bé và món mới,<br />gửi vừa đủ thôi.</h2>
          </div>
          <form onSubmit={(event) => event.preventDefault()}>
            <label className="sr-only" htmlFor="newsletter-email">Email</label>
            <input id="newsletter-email" type="email" placeholder="Email của bạn" required />
            <button type="submit" aria-label="Đăng ký nhận email"><ArrowIcon /></button>
          </form>
          <span className="newsletter-doodle" aria-hidden="true">♡</span>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <a className="brand brand-light" href="#top"><span className="brand-mark"><PawIcon size={27} /></span><span>Bếp Nhỏ</span></a>
          <p>Pate tươi nấu bằng sự tử tế,<br />cho những chiếc bụng được yêu.</p>
          <div className="social-links"><a href="#instagram">Instagram</a><a href="#facebook">Facebook</a><a href="#tiktok">TikTok</a></div>
        </div>
        <div className="footer-links">
          <div><strong>Khám phá</strong><a href="#menu">Thực đơn</a><a href="#why-fresh">Vì sao chọn pate tươi?</a><a href="#how-it-works">Cách đặt hàng</a></div>
          <div><strong>Hỗ trợ</strong><a href="#faq">Câu hỏi thường gặp</a><a href="#shipping">Giao hàng</a><a href="#contact">Liên hệ</a></div>
          <div><strong>Thông tin cửa hàng</strong><span>Hotline: 0000 000 000</span><span>hello@bepnho.vn</span><span>TP. Hồ Chí Minh</span></div>
        </div>
        <div className="footer-bottom"><span>© 2026 Bếp Nhỏ Pate — Thương hiệu mẫu</span><span>Nội dung và chính sách cần được cập nhật trước khi phát hành.</span></div>
      </footer>
    </div>
  )
}

export default App
