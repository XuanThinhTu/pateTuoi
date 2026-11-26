import { useState } from 'react'
import catSensitiveImage from './assets/cat-sensitive.jpg'
import lifestyleImage from './assets/lifestyle-pate.jpg'
import sliderCookedImage from './assets/slider-cooked.jpg'
import sliderRawImage from './assets/slider-raw.jpg'
import whyFreshHeroImage from './assets/why-fresh-hero.jpg'

const methodSteps = [
  {
    step: '01',
    prefix: 'Chọn lọc nguyên liệu ',
    highlight: 'tươi chuẩn người ăn.',
    suffix: '',
    description:
      'Ức gà ta, cá hồi, thịt bò nạc cùng bí đỏ, cà rốt, rau bina được đi chợ và sơ chế mới mỗi sáng — hoàn toàn không dùng phụ phẩm hay bột thịt không rõ nguồn gốc.',
    image: sliderRawImage,
    alt: 'Nguyên liệu thịt và rau củ tươi sơ chế cho pate mèo',
  },
  {
    step: '02',
    prefix: 'Hấp và nấu chậm ở ',
    highlight: '90°C.',
    suffix: '',
    description:
      'Thay vì ép đùn nhiệt cao làm biến chất dinh dưỡng, Bếp Nhỏ hấp chín nhẹ để giữ trọn mùi thịt thơm tự nhiên, vitamin và độ ẩm cao mà loài mèo rất cần.',
    image: sliderCookedImage,
    alt: 'Pate tươi nấu chậm giữ trọn độ ẩm và mùi vị tự nhiên',
  },
  {
    step: '03',
    prefix: '',
    highlight: 'Làm lạnh ngay,',
    suffix: ' sẵn sàng mở hộp từ tủ mát.',
    description:
      'Pate nấu xong được chia hộp kín, hạ nhiệt và giao lạnh nhanh trong ngày. Bạn chỉ cần bảo quản ngăn mát hoặc ngăn đông, không cần một giọt chất bảo quản nào.',
    image: lifestyleImage,
    alt: 'Hộp pate tươi sẵn sàng phục vụ cho bé mèo tại nhà',
  },
]

const whyFreshFaqs = [
  {
    question: 'Pate tươi khác gì so với pate đóng hộp bán sẵn?',
    answer:
      'Pate đóng hộp công nghiệp thường được tiệt trùng ở nhiệt độ rất cao kèm chất ổn định, chất làm đặc để có hạn sử dụng 2–3 năm trên kệ. Pate tươi Bếp Nhỏ nấu mới theo mẻ nhỏ từ thịt và rau củ thật, giữ độ ẩm và mùi vị tự nhiên, bảo quản lạnh hoàn toàn không chất bảo quản.',
  },
  {
    question: 'Vì sao mèo đặc biệt cần thức ăn giàu độ ẩm như pate tươi?',
    answer:
      'Mèo có tập tính uống ít nước và vốn quen hấp thụ phần lớn lượng nước từ thức ăn tươi. Ăn hạt khô kéo dài dễ khiến cơ thể mèo thiếu ẩm; bổ sung pate tươi giàu nước tự nhiên giúp bé đi vệ sinh đều đặn và nhẹ gánh cho hệ tiết niệu.',
  },
  {
    question: 'Hấp chín nhẹ ở 90°C có an toàn cho mèo không?',
    answer:
      'Mức nhiệt hấp chậm giúp làm chín đều thịt và rau củ, loại bỏ vi khuẩn có hại mà không làm khô xác hay phá hủy dưỡng chất nhạy cảm với nhiệt độ quá cao như công nghệ ép hạt.',
  },
  {
    question: 'Mèo đang ăn hạt khô chuyển sang pate tươi như thế nào?',
    answer:
      'Bạn nên chuyển từ từ trong 5–7 ngày: 2 ngày đầu trộn khoảng 25% pate tươi với thức ăn cũ, tăng dần lên 50% rồi 100% để hệ tiêu hóa của bé thích nghi êm ái.',
  },
  {
    question: 'Pate tươi bảo quản ngăn mát và ngăn đông được bao lâu?',
    answer:
      'Hộp chưa mở để ngăn mát dùng tốt trong 3–5 ngày, hoặc cấp đông tới 30 ngày (hãy thay bằng thời hạn kiểm nghiệm thực tế của Bếp Nhỏ). Khi ăn chỉ cần chuyển xuống ngăn mát rã đông tự nhiên và hâm ấm nhẹ.',
  },
  {
    question: 'Mèo con hay mèo lớn tuổi có ăn được pate tươi không?',
    answer:
      'Rất phù hợp. Pate tươi có kết cấu mềm mịn, dễ nhai và dễ tiêu hóa, đặc biệt có lợi cho mèo con đang tập ăn dặm hoặc mèo lớn tuổi răng yếu, kén ăn.',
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

function ProblemIllustration({ variant }) {
  if (variant === 'fillers') {
    return (
      <svg viewBox="0 0 240 160" className="problem-svg" aria-hidden="true">
        <rect x="28" y="34" width="66" height="92" rx="10" fill="#F4F1EA" stroke="currentColor" strokeWidth="2.5" />
        <path d="M40 58h42M40 72h32M40 86h38" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <text x="61" y="112" textAnchor="middle" fontSize="14" fontWeight="800" fill="currentColor">BỘT ĐỘN</text>
        <circle cx="152" cy="70" r="28" fill="#E3DED4" stroke="currentColor" strokeWidth="2.5" strokeDasharray="5 5" />
        <path d="M142 70h20M152 60v20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="194" cy="108" r="16" fill="#F4F1EA" stroke="currentColor" strokeWidth="2.5" />
        <text x="194" y="113" textAnchor="middle" fontSize="14" fontWeight="800" fill="currentColor">?</text>
      </svg>
    )
  }

  if (variant === 'heat') {
    return (
      <svg viewBox="0 0 240 160" className="problem-svg" aria-hidden="true">
        <path d="M32 114h176" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        <rect x="46" y="76" width="34" height="28" rx="6" fill="#F4F1EA" stroke="currentColor" strokeWidth="2.5" />
        <rect x="102" y="76" width="34" height="28" rx="6" fill="#F4F1EA" stroke="currentColor" strokeWidth="2.5" />
        <rect x="158" y="76" width="34" height="28" rx="6" fill="#F4F1EA" stroke="currentColor" strokeWidth="2.5" />
        <path d="M84 58c0-14 14-14 14-28M120 62c0-16 16-16 16-32M156 58c0-14 14-14 14-28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="82" y="122" width="76" height="24" rx="12" fill="currentColor" />
        <text x="120" y="138" textAnchor="middle" fontSize="12" fontWeight="800" fill="#FFF">180°C+</text>
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 240 160" className="problem-svg" aria-hidden="true">
      <rect x="42" y="42" width="64" height="82" rx="8" fill="#F4F1EA" stroke="currentColor" strokeWidth="2.5" />
      <ellipse cx="74" cy="42" rx="32" ry="8" fill="#E3DED4" stroke="currentColor" strokeWidth="2.5" />
      <path d="M54 78h40M54 92h28" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="164" cy="82" r="34" fill="#F4F1EA" stroke="currentColor" strokeWidth="2.5" />
      <path d="M164 62v22l14 8" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <text x="164" y="136" textAnchor="middle" fontSize="13" fontWeight="800" fill="currentColor">HSD 24–36 THÁNG</text>
    </svg>
  )
}

function CatLineArt({ variant = 'happy' }) {
  if (variant === 'bowl') {
    return (
      <svg viewBox="0 0 88 88" className="cat-art" aria-hidden="true">
        <path d="M22 36l6-16 12 10h8l12-10 6 16c4 6 4 16-2 22-5 5-12 8-20 8s-15-3-20-8c-6-6-6-16-2-22Z" fill="#FFF" stroke="currentColor" strokeWidth="2.6" strokeLinejoin="round" />
        <circle cx="36" cy="46" r="2.5" fill="currentColor" />
        <circle cx="52" cy="46" r="2.5" fill="currentColor" />
        <path d="M41 53c1.5 2 4.5 2 6 0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
        <path d="M18 48h10M60 48h10M20 54h8M60 54h8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    )
  }

  if (variant === 'heart') {
    return (
      <svg viewBox="0 0 88 88" className="cat-art" aria-hidden="true">
        <circle cx="44" cy="44" r="32" fill="#FFF" stroke="currentColor" strokeWidth="2.5" />
        <path d="M44 61s-16-9.5-16-20.5A9.5 9.5 0 0 1 44 34a9.5 9.5 0 0 1 16 6.5C60 51.5 44 61 44 61Z" fill="#FFE180" stroke="currentColor" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 88 88" className="cat-art" aria-hidden="true">
      <circle cx="44" cy="44" r="32" fill="#FFF" stroke="currentColor" strokeWidth="2.5" />
      <path d="M30 48l6-16 8 7 8-7 6 16c2 8-5 15-14 15s-16-7-14-15Z" fill="#FDF6D8" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M38 48c1-2 3-2 4 0M46 48c1-2 3-2 4 0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M42 54c1 1.5 3 1.5 4 0" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  )
}

function WhyFreshPage({ onGoToZalo, onGoHomeMenu }) {
  const [activeStep, setActiveStep] = useState(0)
  const [openFaq, setOpenFaq] = useState(0)

  const currentStep = methodSteps[activeStep]

  return (
    <div className="why-page">
      {/* 1. 50/50 SPLIT BENTO HERO */}
      <section className="why-hero container">
        <div className="why-hero-copy">
          <span className="hero-eyebrow">Vì sao chọn pate tươi cho mèo?</span>
          <h1>
            Trả lại <span className="hl-white">thức ăn thật</span>
            <br />
            vào bát của mèo.
          </h1>
          <p>
            Pate tươi nấu chín nhẹ từ thịt và rau củ chuẩn người ăn, phục vụ mát lành từ tủ lạnh — không ép đùn nhiệt cao, không chất bảo quản.
          </p>
        </div>
        <div className="why-hero-media">
          <img
            src={whyFreshHeroImage}
            alt="Bé mèo Bếp Nhỏ bên các hộp pate tươi và rau củ sạch"
          />
        </div>
      </section>

      {/* 2. PROBLEM / INDUSTRY HISTORY — 3×2 STONE-GREY CHECKERBOARD BENTO */}
      <section className="section container">
        <div className="section-head centered">
          <h2>Thức ăn công nghiệp đã thay đổi bữa ăn của mèo như thế nào?</h2>
          <p>
            Để tối ưu chi phí và bảo quản được nhiều năm trên kệ, phần lớn thức ăn thú cưng ngày nay trải qua 3 bước xử lý công nghiệp nặng nề.
          </p>
        </div>

        <div className="checker-grid">
          {/* Col 1: Text top, Visual bottom */}
          <div className="checker-col">
            <article className="stone-card stone-text">
              <span className="stone-num">01</span>
              <h3>Tận dụng nguyên liệu giá rẻ &amp; phụ phẩm</h3>
              <p>
                Thay vì thịt nạc tươi, nhiều sản phẩm độn thêm ngũ cốc, bột phụ phẩm và hương liệu để tạo mùi hấp dẫn nhân tạo.
              </p>
            </article>
            <div className="stone-card stone-visual">
              <ProblemIllustration variant="fillers" />
            </div>
          </div>

          {/* Col 2: Visual top, Text bottom */}
          <div className="checker-col">
            <div className="stone-card stone-visual">
              <ProblemIllustration variant="heat" />
            </div>
            <article className="stone-card stone-text">
              <span className="stone-num">02</span>
              <h3>Ép nhiệt cực cao làm mất chất tự nhiên</h3>
              <p>
                Quá trình sấy khô và ép đùn ở nhiệt độ cao rút cạn độ ẩm tự nhiên, làm biến đổi mùi vị thật của thịt và rau củ.
              </p>
            </article>
          </div>

          {/* Col 3: Text top, Visual bottom */}
          <div className="checker-col">
            <article className="stone-card stone-text">
              <span className="stone-num">03</span>
              <h3>Đóng gói để trữ hàng năm trên kệ</h3>
              <p>
                Thêm chất bảo quản và chất ổn định để hạt hoặc đồ hộp có thể nằm trên kệ siêu thị suốt 2–3 năm không hỏng.
              </p>
            </article>
            <div className="stone-card stone-visual">
              <ProblemIllustration variant="shelf" />
            </div>
          </div>
        </div>
      </section>

      {/* 3. INDUSTRY SHOCK STATS */}
      <section className="section container">
        <div className="section-head centered">
          <h2>Và điều đó vẫn diễn ra đến tận hôm nay...</h2>
        </div>

        <div className="shock-stats">
          <div className="shock-stat-item">
            <span className="espresso-pill">Hơn 85%</span>
            <p>thức ăn thú cưng phổ biến trên thị trường thuộc nhóm chế biến công nghiệp ở nhiệt độ cao.</p>
          </div>
          <div className="shock-stat-item">
            <span className="espresso-pill">Chỉ 4%</span>
            <p>hàm lượng thịt thật trong nhiều loại thức ăn đóng gói đã đủ để in nhãn “vị gà” hay “vị cá”.</p>
          </div>
        </div>
      </section>

      {/* 4. CATEGORY CONTRAST & STICKY OVERLAP REVEAL: NOT DRY / CANNED / RAW -> FRESH */}
      <section className="section container contrast-section">
        <div className="section-head centered">
          <h2>Phải có một cách tốt hơn cho mèo</h2>
          <p>Không phải hạt khô thiếu ẩm, không phải đồ hộp để lâu năm, cũng không lo rủi ro vi khuẩn từ thịt sống.</p>
        </div>

        <div className="contrast-stage">
          <div className="not-grid">
            <article className="not-card">
              <span className="not-label">KHÔNG PHẢI</span>
              <span className="espresso-pill">hạt khô</span>
              <p>Độ ẩm cực thấp khiến mèo dễ thiếu nước lâu dài.</p>
            </article>
            <article className="not-card">
              <span className="not-label">KHÔNG PHẢI</span>
              <span className="espresso-pill">đồ hộp</span>
              <p>Chế biến nhiệt cao kèm chất làm đặc &amp; hạn dùng nhiều năm.</p>
            </article>
            <article className="not-card">
              <span className="not-label">KHÔNG PHẢI</span>
              <span className="espresso-pill">thịt sống</span>
              <p>Khó kiểm soát vệ sinh và rủi ro ký sinh trùng khi bảo quản tại nhà.</p>
            </article>
          </div>

          <div className="fresh-reveal-card">
            <img src={sliderCookedImage} alt="Pate tươi nấu mới Bếp Nhỏ" />
            <div className="fresh-reveal-overlay">
              <span className="fresh-reveal-tag">Chuẩn bữa ăn mới cho mèo</span>
              <h3>Pate Tươi</h3>
              <p>Chín nhẹ, giàu độ ẩm tự nhiên, giữ nguyên thớ thịt thật.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. COOKING PROCESS BREAKDOWN — "PHƯƠNG PHÁP BẾP NHỎ" */}
      <section className="section container" id="method">
        <div className="section-head centered">
          <span className="method-eyebrow">PHƯƠNG PHÁP BẾP NHỎ</span>
          <h2>Một chuẩn mực mới cho bữa ăn của mèo.</h2>
          <p>Ba bước tối giản nhưng khắt khe để mỗi hộp pate mở ra đều thơm như bữa cơm nhà nấu.</p>
        </div>

        <div className="method-tabs" role="tablist" aria-label="Các bước chế biến của Bếp Nhỏ">
          {methodSteps.map((item, idx) => (
            <button
              key={item.step}
              type="button"
              role="tab"
              aria-selected={activeStep === idx}
              className={activeStep === idx ? 'method-tab is-active' : 'method-tab'}
              onClick={() => setActiveStep(idx)}
            >
              <span>{item.step}</span>
              <strong>
                {idx === 0 ? 'Nguyên liệu thật' : idx === 1 ? 'Hấp chậm 90°C' : 'Làm lạnh ngay'}
              </strong>
            </button>
          ))}
        </div>

        <div className="method-card">
          <div className="method-card-copy">
            <span className="method-step-pill">Bước {currentStep.step} / 03</span>
            <h3>
              {currentStep.prefix}
              <span className="hl-butter">{currentStep.highlight}</span>
              {currentStep.suffix}
            </h3>
            <p>{currentStep.description}</p>
            <div className="method-nav-row">
              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={activeStep === 0}
                onClick={() => setActiveStep((prev) => Math.max(0, prev - 1))}
              >
                ← Bước trước
              </button>
              <button
                type="button"
                className="btn btn-outline btn-sm"
                disabled={activeStep === methodSteps.length - 1}
                onClick={() => setActiveStep((prev) => Math.min(methodSteps.length - 1, prev + 1))}
              >
                Bước tiếp →
              </button>
            </div>
          </div>

          <div className="method-card-media">
            <img src={currentStep.image} alt={currentStep.alt} />
          </div>
        </div>

        <div className="section-cta">
          <button type="button" className="btn btn-berry btn-lg" onClick={onGoToZalo}>
            Nhận tư vấn khẩu phần qua Zalo <ArrowIcon />
          </button>
        </div>
      </section>

      {/* 6. KITCHEN QUOTE + QUALITY STANDARDS STRIP */}
      <section className="section container">
        <div className="quote-block">
          <div className="quote-avatar">
            <img src={catSensitiveImage} alt="Mascot Bếp Nhỏ" />
          </div>
          <blockquote>
            “Bước cuối cùng ở Bếp Nhỏ luôn là tự tay kiểm tra độ mềm, độ ẩm và mùi thơm tự nhiên của từng mẻ pate trước khi đóng hộp giao tới tay bạn.”
          </blockquote>
          <p className="quote-author">Bếp Nhỏ · Bếp pate tươi gia đình</p>

          <div className="standards-strip">
            <div className="standard-item">
              <strong>100% Thịt &amp; rau củ thật</strong>
              <span>Không bột độn, không phụ phẩm</span>
            </div>
            <div className="standard-item">
              <strong>0% Chất bảo quản</strong>
              <span>Giữ tươi hoàn toàn bằng nhiệt lạnh</span>
            </div>
            <div className="standard-item">
              <strong>Nấu mới theo mẻ nhỏ</strong>
              <span>Kiểm soát kỹ từng hộp giao mỗi ngày</span>
            </div>
          </div>
        </div>
      </section>

      {/* 7. RESULTS & HEALTH OUTCOMES BUTTER CARD */}
      <section className="section container">
        <div className="results-butter-card">
          <div className="section-head centered">
            <h2>Kết quả hoàn toàn xứng đáng</h2>
            <p>Những thay đổi tích cực mà các sen thường thấy rõ nhất sau 2–4 tuần đổi sang pate tươi (số liệu minh họa).</p>
          </div>

          <div className="results-grid">
            <article className="result-item">
              <CatLineArt variant="bowl" />
              <span className="white-stat-pill">96%</span>
              <p>chủ mèo hài lòng khi thấy bé hào hứng ăn sạch bát mỗi bữa</p>
            </article>
            <article className="result-item">
              <CatLineArt variant="happy" />
              <span className="white-stat-pill">4 / 5</span>
              <p>nhận thấy lông bé mượt hơn và hệ tiêu hóa êm ái hơn</p>
            </article>
            <article className="result-item">
              <CatLineArt variant="heart" />
              <span className="white-stat-pill">97%</span>
              <p>sẵn sàng giới thiệu pate tươi cho bạn bè nuôi mèo</p>
            </article>
          </div>
        </div>
      </section>

      {/* 8. NUTRITION PERSPECTIVE BLOCK */}
      <section className="section container">
        <div className="quote-block nutrition-block">
          <span className="hl-butter nutrition-eyebrow">Góc nhìn dinh dưỡng cho mèo</span>
          <blockquote>
            “Mèo là loài ăn thịt thuần túy với nhu cầu đạm động vật và độ ẩm rất cao. Một bữa pate nấu chậm từ thịt thật giúp bổ sung nước tự nhiên trong từng miếng ăn, hỗ trợ thận và hệ tiêu hóa bền bỉ hơn về lâu dài.”
          </blockquote>
          <p className="quote-author">Nguyên tắc dinh dưỡng nền tảng tại Bếp Nhỏ</p>
        </div>
      </section>

      {/* 9. EMOTIONAL CLOSING CTA BANNER */}
      <section className="section container">
        <div className="closing-cta-card">
          <CatLineArt variant="bowl" />
          <h2>Lựa chọn của bé nằm ở bạn. Hãy chọn bữa tươi.</h2>
          <p>Nhắn nhanh cho Bếp Nhỏ qua Zalo để được gợi ý vị và khẩu phần phù hợp nhất cho bé mèo nhà bạn.</p>
          <div className="closing-cta-actions">
            <button type="button" className="btn btn-berry btn-lg" onClick={onGoToZalo}>
              Nhận tư vấn qua Zalo <ArrowIcon />
            </button>
            <button type="button" className="btn btn-outline btn-lg" onClick={onGoHomeMenu}>
              Xem thực đơn 4 vị
            </button>
          </div>
        </div>
      </section>

      {/* 10. WHY FRESH FAQs */}
      <section className="section container faq-container">
        <div className="section-head centered">
          <h2>Câu hỏi về pate tươi cho mèo</h2>
          <p>Giải đáp nhanh những băn khoăn phổ biến nhất trước khi đổi bữa cho bé.</p>
        </div>

        <div className="faq-list">
          {whyFreshFaqs.map((faq, index) => {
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
    </div>
  )
}

export default WhyFreshPage
